/* Presentation deck engine handling slide rendering, navigation, speaker notes, outline drawer, and responsive interactions. */

import { CHAPTERS, SLIDES } from '../data/slides.js';
import { diagrams } from './diagrams.js';
import { labRenderers } from './labs.js';

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderCard(card) {
  const accent = card.accent || 'cyan';
  const pointsHtml = card.points
    ? `<ul class="tech-list">${card.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>`
    : '';
  const codeHtml = card.code
    ? `
      <div class="code-block">
        <div class="code-label">${escapeHtml(card.code.label)}</div>
        <pre><code>${escapeHtml(card.code.content)}</code></pre>
      </div>
    `
    : '';

  return `
    <article class="tech-card accent-${accent}">
      <h3 class="tech-card-title">${escapeHtml(card.title)}</h3>
      ${codeHtml}
      ${pointsHtml}
    </article>
  `;
}

function renderTable(table) {
  return `
    <div class="table-wrap">
      ${table.caption ? `<div class="table-caption">${escapeHtml(table.caption)}</div>` : ''}
      <table class="tech-table">
        <thead>
          <tr>${table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${table.rows.map((row) => `<tr>${row.map((cell, i) => `<td class="${i === 0 ? 'col-key' : ''}">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderCallout(callout) {
  return `
    <aside class="callout-box tone-${callout.tone || 'cyan'}">
      <div class="callout-title">${escapeHtml(callout.title)}</div>
      <p class="callout-text">${escapeHtml(callout.text)}</p>
    </aside>
  `;
}

function renderSlideBody(slide) {
  const diagramHtml = slide.diagram && diagrams[slide.diagram]
    ? `<figure class="diagram-frame">${diagrams[slide.diagram]}</figure>`
    : '';

  if (slide.layout === 'hero') {
    const rfcPills = (slide.rfcs || [])
      .map((r) => `<span class="rfc-pill">${escapeHtml(r)}</span>`)
      .join('');
    const roadmapCards = (slide.highlights || [])
      .map((item, idx) => {
        const chapter = item.chapterId
          ? CHAPTERS.find((c) => c.id === item.chapterId)
          : CHAPTERS[idx + 1];
        const target = chapter ? chapter.startSlide : 0;
        return `
          <button type="button" class="roadmap-card" data-jump="${target}">
            <span class="roadmap-badge">${escapeHtml(item.badge)}</span>
            <strong class="roadmap-title">${escapeHtml(item.title)}</strong>
            <span class="roadmap-text">${escapeHtml(item.text)}</span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="hero-layout">
        <div class="hero-rfcs">${rfcPills}</div>
        ${diagramHtml}
        <div class="roadmap-grid">${roadmapCards}</div>
      </div>
    `;
  }

  if (slide.layout === 'conclusion') {
    const takeawayCards = (slide.takeaways || [])
      .map((item) => `
        <article class="takeaway-card">
          <span class="takeaway-badge">${escapeHtml(item.badge)}</span>
          <h3 class="takeaway-title">${escapeHtml(item.title)}</h3>
          <p class="takeaway-text">${escapeHtml(item.text)}</p>
        </article>
      `)
      .join('');
    const closing = slide.closing || {};

    return `
      <div class="conclusion-layout">
        ${diagramHtml}
        <div class="takeaway-grid">${takeawayCards}</div>
        <div class="closing-banner">
          <div class="closing-main">
            <h2 class="closing-headline">${escapeHtml(closing.headline || 'Thank You')}</h2>
            <span class="closing-subline">${escapeHtml(closing.subline || 'Questions & Discussion')}</span>
          </div>
          <div class="closing-meta">${escapeHtml(closing.meta || '')}</div>
        </div>
      </div>
    `;
  }

  if (slide.layout === 'stacked') {
    const milestoneHtml = (slide.milestones || [])
      .map((m) => `
        <article class="milestone-card accent-${m.accent || 'cyan'}">
          <h3 class="milestone-era">${escapeHtml(m.era)}</h3>
          <p class="milestone-detail">${escapeHtml(m.detail)}</p>
        </article>
      `)
      .join('');
    return `
      <div class="stacked-layout">
        ${diagramHtml}
        <div class="milestone-grid">${milestoneHtml}</div>
      </div>
    `;
  }

  if (slide.layout === 'lab') {
    const cardsHtml = (slide.cards || []).map(renderCard).join('');
    const calloutHtml = slide.callout ? renderCallout(slide.callout) : '';
    return `
      <div class="lab-layout">
        <div class="lab-mount" data-lab-mount="${slide.lab}"></div>
        ${cardsHtml}
        ${calloutHtml}
      </div>
    `;
  }

  const cardsHtml = (slide.cards || []).map(renderCard).join('');
  const tableHtml = slide.table ? renderTable(slide.table) : '';
  const calloutHtml = slide.callout ? renderCallout(slide.callout) : '';

  return `
    <div class="split-layout">
      <div class="split-content">
        ${cardsHtml}
        ${tableHtml}
        ${calloutHtml}
      </div>
      <div class="split-visual">
        ${diagramHtml}
      </div>
    </div>
  `;
}

export class PresentationDeck {
  constructor(root) {
    this.root = root;
    this.currentIndex = this.readInitialSlide();
    this.notesOpen = false;
    this.outlineOpen = false;
    this.helpOpen = false;
    this.cleanupLab = null;
    this.touchStartX = null;
    this.touchStartY = null;

    this.buildShell();
    this.bindEvents();
    this.renderSlide(this.currentIndex, false);
  }

  readInitialSlide() {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return 0;
    const byId = SLIDES.findIndex((s) => s.id === hash);
    if (byId >= 0) return byId;
    const num = Number(hash.replace(/^slide_/, ''));
    if (Number.isInteger(num) && num >= 1 && num <= SLIDES.length) return num - 1;
    return 0;
  }

  buildShell() {
    const chapterButtons = CHAPTERS.map((ch) => `
      <button type="button" class="chapter-pill" data-chapter="${ch.id}" data-jump="${ch.startSlide}">
        ${escapeHtml(ch.short)}
      </button>
    `).join('');

    const progressPips = SLIDES.map((s, idx) => `
      <button
        type="button"
        class="progress-pip"
        data-jump="${idx}"
        aria-label="Go to slide ${idx + 1}: ${escapeHtml(s.title)}"
        title="Slide ${idx + 1}: ${escapeHtml(s.title)}"
      ></button>
    `).join('');

    this.root.innerHTML = `
      <header class="deck-header">
        <div class="brand-group">
          <span class="brand-dot" aria-hidden="true"></span>
          <span class="brand-name">SMTP Protocol</span>
        </div>

        <nav class="chapter-nav" aria-label="Presentation Chapters">
          ${chapterButtons}
        </nav>

        <div class="header-actions">
          <span class="slide-counter" data-role="counter" aria-live="polite">01 / ${SLIDES.length}</span>
          <button type="button" class="icon-btn" data-action="outline" aria-label="Toggle slide outline" title="Slide Outline (O)">Outline</button>
          <button type="button" class="icon-btn" data-action="notes" aria-label="Toggle speaker notes" title="Speaker Notes (N)">Notes</button>
          <button type="button" class="icon-btn" data-action="fullscreen" aria-label="Toggle fullscreen mode" title="Fullscreen (F)">Full</button>
          <button type="button" class="icon-btn" data-action="help" aria-label="Show keyboard shortcuts" title="Shortcuts (?)">?</button>
        </div>
      </header>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" data-role="progressFill"></div>
      </div>

      <main class="deck-stage" data-role="stage" tabindex="-1"></main>

      <section class="notes-drawer" data-role="notesDrawer" aria-label="Speaker Notes" hidden>
        <div class="notes-inner">
          <div class="notes-header">
            <span class="notes-badge">SPEAKER NOTES</span>
            <span class="notes-slide-ref" data-role="notesRef"></span>
            <button type="button" class="notes-close" data-action="notes" aria-label="Close speaker notes">Close</button>
          </div>
          <p class="notes-body" data-role="notesBody"></p>
        </div>
      </section>

      <footer class="deck-footer">
        <div class="footer-nav">
          <button type="button" class="nav-btn" data-action="prev" aria-label="Previous slide">&larr; Prev</button>
          <button type="button" class="nav-btn nav-btn-primary" data-action="next" aria-label="Next slide">Next &rarr;</button>
        </div>

        <div class="progress-pips" data-role="pips" aria-label="Slide Progress Selector">
          ${progressPips}
        </div>

        <div class="shortcut-hint">
          <span>Arrows Navigate</span>
          <span>N Notes</span>
          <span>O Outline</span>
          <span>F Fullscreen</span>
        </div>
      </footer>

      <div class="modal-backdrop" data-role="outlineModal" hidden>
        <div class="modal-panel outline-panel" role="dialog" aria-modal="true" aria-label="Presentation Slide Outline">
          <div class="modal-head">
            <h2>Slide Outline</h2>
            <button type="button" class="icon-btn" data-action="closeModals">Close</button>
          </div>
          <div class="outline-content" data-role="outlineContent"></div>
        </div>
      </div>

      <div class="modal-backdrop" data-role="helpModal" hidden>
        <div class="modal-panel help-panel" role="dialog" aria-modal="true" aria-label="Keyboard Shortcuts">
          <div class="modal-head">
            <h2>Keyboard Shortcuts</h2>
            <button type="button" class="icon-btn" data-action="closeModals">Close</button>
          </div>
          <div class="help-grid">
            <div class="help-item"><kbd>Right</kbd> / <kbd>Space</kbd> / <kbd>PageDown</kbd><span>Next slide</span></div>
            <div class="help-item"><kbd>Left</kbd> / <kbd>PageUp</kbd><span>Previous slide</span></div>
            <div class="help-item"><kbd>Home</kbd> / <kbd>End</kbd><span>First or last slide</span></div>
            <div class="help-item"><kbd>N</kbd><span>Toggle speaker notes</span></div>
            <div class="help-item"><kbd>O</kbd><span>Open slide outline</span></div>
            <div class="help-item"><kbd>F</kbd><span>Toggle fullscreen mode</span></div>
            <div class="help-item"><kbd>Esc</kbd><span>Close modal panels</span></div>
          </div>
        </div>
      </div>
    `;

    this.stageEl = this.root.querySelector('[data-role="stage"]');
    this.counterEl = this.root.querySelector('[data-role="counter"]');
    this.progressFillEl = this.root.querySelector('[data-role="progressFill"]');
    this.notesDrawerEl = this.root.querySelector('[data-role="notesDrawer"]');
    this.notesRefEl = this.root.querySelector('[data-role="notesRef"]');
    this.notesBodyEl = this.root.querySelector('[data-role="notesBody"]');
    this.outlineModalEl = this.root.querySelector('[data-role="outlineModal"]');
    this.outlineContentEl = this.root.querySelector('[data-role="outlineContent"]');
    this.helpModalEl = this.root.querySelector('[data-role="helpModal"]');
    this.prevBtn = this.root.querySelector('[data-action="prev"]');
    this.nextBtn = this.root.querySelector('[data-action="next"]');
    this.notesBtn = this.root.querySelector('[data-action="notes"]');
  }

  bindEvents() {
    this.root.addEventListener('click', (event) => {
      const jumpTarget = event.target.closest('[data-jump]');
      if (jumpTarget) {
        this.closeModals();
        this.goTo(Number(jumpTarget.dataset.jump));
        return;
      }

      const actionTarget = event.target.closest('[data-action]');
      if (actionTarget) {
        const action = actionTarget.dataset.action;
        if (action === 'prev') this.prev();
        else if (action === 'next') this.next();
        else if (action === 'notes') this.toggleNotes();
        else if (action === 'outline') this.toggleOutline();
        else if (action === 'fullscreen') this.toggleFullscreen();
        else if (action === 'help') this.toggleHelp();
        else if (action === 'closeModals') this.closeModals();
        return;
      }

      if (event.target === this.outlineModalEl || event.target === this.helpModalEl) {
        this.closeModals();
      }
    });

    window.addEventListener('keydown', (event) => {
      const tag = document.activeElement?.tagName;
      const inFormControl = tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';

      if (event.key === 'Escape') {
        this.closeModals();
        return;
      }
      if (inFormControl) return;

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        this.next();
      } else if (event.key === ' ' && tag !== 'BUTTON') {
        event.preventDefault();
        this.next();
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        this.prev();
      } else if (event.key === 'Home') {
        event.preventDefault();
        this.goTo(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        this.goTo(SLIDES.length - 1);
      } else if (event.key === 'n' || event.key === 'N') {
        event.preventDefault();
        this.toggleNotes();
      } else if (event.key === 'o' || event.key === 'O') {
        event.preventDefault();
        this.toggleOutline();
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        this.toggleFullscreen();
      } else if (event.key === '?') {
        event.preventDefault();
        this.toggleHelp();
      }
    });

    window.addEventListener('hashchange', () => {
      const idx = this.readInitialSlide();
      if (idx !== this.currentIndex) this.renderSlide(idx, false);
    });

    this.stageEl.addEventListener('touchstart', (event) => {
      if (event.touches.length !== 1) return;
      this.touchStartX = event.touches[0].clientX;
      this.touchStartY = event.touches[0].clientY;
    }, { passive: true });

    this.stageEl.addEventListener('touchend', (event) => {
      if (this.touchStartX === null || event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - this.touchStartX;
      const dy = event.changedTouches[0].clientY - this.touchStartY;
      this.touchStartX = null;
      this.touchStartY = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) this.next();
        else this.prev();
      }
    }, { passive: true });
  }

  prev() {
    if (this.currentIndex > 0) this.goTo(this.currentIndex - 1);
  }

  next() {
    if (this.currentIndex < SLIDES.length - 1) this.goTo(this.currentIndex + 1);
  }

  goTo(index) {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    if (clamped === this.currentIndex) return;
    this.renderSlide(clamped, true);
  }

  toggleNotes() {
    this.notesOpen = !this.notesOpen;
    this.notesDrawerEl.hidden = !this.notesOpen;
    this.notesBtn.classList.toggle('active', this.notesOpen);
  }

  toggleOutline() {
    this.outlineOpen = !this.outlineOpen;
    this.helpOpen = false;
    this.helpModalEl.hidden = true;
    this.outlineModalEl.hidden = !this.outlineOpen;
    if (this.outlineOpen) this.renderOutline();
  }

  toggleHelp() {
    this.helpOpen = !this.helpOpen;
    this.outlineOpen = false;
    this.outlineModalEl.hidden = true;
    this.helpModalEl.hidden = !this.helpOpen;
  }

  closeModals() {
    this.outlineOpen = false;
    this.helpOpen = false;
    this.outlineModalEl.hidden = true;
    this.helpModalEl.hidden = true;
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  renderOutline() {
    const sections = CHAPTERS.map((chapter) => {
      const items = SLIDES
        .map((slide, idx) => ({ slide, idx }))
        .filter((entry) => entry.slide.chapterId === chapter.id);

      return `
        <section class="outline-group">
          <h3 class="outline-group-title">${escapeHtml(chapter.label)}</h3>
          <div class="outline-grid">
            ${items.map(({ slide, idx }) => `
              <button type="button" class="outline-item ${idx === this.currentIndex ? 'current' : ''}" data-jump="${idx}">
                <span class="outline-num">${String(idx + 1).padStart(2, '0')}</span>
                <span class="outline-title">${escapeHtml(slide.title)}</span>
              </button>
            `).join('')}
          </div>
        </section>
      `;
    }).join('');

    this.outlineContentEl.innerHTML = sections;
  }

  renderSlide(index, updateHash = true) {
    if (typeof this.cleanupLab === 'function') {
      this.cleanupLab();
      this.cleanupLab = null;
    }

    this.currentIndex = index;
    const slide = SLIDES[index];

    if (updateHash) {
      history.replaceState(null, '', `#${slide.id}`);
    }

    if (slide.layout === 'cover') {
      const meta = slide.coverMeta || {};
      this.stageEl.innerHTML = `
        <article class="slide-card cover-card slide-enter" data-layout="cover">
          <div class="cover-top">
            <div class="cover-school-badge">
              <span class="cover-school-label">Institution</span>
              <strong class="cover-school-name">${escapeHtml(meta.school || '')}</strong>
            </div>
            <span class="cover-doc-type">${escapeHtml(meta.documentType || 'Page de Garde')}</span>
          </div>

          <div class="cover-center">
            <span class="cover-eyebrow">PROJECT PRESENTATION</span>
            <h1 class="cover-title">${escapeHtml(slide.title)}</h1>
            <p class="cover-subtitle">${escapeHtml(slide.subtitle)}</p>
          </div>

          <div class="cover-meta-grid">
            <div class="cover-meta-item">
              <span class="cover-meta-label">Author</span>
              <strong class="cover-meta-value">${escapeHtml(meta.author || '')}</strong>
            </div>
            <div class="cover-meta-item">
              <span class="cover-meta-label">Professor</span>
              <strong class="cover-meta-value">${escapeHtml(meta.professor || '')}</strong>
            </div>
            <div class="cover-meta-item">
              <span class="cover-meta-label">School</span>
              <strong class="cover-meta-value">${escapeHtml(meta.school || '')}</strong>
            </div>
            <div class="cover-meta-item">
              <span class="cover-meta-label">Project</span>
              <strong class="cover-meta-value">${escapeHtml(meta.project || '')}</strong>
            </div>
          </div>

          <div class="cover-footer">
            <span class="cover-hint">Use Arrow Keys or Space to navigate</span>
            <button type="button" class="nav-btn nav-btn-primary cover-start-btn" data-jump="1">
              Start Presentation &rarr;
            </button>
          </div>
        </article>
      `;
    } else {
      this.stageEl.innerHTML = `
        <article class="slide-card slide-enter" data-layout="${slide.layout}">
          <header class="slide-head">
            <div class="slide-meta">
              <span class="chapter-tag">${escapeHtml(slide.chapterLabel)}</span>
              <span class="slide-index-tag">Slide ${index + 1} of ${SLIDES.length}</span>
            </div>
            <h1 class="slide-title">${escapeHtml(slide.title)}</h1>
            <p class="slide-subtitle">${escapeHtml(slide.subtitle)}</p>
          </header>
          <div class="slide-body">
            ${renderSlideBody(slide)}
          </div>
        </article>
      `;
    }

    this.stageEl.scrollTop = 0;

    const labMount = this.stageEl.querySelector('[data-lab-mount]');
    if (labMount) {
      const renderer = labRenderers[labMount.dataset.labMount];
      if (renderer) {
        const teardown = renderer(labMount);
        if (typeof teardown === 'function') this.cleanupLab = teardown;
      }
    }

    this.counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(SLIDES.length).padStart(2, '0')}`;
    const pct = ((index + 1) / SLIDES.length) * 100;
    this.progressFillEl.style.width = `${pct}%`;

    this.prevBtn.disabled = index === 0;
    this.nextBtn.disabled = index === SLIDES.length - 1;

    this.root.querySelectorAll('.chapter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.chapter === slide.chapterId);
    });

    this.root.querySelectorAll('.progress-pip').forEach((pip, i) => {
      pip.classList.toggle('active', i === index);
      pip.classList.toggle('visited', i < index);
    });

    this.notesRefEl.textContent = `Slide ${index + 1}: ${slide.title}`;
    this.notesBodyEl.textContent = slide.notes;
  }
}
