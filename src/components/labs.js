/* Interactive local lab visualizers embedded in technical slides. */

const SMTP_STEPS = [
  {
    phase: 'Connect',
    actor: 'Server',
    code: '220 msa.alpha.lab.local ESMTP Lab Server Ready',
    note: 'After TCP three way handshake on 127.0.0.1 port 587, the server sends its 220 readiness banner.'
  },
  {
    phase: 'EHLO 1',
    actor: 'Client',
    code: 'EHLO client.lab.local',
    note: 'Client introduces itself using Extended SMTP (EHLO) to discover supported server extensions.'
  },
  {
    phase: 'Capabilities',
    actor: 'Server',
    code: '250 msa.alpha.lab.local\n250 SIZE 35882577\n250 STARTTLS\n250 ENHANCEDSTATUSCODES',
    note: 'Server advertises extensions. Notice AUTH is intentionally hidden before TLS encryption starts.'
  },
  {
    phase: 'STARTTLS',
    actor: 'Client',
    code: 'STARTTLS',
    note: 'Client requests an explicit upgrade from cleartext TCP to an encrypted TLS 1.3 channel.'
  },
  {
    phase: 'TLS Ready',
    actor: 'Server',
    code: '220 2.0.0 Ready to start TLS\n[TLS 1.3 Handshake Completes on Local Lab Cert]',
    note: 'Server approves upgrade. Both sides perform TLS negotiation and discard all pre TLS session state.'
  },
  {
    phase: 'EHLO 2',
    actor: 'Client',
    code: 'EHLO client.lab.local',
    note: 'RFC 3207 mandates a second EHLO inside TLS because cleartext capabilities could have been tampered with.'
  },
  {
    phase: 'Secure Caps',
    actor: 'Server',
    code: '250 msa.alpha.lab.local\n250 SIZE 35882577\n250 PIPELINING\n250 8BITMIME\n250 AUTH PLAIN LOGIN\n250 SMTPUTF8',
    note: 'Now inside the encrypted channel, the MSA safely advertises AUTH PLAIN and LOGIN plus PIPELINING.'
  },
  {
    phase: 'AUTH',
    actor: 'Client',
    code: 'AUTH PLAIN AGFsaWNlQGFscGhhLmxhYi5sb2NhbABsYWJwYXNz\n<< 235 2.7.0 Authentication successful',
    note: 'Client authenticates with local lab credentials over TLS. Server confirms with 235.'
  },
  {
    phase: 'MAIL FROM',
    actor: 'Client',
    code: 'MAIL FROM:<alice@alpha.lab.local> SIZE=412\n<< 250 2.1.0 Originator ok',
    note: 'Sets the SMTP Envelope reverse path (bounce address) and optionally declares message size.'
  },
  {
    phase: 'RCPT TO',
    actor: 'Client',
    code: 'RCPT TO:<bob@beta.lab.local>\n<< 250 2.1.5 Recipient ok',
    note: 'Sets the SMTP Envelope forward path. Multiple RCPT TO commands can fan out one payload to many mailboxes.'
  },
  {
    phase: 'DATA Start',
    actor: 'Client',
    code: 'DATA\n<< 354 End data with <CR><LF>.<CR><LF>',
    note: 'Server enters payload reception mode and awaits RFC 5322 headers, a blank line, and the body.'
  },
  {
    phase: 'Payload',
    actor: 'Client',
    code: 'From: Alice <alice@alpha.lab.local>\nTo: Bob <bob@beta.lab.local>\nSubject: Local Lab SMTP Trace\nDate: Tue, 22 Dec 2026 06:42:00 +0000\n\nHello Bob, verifying dot stuffing:\n..Leading dot line sent doubled on wire.\n.',
    note: 'Headers and body are separated by an empty line. Any line starting with a period is dot stuffed; a lone period ends DATA.'
  },
  {
    phase: 'Queued',
    actor: 'Server',
    code: '250 2.0.0 Ok: queued as 9F4C21A0E\n>> QUIT\n<< 221 2.0.0 Bye',
    note: 'Server fsyncs the spool file to disk before replying 250 OK. Responsibility transfers cleanly, and QUIT closes TCP.'
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderSmtpWireLab(container) {
  let stepIndex = 0;
  let timer = null;

  container.innerHTML = `
    <div class="lab-widget" data-lab="smtp">
      <div class="lab-toolbar">
        <span class="lab-badge">LOCAL LAB TRACE: 127.0.0.1:587</span>
        <div class="lab-controls">
          <button type="button" class="lab-btn" data-action="prev">Prev</button>
          <button type="button" class="lab-btn lab-btn-primary" data-action="next">Next Step</button>
          <button type="button" class="lab-btn" data-action="play">Auto Play</button>
          <button type="button" class="lab-btn" data-action="reset">Reset</button>
        </div>
      </div>
      <div class="smtp-stepper" data-role="stepper"></div>
      <div class="smtp-terminal" data-role="terminal" aria-live="polite"></div>
      <div class="smtp-note" data-role="note"></div>
    </div>
  `;

  const stepperEl = container.querySelector('[data-role="stepper"]');
  const terminalEl = container.querySelector('[data-role="terminal"]');
  const noteEl = container.querySelector('[data-role="note"]');
  const playBtn = container.querySelector('[data-action="play"]');

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
      playBtn.textContent = 'Auto Play';
    }
  }

  function update() {
    stepperEl.innerHTML = SMTP_STEPS.map((s, idx) => {
      const cls = idx === stepIndex ? 'step-pill active' : idx < stepIndex ? 'step-pill done' : 'step-pill';
      return `<button type="button" class="${cls}" data-step="${idx}">${idx + 1}. ${s.phase}</button>`;
    }).join('');

    const visible = SMTP_STEPS.slice(0, stepIndex + 1);
    terminalEl.innerHTML = visible.map((s, idx) => {
      const roleClass = s.actor === 'Client' ? 'wire-client' : 'wire-server';
      const prefix = s.actor === 'Client' ? 'C:' : 'S:';
      const isCurrent = idx === stepIndex ? ' current' : '';
      return `
        <div class="wire-line ${roleClass}${isCurrent}">
          <span class="wire-actor">${prefix}</span>
          <pre class="wire-code">${escapeHtml(s.code)}</pre>
        </div>
      `;
    }).join('');
    terminalEl.scrollTop = terminalEl.scrollHeight;

    const cur = SMTP_STEPS[stepIndex];
    noteEl.innerHTML = `<strong>Step ${stepIndex + 1} of ${SMTP_STEPS.length} (${cur.phase}):</strong> ${escapeHtml(cur.note)}`;
  }

  container.addEventListener('click', (event) => {
    const stepBtn = event.target.closest('[data-step]');
    if (stepBtn) {
      stopAuto();
      stepIndex = Number(stepBtn.dataset.step);
      update();
      return;
    }
    const actionBtn = event.target.closest('[data-action]');
    if (!actionBtn) return;
    const action = actionBtn.dataset.action;
    if (action === 'prev') {
      stopAuto();
      stepIndex = Math.max(0, stepIndex - 1);
      update();
    } else if (action === 'next') {
      stopAuto();
      stepIndex = Math.min(SMTP_STEPS.length - 1, stepIndex + 1);
      update();
    } else if (action === 'reset') {
      stopAuto();
      stepIndex = 0;
      update();
    } else if (action === 'play') {
      if (timer) {
        stopAuto();
      } else {
        if (stepIndex >= SMTP_STEPS.length - 1) stepIndex = 0;
        playBtn.textContent = 'Pause';
        update();
        timer = setInterval(() => {
          if (stepIndex < SMTP_STEPS.length - 1) {
            stepIndex += 1;
            update();
          } else {
            stopAuto();
          }
        }, 1600);
      }
    }
  });

  update();
  return () => stopAuto();
}

const ENVELOPE_SCENARIOS = {
  normal: {
    label: 'Normal Lab Mail',
    badgeClass: 'status-ok',
    badgeText: 'ALIGNED & LEGITIMATE',
    envelopeFrom: '<alice@alpha.lab.local>',
    envelopeTo: '<bob@beta.lab.local>',
    headerFrom: 'Alice Engineer <alice@alpha.lab.local>',
    headerTo: 'Bob Admin <bob@beta.lab.local>',
    headerSubject: 'Lab Maintenance Window',
    muaDisplayFrom: 'Alice Engineer <alice@alpha.lab.local>',
    muaDisplayTo: 'Bob Admin <bob@beta.lab.local>',
    explanation: 'Envelope MAIL FROM matches header From, and envelope RCPT TO matches header To. Bounces go to Alice, and Bob sees Alice in his inbox.'
  },
  bccList: {
    label: 'BCC & Mailing List',
    badgeClass: 'status-warn',
    badgeText: 'LEGITIMATE MISMATCH',
    envelopeFrom: '<bounces+42@lists.alpha.lab.local>',
    envelopeTo: '<bob@beta.lab.local>, <audit_bcc@beta.lab.local>',
    headerFrom: 'Alice Engineer <alice@alpha.lab.local>',
    headerTo: 'Engineering Team <team@lists.alpha.lab.local>',
    headerSubject: 'Weekly Lab Digest',
    muaDisplayFrom: 'Alice Engineer <alice@alpha.lab.local>',
    muaDisplayTo: 'Engineering Team <team@lists.alpha.lab.local>',
    explanation: 'Bob and audit_bcc both receive copies because they appear in RCPT TO, even though audit_bcc is hidden from the To header. Bounces return to the VERP list handler rather than flooding Alice.'
  },
  spoofDemo: {
    label: 'Unauthenticated Spoof',
    badgeClass: 'status-danger',
    badgeText: 'SPOOFING RISK WITHOUT DMARC',
    envelopeFrom: '<bounce@rogue.lab.test>',
    envelopeTo: '<bob@beta.lab.local>',
    headerFrom: 'Finance Director <ceo@alpha.lab.local>',
    headerTo: 'Bob Admin <bob@beta.lab.local>',
    headerSubject: 'Urgent Invoice Approval (Local Lab Test)',
    muaDisplayFrom: 'Finance Director <ceo@alpha.lab.local>',
    muaDisplayTo: 'Bob Admin <bob@beta.lab.local>',
    explanation: 'Critical insight: rogue.lab.test can pass SPF for its OWN envelope domain rogue.lab.test while forging header From as alpha.lab.local! Because MUAs show header From, Bob is misled unless DMARC alignment blocks it.'
  }
};

export function renderEnvelopeHeaderLab(container) {
  let activeKey = 'normal';

  container.innerHTML = `
    <div class="lab-widget" data-lab="envelope">
      <div class="lab-toolbar">
        <span class="lab-badge">INTERACTIVE ENVELOPE VS HEADER INSPECTOR</span>
        <div class="lab-tabs" data-role="tabs"></div>
      </div>
      <div class="envelope-grid" data-role="grid"></div>
      <div class="smtp-note" data-role="note"></div>
    </div>
  `;

  const tabsEl = container.querySelector('[data-role="tabs"]');
  const gridEl = container.querySelector('[data-role="grid"]');
  const noteEl = container.querySelector('[data-role="note"]');

  function update() {
    tabsEl.innerHTML = Object.entries(ENVELOPE_SCENARIOS).map(([key, item]) => {
      const cls = key === activeKey ? 'lab-btn lab-btn-primary' : 'lab-btn';
      return `<button type="button" class="${cls}" data-scenario="${key}">${item.label}</button>`;
    }).join('');

    const sc = ENVELOPE_SCENARIOS[activeKey];
    gridEl.innerHTML = `
      <div class="env-card env-outer">
        <div class="env-card-head">
          <span class="env-title">1. SMTP Envelope (RFC 5321)</span>
          <span class="env-tag">Routing &amp; Bounces</span>
        </div>
        <div class="env-field">
          <span class="env-key">MAIL FROM</span>
          <code class="env-val">${escapeHtml(sc.envelopeFrom)}</code>
        </div>
        <div class="env-field">
          <span class="env-key">RCPT TO</span>
          <code class="env-val">${escapeHtml(sc.envelopeTo)}</code>
        </div>
        <p class="env-hint">Used by MTAs for MX routing, SPF checks, and Return Path bounce delivery. Invisible in normal MUA list views.</p>
      </div>

      <div class="env-card env-inner">
        <div class="env-card-head">
          <span class="env-title">2. Message Headers (RFC 5322)</span>
          <span class="env-tag">Inside DATA</span>
        </div>
        <div class="env-field">
          <span class="env-key">From:</span>
          <code class="env-val">${escapeHtml(sc.headerFrom)}</code>
        </div>
        <div class="env-field">
          <span class="env-key">To:</span>
          <code class="env-val">${escapeHtml(sc.headerTo)}</code>
        </div>
        <div class="env-field">
          <span class="env-key">Subject:</span>
          <code class="env-val">${escapeHtml(sc.headerSubject)}</code>
        </div>
        <p class="env-hint">Arbitrary text lines transmitted inside DATA. Standard SMTP does not validate that From matches MAIL FROM.</p>
      </div>

      <div class="env-card env-mua">
        <div class="env-card-head">
          <span class="env-title">3. What Bob Sees in MUA</span>
          <span class="env-pill ${sc.badgeClass}">${sc.badgeText}</span>
        </div>
        <div class="mua-preview">
          <div class="mua-row"><strong>From:</strong> ${escapeHtml(sc.muaDisplayFrom)}</div>
          <div class="mua-row"><strong>To:</strong> ${escapeHtml(sc.muaDisplayTo)}</div>
          <div class="mua-row"><strong>Subject:</strong> ${escapeHtml(sc.headerSubject)}</div>
        </div>
        <p class="env-hint">Human recipients judge trust from Header From, making DMARC alignment essential.</p>
      </div>
    `;

    noteEl.innerHTML = `<strong>Analysis:</strong> ${escapeHtml(sc.explanation)}`;
  }

  container.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-scenario]');
    if (!btn) return;
    activeKey = btn.dataset.scenario;
    update();
  });

  update();
}

export function renderStorageModelLab(container) {
  let mode = 'maildir';
  let stage = 'initial';

  container.innerHTML = `
    <div class="lab-widget" data-lab="storage">
      <div class="lab-toolbar">
        <div class="lab-tabs">
          <button type="button" class="lab-btn lab-btn-primary" data-mode="maildir">Maildir (One File Per Message)</button>
          <button type="button" class="lab-btn" data-mode="mbox">mbox (Single Concatenated File)</button>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-btn" data-stage="initial">Initial State</button>
          <button type="button" class="lab-btn" data-stage="deliver">1. MDA Delivers</button>
          <button type="button" class="lab-btn" data-stage="read">2. IMAP Reads</button>
          <button type="button" class="lab-btn" data-stage="delete">3. Delete Msg 1</button>
        </div>
      </div>
      <div class="storage-view" data-role="view"></div>
      <div class="smtp-note" data-role="note"></div>
    </div>
  `;

  const viewEl = container.querySelector('[data-role="view"]');
  const noteEl = container.querySelector('[data-role="note"]');

  function update() {
    container.querySelectorAll('[data-mode]').forEach((b) => {
      b.classList.toggle('lab-btn-primary', b.dataset.mode === mode);
    });
    container.querySelectorAll('[data-stage]').forEach((b) => {
      b.classList.toggle('lab-btn-accent', b.dataset.stage === stage);
    });

    if (mode === 'maildir') {
      const tmpFiles = stage === 'deliver' ? ['1797921767.M901.beta (atomic write then rename to new/)'] : ['(empty)'];
      const newFiles = stage === 'deliver' ? ['1797921767.M901.beta  [Unseen]'] : ['(empty)'];
      const curFiles = [];
      if (stage !== 'delete') curFiles.push('1797910001.M102.beta:2,S  [Msg 1: Seen]');
      curFiles.push('1797915500.M440.beta:2,RS [Msg 2: Replied, Seen]');
      if (stage === 'read' || stage === 'delete') {
        curFiles.push('1797921767.M901.beta:2,S  [Msg 3: Moved from new/ + Flag S]');
      }

      const notes = {
        initial: 'Maildir stores every message as its own immutable file inside three folders: tmp/, new/, and cur/. No mailbox wide file lock is ever needed.',
        deliver: 'MDA writes the new message into tmp/, calls fsync(), then atomically renames it into new/. Concurrent IMAP readers never observe half written bytes.',
        read: 'When Bob reads Msg 3 via IMAP, the server moves the file from new/ to cur/ and appends flag metadata (:2,S for Seen) to the filename.',
        delete: 'Deleting Msg 1 is a single O(1) unlink() call on one file. All other messages remain untouched with zero file rewrite overhead.'
      };

      viewEl.innerHTML = `
        <div class="maildir-grid">
          <div class="dir-box">
            <div class="dir-head">/var/mail/bob/Maildir/tmp/</div>
            ${tmpFiles.map((f) => `<div class="dir-file ${stage === 'deliver' ? 'hl-amber' : ''}">${escapeHtml(f)}</div>`).join('')}
          </div>
          <div class="dir-box">
            <div class="dir-head">/var/mail/bob/Maildir/new/</div>
            ${newFiles.map((f) => `<div class="dir-file ${stage === 'deliver' ? 'hl-emerald' : ''}">${escapeHtml(f)}</div>`).join('')}
          </div>
          <div class="dir-box">
            <div class="dir-head">/var/mail/bob/Maildir/cur/</div>
            ${curFiles.map((f) => `<div class="dir-file ${f.includes('Msg 3') ? 'hl-cyan' : ''}">${escapeHtml(f)}</div>`).join('')}
          </div>
        </div>
      `;
      noteEl.innerHTML = `<strong>Maildir Behavior:</strong> ${escapeHtml(notes[stage])}`;
    } else {
      let blocks = [];
      if (stage !== 'delete') {
        blocks.push({
          cls: 'mbox-chunk',
          text: 'From alice@alpha.lab.local Tue Dec 22 05:10:00 2026\nStatus: RO\nSubject: Msg 1\n\n>From line inside body had to be escaped with >.'
        });
      }
      blocks.push({
        cls: 'mbox-chunk',
        text: 'From ops@alpha.lab.local Tue Dec 22 05:45:00 2026\nStatus: RO\nSubject: Msg 2\n\nNightly lab backup completed.'
      });
      if (stage === 'deliver' || stage === 'read' || stage === 'delete') {
        blocks.push({
          cls: `mbox-chunk ${stage === 'deliver' ? 'hl-amber' : 'hl-cyan'}`,
          text: `From alice@alpha.lab.local Tue Dec 22 06:42:00 2026\n${stage === 'read' || stage === 'delete' ? 'Status: RO (Header rewritten inside flat file)\n' : ''}Subject: Msg 3\n\nAppended to end of single mbox file.`
        });
      }

      const notes = {
        initial: 'mbox concatenates all messages into one flat file (/var/mail/bob) delimited by lines starting with "From ". Body lines beginning with "From " must be escaped as ">From ".',
        deliver: 'MDA must acquire an exclusive lock (flock / dotlock) before appending bytes to the end of /var/mail/bob. IMAP sessions block until the lock clears.',
        read: 'Marking Msg 3 as read requires modifying Status headers inside the single monolithic file under lock, increasing crash corruption risk on NFS.',
        delete: 'Deleting Msg 1 forces the server to rewrite and compact the entire remaining multi gigabyte file under an exclusive lock!'
      };

      viewEl.innerHTML = `
        <div class="mbox-container">
          <div class="dir-head">/var/mail/bob  ${stage !== 'initial' ? '[EXCLUSIVE LOCK ACQUIRED]' : '[SINGLE FLAT FILE]'}</div>
          ${blocks.map((b) => `<pre class="${b.cls}">${escapeHtml(b.text)}</pre>`).join('')}
        </div>
      `;
      noteEl.innerHTML = `<strong>mbox Behavior:</strong> ${escapeHtml(notes[stage])}`;
    }
  }

  container.addEventListener('click', (event) => {
    const modeBtn = event.target.closest('[data-mode]');
    if (modeBtn) {
      mode = modeBtn.dataset.mode;
      update();
      return;
    }
    const stageBtn = event.target.closest('[data-stage]');
    if (stageBtn) {
      stage = stageBtn.dataset.stage;
      update();
    }
  });

  update();
}

function orgDomain(domain) {
  if (!domain || domain === 'none') return '';
  const parts = domain.split('.');
  return parts.length >= 3 ? parts.slice(-3).join('.') : domain;
}

function checkAlignment(headerFromDomain, candidateDomain, mode) {
  if (!candidateDomain || candidateDomain === 'none') return false;
  if (mode === 's') return headerFromDomain === candidateDomain;
  return orgDomain(headerFromDomain) === orgDomain(candidateDomain);
}

export function renderDmarcEvaluatorLab(container) {
  const state = {
    headerFrom: 'alpha.lab.local',
    mailFrom: 'mail.alpha.lab.local',
    spfResult: 'pass',
    dkimDomain: 'alpha.lab.local',
    dkimResult: 'pass',
    alignMode: 'r',
    policy: 'reject'
  };

  container.innerHTML = `
    <div class="lab-widget" data-lab="dmarc">
      <div class="lab-toolbar">
        <span class="lab-badge">LOCAL LAB DMARC ALIGNMENT &amp; POLICY SIMULATOR</span>
        <span class="lab-subbadge">Header From: <code>ceo@alpha.lab.local</code></span>
      </div>
      <div class="dmarc-controls">
        <label class="dmarc-field">
          <span>Envelope MAIL FROM Domain</span>
          <select data-bind="mailFrom">
            <option value="alpha.lab.local">alpha.lab.local (Exact)</option>
            <option value="mail.alpha.lab.local" selected>mail.alpha.lab.local (Subdomain)</option>
            <option value="rogue.lab.test">rogue.lab.test (External)</option>
          </select>
        </label>
        <label class="dmarc-field">
          <span>SPF Evaluation</span>
          <select data-bind="spfResult">
            <option value="pass" selected>SPF Pass</option>
            <option value="softfail">SPF SoftFail</option>
            <option value="fail">SPF Fail</option>
          </select>
        </label>
        <label class="dmarc-field">
          <span>DKIM Signing Domain (d=)</span>
          <select data-bind="dkimDomain">
            <option value="alpha.lab.local" selected>alpha.lab.local (Exact)</option>
            <option value="mail.alpha.lab.local">mail.alpha.lab.local (Subdomain)</option>
            <option value="relay.other.test">relay.other.test (Third Party)</option>
            <option value="none">No DKIM Signature</option>
          </select>
        </label>
        <label class="dmarc-field">
          <span>DKIM Verification</span>
          <select data-bind="dkimResult">
            <option value="pass" selected>DKIM Pass</option>
            <option value="fail">DKIM Fail (Body Altered)</option>
            <option value="none">None</option>
          </select>
        </label>
        <label class="dmarc-field">
          <span>Alignment Mode (aspf / adkim)</span>
          <select data-bind="alignMode">
            <option value="r" selected>Relaxed (r): Subdomains align</option>
            <option value="s">Strict (s): Exact domain match only</option>
          </select>
        </label>
        <label class="dmarc-field">
          <span>DMARC Policy (p=)</span>
          <select data-bind="policy">
            <option value="none">p=none (Monitor &amp; Report)</option>
            <option value="quarantine">p=quarantine (Spam Folder)</option>
            <option value="reject" selected>p=reject (SMTP 550 Refuse)</option>
          </select>
        </label>
      </div>
      <div class="dmarc-output" data-role="output"></div>
    </div>
  `;

  const outputEl = container.querySelector('[data-role="output"]');

  function update() {
    const spfAligned = checkAlignment(state.headerFrom, state.mailFrom, state.alignMode);
    const dkimAligned = checkAlignment(state.headerFrom, state.dkimDomain, state.alignMode);
    const spfQualified = state.spfResult === 'pass' && spfAligned;
    const dkimQualified = state.dkimResult === 'pass' && state.dkimDomain !== 'none' && dkimAligned;
    const dmarcPass = spfQualified || dkimQualified;

    let disposition = 'none';
    let actionLabel = 'DELIVER TO INBOX';
    let actionClass = 'status-ok';

    if (!dmarcPass) {
      disposition = state.policy;
      if (state.policy === 'none') {
        actionLabel = 'DELIVER + LOG IN RUA REPORT (p=none)';
        actionClass = 'status-warn';
      } else if (state.policy === 'quarantine') {
        actionLabel = 'ROUTE TO SPAM / QUARANTINE (p=quarantine)';
        actionClass = 'status-warn';
      } else {
        actionLabel = 'REJECT AT SMTP: 550 5.7.1 DMARC FAIL (p=reject)';
        actionClass = 'status-danger';
      }
    }

    const xmlSnippet = `<record>
  <row>
    <source_ip>198.51.100.44</source_ip>
    <count>1</count>
    <policy_evaluated>
      <disposition>${disposition}</disposition>
      <dkim>${dkimQualified ? 'pass' : 'fail'}</dkim>
      <spf>${spfQualified ? 'pass' : 'fail'}</spf>
    </policy_evaluated>
  </row>
  <identifiers><header_from>${state.headerFrom}</header_from></identifiers>
</record>`;

    outputEl.innerHTML = `
      <div class="dmarc-results-grid">
        <div class="dmarc-status-box">
          <div class="dmarc-check-row">
            <span>SPF Pass + Aligned:</span>
            <strong class="${spfQualified ? 'txt-emerald' : 'txt-rose'}">${state.spfResult.toUpperCase()} / ${spfAligned ? 'ALIGNED' : 'UNALIGNED'}</strong>
          </div>
          <div class="dmarc-check-row">
            <span>DKIM Pass + Aligned:</span>
            <strong class="${dkimQualified ? 'txt-emerald' : 'txt-rose'}">${state.dkimResult.toUpperCase()} / ${dkimAligned ? 'ALIGNED' : 'UNALIGNED'}</strong>
          </div>
          <div class="dmarc-verdict ${actionClass}">
            <div>DMARC RESULT: <strong>${dmarcPass ? 'PASS' : 'FAIL'}</strong></div>
            <div class="verdict-action">${actionLabel}</div>
          </div>
          <div class="dmarc-dns-line">
            DNS TXT: <code>_dmarc.alpha.lab.local</code> &rarr; <code>v=DMARC1; p=${state.policy}; adkim=${state.alignMode}; aspf=${state.alignMode}; rua=mailto:dmarc_agg@alpha.lab.local</code>
          </div>
        </div>
        <div class="dmarc-xml-box">
          <div class="xml-title">Simulated Daily XML Aggregate Report (rua)</div>
          <pre class="xml-pre">${escapeHtml(xmlSnippet)}</pre>
        </div>
      </div>
    `;
  }

  container.addEventListener('change', (event) => {
    const sel = event.target.closest('[data-bind]');
    if (!sel) return;
    state[sel.dataset.bind] = sel.value;
    update();
  });

  update();
}

export const labRenderers = {
  smtpWire: renderSmtpWireLab,
  envelopeHeader: renderEnvelopeHeaderLab,
  storageModel: renderStorageModelLab,
  dmarcEvaluator: renderDmarcEvaluatorLab
};
