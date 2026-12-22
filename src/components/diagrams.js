/* Reusable technical SVG diagrams for the SMTP protocol presentation. */

function markerDefs(prefix) {
  return `
    <defs>
      <marker id="${prefix}ArrowCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent-cyan)" />
      </marker>
      <marker id="${prefix}ArrowEmerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent-emerald)" />
      </marker>
      <marker id="${prefix}ArrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent-amber)" />
      </marker>
      <marker id="${prefix}ArrowRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent-rose)" />
      </marker>
      <marker id="${prefix}ArrowViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent-violet)" />
      </marker>
      <marker id="${prefix}ArrowMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--svg-muted)" />
      </marker>
    </defs>
  `;
}

export const diagrams = {
  heroEcosystem: `
    <svg class="diagram-svg" viewBox="0 0 920 270" role="img" aria-label="Complete Internet email transport and access pipeline from sender client to recipient mailbox">
      ${markerDefs('hero')}
      <rect x="8" y="8" width="904" height="254" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="26" y="34" class="svg-eyebrow" fill="var(--accent-cyan)">END TO END ELECTRONIC MAIL ECOSYSTEM</text>

      <!-- DNS Box at top center -->
      <rect x="355" y="22" width="210" height="52" fill="var(--svg-surface)" stroke="var(--accent-violet)" stroke-width="1.5" />
      <text x="460" y="44" text-anchor="middle" class="svg-title" fill="var(--accent-violet)">DNS Authority</text>
      <text x="460" y="62" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">MX, A, AAAA, SPF, DKIM, DMARC</text>

      <!-- Main flow nodes -->
      <rect x="26" y="114" width="110" height="74" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.5" />
      <text x="81" y="142" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Alice MUA</text>
      <text x="81" y="160" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">Mail Client</text>
      <text x="81" y="176" text-anchor="middle" class="svg-badge" fill="var(--accent-cyan)">Compose</text>

      <rect x="176" y="114" width="116" height="74" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.5" />
      <text x="234" y="142" text-anchor="middle" class="svg-title" fill="var(--svg-text)">MSA</text>
      <text x="234" y="160" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">Submission</text>
      <text x="234" y="176" text-anchor="middle" class="svg-badge" fill="var(--accent-emerald)">AUTH + TLS</text>

      <rect x="332" y="114" width="122" height="74" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-width="1.5" />
      <text x="393" y="142" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Sender MTA</text>
      <text x="393" y="160" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">Spool + DKIM</text>
      <text x="393" y="176" text-anchor="middle" class="svg-badge" fill="var(--accent-amber)">Queue</text>

      <rect x="496" y="114" width="122" height="74" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-width="1.5" />
      <text x="557" y="142" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Target MTA</text>
      <text x="557" y="160" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">SPF + DMARC</text>
      <text x="557" y="176" text-anchor="middle" class="svg-badge" fill="var(--accent-emerald)">Verify</text>

      <rect x="654" y="114" width="106" height="74" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-width="1.5" />
      <text x="707" y="142" text-anchor="middle" class="svg-title" fill="var(--svg-text)">MDA + Store</text>
      <text x="707" y="160" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">Maildir</text>
      <text x="707" y="176" text-anchor="middle" class="svg-badge" fill="var(--accent-emerald)">Atomic Write</text>

      <rect x="794" y="114" width="100" height="74" fill="var(--svg-surface)" stroke="var(--accent-violet)" stroke-width="1.5" />
      <text x="844" y="142" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Bob MUA</text>
      <text x="844" y="160" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">Phone + PC</text>
      <text x="844" y="176" text-anchor="middle" class="svg-badge" fill="var(--accent-violet)">Read + Sync</text>

      <!-- Connecting arrows -->
      <line x1="136" y1="151" x2="173" y2="151" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#heroArrowCyan)" />
      <text x="155" y="141" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">465/587</text>

      <line x1="292" y1="151" x2="329" y2="151" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#heroArrowCyan)" />
      <text x="310" y="141" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Local</text>

      <line x1="454" y1="151" x2="493" y2="151" stroke="var(--accent-amber)" stroke-width="2" marker-end="url(#heroArrowAmber)" />
      <text x="473" y="141" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">Port 25</text>

      <line x1="618" y1="151" x2="651" y2="151" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#heroArrowEmerald)" />
      <text x="635" y="141" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">LMTP</text>

      <line x1="760" y1="151" x2="791" y2="151" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#heroArrowViolet)" />
      <text x="776" y="141" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">993/995</text>

      <!-- DNS queries -->
      <line x1="393" y1="114" x2="425" y2="76" stroke="var(--accent-violet)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#heroArrowViolet)" />
      <text x="378" y="96" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">MX Lookup</text>
      <line x1="557" y1="114" x2="500" y2="76" stroke="var(--accent-violet)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#heroArrowViolet)" />
      <text x="556" y="96" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">TXT Checks</text>

      <!-- Bottom domain brackets -->
      <rect x="26" y="206" width="592" height="36" fill="var(--tint-cyan)" stroke="var(--accent-cyan)" stroke-opacity="0.4" />
      <text x="322" y="229" text-anchor="middle" class="svg-small" fill="var(--accent-cyan)">SMTP PUSH TRANSPORT (RFC 5321): Reliable store and forward delivery</text>

      <rect x="654" y="206" width="240" height="36" fill="var(--tint-violet)" stroke="var(--accent-violet)" stroke-opacity="0.4" />
      <text x="774" y="229" text-anchor="middle" class="svg-small" fill="var(--accent-violet)">IMAP / POP3 PULL ACCESS</text>
    </svg>
  `,

  tcpStack: `
    <svg class="diagram-svg" viewBox="0 0 540 360" role="img" aria-label="SMTP placement within the TCP IP protocol stack">
      ${markerDefs('stack')}
      <rect x="6" y="6" width="528" height="348" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-cyan)">PROTOCOL STACK ARCHITECTURE</text>

      <!-- Layer 7 -->
      <rect x="24" y="52" width="492" height="72" fill="var(--tint-cyan)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="42" y="77" class="svg-title" fill="var(--accent-cyan)">Application Layer: SMTP (RFC 5321)</text>
      <text x="42" y="98" class="svg-small" fill="var(--svg-text)">Text command and reply dialogue: EHLO, MAIL FROM, RCPT TO, DATA</text>
      <text x="42" y="114" class="svg-tiny" fill="var(--svg-muted)">Payload formatted per IMF (RFC 5322) + MIME (RFC 2045)</text>

      <!-- TLS Layer -->
      <rect x="24" y="136" width="492" height="54" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" stroke-width="1.5" />
      <text x="42" y="160" class="svg-title" fill="var(--accent-emerald)">Transport Security: TLS 1.2 / TLS 1.3</text>
      <text x="42" y="178" class="svg-small" fill="var(--svg-text)">Explicit upgrade via STARTTLS (25 / 587) or Implicit TLS (465)</text>

      <!-- Layer 4 -->
      <rect x="24" y="202" width="492" height="58" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-width="1.5" />
      <text x="42" y="226" class="svg-title" fill="var(--accent-amber)">Transport Layer: TCP (Reliable Ordered Stream)</text>
      <text x="42" y="246" class="svg-small" fill="var(--svg-muted)">Guarantees byte ordering, retransmission, and flow control</text>

      <!-- Layer 3 & 2 -->
      <rect x="24" y="272" width="238" height="62" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <text x="143" y="298" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Internet Layer</text>
      <text x="143" y="318" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">IPv4 / IPv6 Packet Routing</text>

      <rect x="278" y="272" width="238" height="62" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <text x="397" y="298" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Link Layer</text>
      <text x="397" y="318" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">Ethernet, Fiber, WiFi</text>
    </svg>
  `,

  genericVsSmtp: `
    <svg class="diagram-svg" viewBox="0 0 600 360" role="img" aria-label="Comparison showing why direct generic file transfer fails when destination is offline while SMTP queues reliably">
      ${markerDefs('gen')}
      <rect x="6" y="6" width="588" height="348" fill="var(--svg-bg)" stroke="var(--svg-border)" />

      <!-- Top Scenario: Generic File Transfer -->
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-rose)">GENERIC FILE TRANSFER (SYNCHRONOUS COUPLING)</text>
      <rect x="24" y="48" width="130" height="62" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <text x="89" y="76" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Sender Host</text>
      <text x="89" y="95" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">FTP / HTTP Push</text>

      <line x1="154" y1="79" x2="365" y2="79" stroke="var(--accent-rose)" stroke-width="2" stroke-dasharray="6 4" />
      <circle cx="378" cy="79" r="14" fill="var(--tint-rose)" stroke="var(--accent-rose)" stroke-width="2" />
      <text x="378" y="84" text-anchor="middle" class="svg-title" fill="var(--accent-rose)">X</text>
      <text x="260" y="68" text-anchor="middle" class="svg-small" fill="var(--accent-rose)">Connection Refused / Timeout</text>

      <rect x="434" y="48" width="140" height="62" fill="var(--svg-surface)" stroke="var(--accent-rose)" stroke-dasharray="5 3" />
      <text x="504" y="76" text-anchor="middle" class="svg-title" fill="var(--svg-muted)">Target Host</text>
      <text x="504" y="95" text-anchor="middle" class="svg-small" fill="var(--accent-rose)">Offline / Rebooting</text>

      <rect x="24" y="122" width="550" height="34" fill="var(--tint-rose)" />
      <text x="299" y="143" text-anchor="middle" class="svg-small" fill="var(--accent-rose)">Transfer aborts immediately; user must manually retry later; no domain routing or bounce reports</text>

      <!-- Divider -->
      <line x1="24" y1="174" x2="574" y2="174" stroke="var(--svg-border)" stroke-dasharray="4 4" />

      <!-- Bottom Scenario: SMTP Store and Forward -->
      <text x="24" y="202" class="svg-eyebrow" fill="var(--accent-emerald)">SMTP STORE AND FORWARD (ASYNCHRONOUS RELAY)</text>

      <rect x="24" y="216" width="114" height="68" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.5" />
      <text x="81" y="246" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Sender MUA</text>
      <text x="81" y="264" text-anchor="middle" class="svg-small" fill="var(--accent-emerald)">Submits once</text>

      <line x1="138" y1="250" x2="180" y2="250" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#genArrowEmerald)" />

      <rect x="184" y="216" width="174" height="68" fill="var(--tint-amber)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="271" y="242" text-anchor="middle" class="svg-title" fill="var(--accent-amber)">Outbound MTA Spool</text>
      <text x="271" y="260" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Durable disk queue</text>
      <text x="271" y="275" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Retries over hours or days</text>

      <line x1="358" y1="250" x2="430" y2="250" stroke="var(--accent-amber)" stroke-width="2" marker-end="url(#genArrowAmber)" />
      <text x="394" y="240" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">Retry OK</text>

      <rect x="434" y="216" width="140" height="68" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-width="1.5" />
      <text x="504" y="244" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Target MX</text>
      <text x="504" y="262" text-anchor="middle" class="svg-small" fill="var(--accent-emerald)">Recovers online</text>
      <text x="504" y="276" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Returns 250 OK</text>

      <rect x="24" y="300" width="550" height="36" fill="var(--tint-emerald)" />
      <text x="299" y="322" text-anchor="middle" class="svg-small" fill="var(--accent-emerald)">Sender disconnects cleanly after submission; MTA guarantees delivery or structured DSN bounce</text>
    </svg>
  `,

  storeAndForward: `
    <svg class="diagram-svg" viewBox="0 0 640 370" role="img" aria-label="Multi hop store and forward pipeline with durable disk spools, retry backoff, and bounce generation">
      ${markerDefs('saf')}
      <rect x="6" y="6" width="628" height="358" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-cyan)">DURABLE STORE AND FORWARD CONTRACT</text>

      <!-- Hop 1 -->
      <rect x="24" y="54" width="156" height="128" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.5" />
      <text x="102" y="78" text-anchor="middle" class="svg-title" fill="var(--accent-cyan)">Hop 1: MSA</text>
      <rect x="42" y="92" width="120" height="44" fill="var(--tint-amber)" stroke="var(--accent-amber)" />
      <text x="102" y="112" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Disk Spool 1</text>
      <text x="102" y="128" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">fsync before 250</text>
      <text x="102" y="164" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Adds Received #1</text>

      <!-- Hop 2 -->
      <rect x="242" y="54" width="156" height="128" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-width="1.5" />
      <text x="320" y="78" text-anchor="middle" class="svg-title" fill="var(--accent-amber)">Hop 2: Relay MTA</text>
      <rect x="260" y="92" width="120" height="44" fill="var(--tint-amber)" stroke="var(--accent-amber)" />
      <text x="320" y="112" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Disk Spool 2</text>
      <text x="320" y="128" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">fsync before 250</text>
      <text x="320" y="164" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Adds Received #2</text>

      <!-- Hop 3 -->
      <rect x="460" y="54" width="156" height="128" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-width="1.5" />
      <text x="538" y="78" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">Hop 3: Target MX</text>
      <rect x="478" y="92" width="120" height="44" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" />
      <text x="538" y="112" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Final Mailbox</text>
      <text x="538" y="128" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">Atomic Maildir</text>
      <text x="538" y="164" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Adds Received #3</text>

      <!-- Forward arrows -->
      <line x1="180" y1="104" x2="238" y2="104" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#safArrowCyan)" />
      <text x="209" y="95" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">DATA</text>
      <line x1="238" y1="126" x2="180" y2="126" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#safArrowEmerald)" />
      <text x="209" y="141" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">250 OK</text>

      <line x1="398" y1="104" x2="456" y2="104" stroke="var(--accent-amber)" stroke-width="2" marker-end="url(#safArrowAmber)" />
      <text x="427" y="95" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">DATA</text>
      <line x1="456" y1="126" x2="398" y2="126" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#safArrowEmerald)" />
      <text x="427" y="141" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">250 OK</text>

      <!-- Failure branches below Hop 2 -->
      <rect x="24" y="218" width="280" height="124" fill="var(--tint-amber)" stroke="var(--accent-amber)" />
      <text x="40" y="242" class="svg-title" fill="var(--accent-amber)">Transient Failure (4xx / Timeout)</text>
      <text x="40" y="264" class="svg-small" fill="var(--svg-text)">Move message to Deferred Queue</text>
      <text x="40" y="284" class="svg-small" fill="var(--svg-muted)">Exponential backoff: 5m, 15m, 30m, 1h</text>
      <text x="40" y="304" class="svg-small" fill="var(--svg-muted)">Keep retrying up to queue lifetime (5 days)</text>
      <text x="40" y="324" class="svg-tiny" fill="var(--accent-amber)">Send delay warning DSN if configured</text>

      <rect x="336" y="218" width="280" height="124" fill="var(--tint-rose)" stroke="var(--accent-rose)" />
      <text x="352" y="242" class="svg-title" fill="var(--accent-rose)">Permanent Failure (5xx / Expired)</text>
      <text x="352" y="264" class="svg-small" fill="var(--svg-text)">Stop retries and generate DSN Bounce</text>
      <text x="352" y="284" class="svg-small" fill="var(--svg-muted)">Uses null envelope sender: MAIL FROM:&lt;&gt;</text>
      <text x="352" y="304" class="svg-small" fill="var(--svg-muted)">Null sender prevents infinite bounce loops</text>
      <text x="352" y="324" class="svg-tiny" fill="var(--accent-rose)">Delivered back to original Return Path</text>

      <path d="M 300 182 L 300 202 L 164 202 L 164 214" fill="none" stroke="var(--accent-amber)" stroke-width="1.8" marker-end="url(#safArrowAmber)" />
      <path d="M 340 182 L 340 202 L 476 202 L 476 214" fill="none" stroke="var(--accent-rose)" stroke-width="1.8" marker-end="url(#safArrowRose)" />
    </svg>
  `,

  historyTimeline: `
    <svg class="diagram-svg" viewBox="0 0 920 300" role="img" aria-label="Historical evolution timeline of electronic mail and SMTP from 1965 to modern extensions">
      <rect x="8" y="8" width="904" height="284" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="26" y="34" class="svg-eyebrow" fill="var(--accent-cyan)">SIX DECADES OF ELECTRONIC MAIL EVOLUTION</text>

      <!-- Main spine -->
      <line x1="48" y1="152" x2="872" y2="152" stroke="var(--accent-cyan)" stroke-width="3" stroke-linecap="round" />

      <!-- Node 1: 1965 -->
      <circle cx="84" cy="152" r="8" fill="var(--accent-cyan)" />
      <line x1="84" y1="144" x2="84" y2="112" stroke="var(--accent-cyan)" stroke-width="1.5" />
      <rect x="24" y="52" width="122" height="60" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <text x="85" y="72" text-anchor="middle" class="svg-badge" fill="var(--accent-cyan)">1965 to 1971</text>
      <text x="85" y="89" text-anchor="middle" class="svg-small" fill="var(--svg-text)">CTSS &amp; Unix mail</text>
      <text x="85" y="104" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Local host files</text>

      <!-- Node 2: 1971 -->
      <circle cx="192" cy="152" r="8" fill="var(--accent-violet)" />
      <line x1="192" y1="160" x2="192" y2="192" stroke="var(--accent-violet)" stroke-width="1.5" />
      <rect x="126" y="192" width="132" height="64" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="192" y="212" text-anchor="middle" class="svg-badge" fill="var(--accent-violet)">1971 ARPANET</text>
      <text x="192" y="229" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Ray Tomlinson</text>
      <text x="192" y="245" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">user@host &amp; CPYNET</text>

      <!-- Node 3: 1973 to 1979 -->
      <circle cx="300" cy="152" r="8" fill="var(--accent-amber)" />
      <line x1="300" y1="144" x2="300" y2="112" stroke="var(--accent-amber)" stroke-width="1.5" />
      <rect x="234" y="52" width="132" height="60" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <text x="300" y="72" text-anchor="middle" class="svg-badge" fill="var(--accent-amber)">1973 to 1979</text>
      <text x="300" y="89" text-anchor="middle" class="svg-small" fill="var(--svg-text)">FTP MAIL &amp; RFC 733</text>
      <text x="300" y="104" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Header standards</text>

      <!-- Node 4: 1982 -->
      <circle cx="408" cy="152" r="8" fill="var(--accent-emerald)" />
      <line x1="408" y1="160" x2="408" y2="192" stroke="var(--accent-emerald)" stroke-width="1.5" />
      <rect x="342" y="192" width="132" height="64" fill="var(--svg-surface)" stroke="var(--accent-emerald)" />
      <text x="408" y="212" text-anchor="middle" class="svg-badge" fill="var(--accent-emerald)">1982 RFC 821</text>
      <text x="408" y="229" text-anchor="middle" class="svg-small" fill="var(--svg-text)">SMTP &amp; RFC 822</text>
      <text x="408" y="245" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Jon Postel core</text>

      <!-- Node 5: 1986 -->
      <circle cx="516" cy="152" r="8" fill="var(--accent-cyan)" />
      <line x1="516" y1="144" x2="516" y2="112" stroke="var(--accent-cyan)" stroke-width="1.5" />
      <rect x="450" y="52" width="132" height="60" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <text x="516" y="72" text-anchor="middle" class="svg-badge" fill="var(--accent-cyan)">1986 RFC 974</text>
      <text x="516" y="89" text-anchor="middle" class="svg-small" fill="var(--svg-text)">DNS MX Records</text>
      <text x="516" y="104" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Dynamic routing</text>

      <!-- Node 6: 1995 -->
      <circle cx="624" cy="152" r="8" fill="var(--accent-violet)" />
      <line x1="624" y1="160" x2="624" y2="192" stroke="var(--accent-violet)" stroke-width="1.5" />
      <rect x="558" y="192" width="132" height="64" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="624" y="212" text-anchor="middle" class="svg-badge" fill="var(--accent-violet)">1993 to 1996</text>
      <text x="624" y="229" text-anchor="middle" class="svg-small" fill="var(--svg-text)">ESMTP &amp; MIME</text>
      <text x="624" y="245" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">EHLO, SIZE, 8BIT</text>

      <!-- Node 7: 1998 to 2008 -->
      <circle cx="732" cy="152" r="8" fill="var(--accent-amber)" />
      <line x1="732" y1="144" x2="732" y2="112" stroke="var(--accent-amber)" stroke-width="1.5" />
      <rect x="666" y="52" width="132" height="60" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <text x="732" y="72" text-anchor="middle" class="svg-badge" fill="var(--accent-amber)">1998 to 2008</text>
      <text x="732" y="89" text-anchor="middle" class="svg-small" fill="var(--svg-text)">587, STARTTLS</text>
      <text x="732" y="104" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">RFC 5321 / 5322</text>

      <!-- Node 8: 2012+ -->
      <circle cx="836" cy="152" r="8" fill="var(--accent-emerald)" />
      <line x1="836" y1="160" x2="836" y2="192" stroke="var(--accent-emerald)" stroke-width="1.5" />
      <rect x="762" y="192" width="134" height="64" fill="var(--svg-surface)" stroke="var(--accent-emerald)" />
      <text x="829" y="212" text-anchor="middle" class="svg-badge" fill="var(--accent-emerald)">2012 to Modern</text>
      <text x="829" y="229" text-anchor="middle" class="svg-small" fill="var(--svg-text)">SPF, DKIM, DMARC</text>
      <text x="829" y="245" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">465 TLS, MTA STS</text>
    </svg>
  `,

  mailRolesArchitecture: `
    <svg class="diagram-svg" viewBox="0 0 920 310" role="img" aria-label="Mail agent roles architecture showing MUA, MSA, MTA, and MDA trust boundaries">
      ${markerDefs('roles')}
      <rect x="8" y="8" width="904" height="294" fill="var(--svg-bg)" stroke="var(--svg-border)" />

      <!-- Domain Zones -->
      <rect x="24" y="24" width="424" height="260" fill="var(--tint-cyan)" stroke="var(--accent-cyan)" stroke-opacity="0.35" stroke-dasharray="5 3" />
      <text x="40" y="46" class="svg-eyebrow" fill="var(--accent-cyan)">SENDER DOMAIN (alpha.lab.local)</text>

      <rect x="472" y="24" width="424" height="260" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" stroke-opacity="0.35" stroke-dasharray="5 3" />
      <text x="488" y="46" class="svg-eyebrow" fill="var(--accent-emerald)">RECIPIENT DOMAIN (beta.lab.local)</text>

      <!-- MUA -->
      <rect x="40" y="68" width="118" height="148" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="99" y="94" text-anchor="middle" class="svg-title" fill="var(--accent-cyan)">MUA</text>
      <text x="99" y="114" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Mail User Agent</text>
      <text x="99" y="140" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Composes MIME</text>
      <text x="99" y="156" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Formats headers</text>
      <text x="99" y="172" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Authenticates</text>
      <text x="99" y="200" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">Thunderbird / Mail</text>

      <!-- MSA -->
      <rect x="180" y="68" width="118" height="148" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="239" y="94" text-anchor="middle" class="svg-title" fill="var(--accent-cyan)">MSA</text>
      <text x="239" y="114" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Submission Agent</text>
      <text x="239" y="140" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Enforces SASL AUTH</text>
      <text x="239" y="156" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Checks sender policy</text>
      <text x="239" y="172" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Fixes Date/Msg ID</text>
      <text x="239" y="200" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">Ports 465 &amp; 587</text>

      <!-- Outbound MTA -->
      <rect x="320" y="68" width="114" height="148" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="377" y="94" text-anchor="middle" class="svg-title" fill="var(--accent-amber)">Sender MTA</text>
      <text x="377" y="114" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Transfer Agent</text>
      <text x="377" y="140" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Signs DKIM</text>
      <text x="377" y="156" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Queries DNS MX</text>
      <text x="377" y="172" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Manages Queue</text>
      <text x="377" y="200" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">Postfix / Exim</text>

      <!-- Inbound MTA -->
      <rect x="488" y="68" width="122" height="148" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="549" y="94" text-anchor="middle" class="svg-title" fill="var(--accent-amber)">Target MTA</text>
      <text x="549" y="114" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Inbound MX</text>
      <text x="549" y="140" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Validates SPF</text>
      <text x="549" y="156" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Checks DKIM/DMARC</text>
      <text x="549" y="172" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Filters spam</text>
      <text x="549" y="200" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">Port 25 Listen</text>

      <!-- MDA -->
      <rect x="632" y="68" width="118" height="148" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-width="1.6" />
      <text x="691" y="94" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">MDA</text>
      <text x="691" y="114" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Delivery Agent</text>
      <text x="691" y="140" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Runs Sieve rules</text>
      <text x="691" y="156" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Checks quota</text>
      <text x="691" y="172" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Writes to disk</text>
      <text x="691" y="200" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">Dovecot LMTP</text>

      <!-- Mailbox -->
      <rect x="772" y="68" width="108" height="148" fill="var(--svg-surface)" stroke="var(--accent-violet)" stroke-width="1.6" />
      <text x="826" y="94" text-anchor="middle" class="svg-title" fill="var(--accent-violet)">Mail Store</text>
      <text x="826" y="114" text-anchor="middle" class="svg-small" fill="var(--svg-text)">User Mailbox</text>
      <text x="826" y="140" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Maildir folders</text>
      <text x="826" y="156" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Served via IMAP</text>
      <text x="826" y="172" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">or POP3</text>
      <text x="826" y="200" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">Ports 993 / 995</text>

      <!-- Arrows -->
      <line x1="158" y1="142" x2="177" y2="142" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#rolesArrowCyan)" />
      <line x1="298" y1="142" x2="317" y2="142" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#rolesArrowCyan)" />
      <line x1="434" y1="142" x2="485" y2="142" stroke="var(--accent-amber)" stroke-width="2.2" marker-end="url(#rolesArrowAmber)" />
      <text x="460" y="131" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">SMTP 25</text>
      <line x1="610" y1="142" x2="629" y2="142" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#rolesArrowEmerald)" />
      <line x1="750" y1="142" x2="769" y2="142" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#rolesArrowViolet)" />

      <!-- Trust boundary captions -->
      <text x="236" y="254" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Authenticated submission trust zone</text>
      <text x="684" y="254" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Untrusted Internet intake hardened by SPF, DKIM, DMARC</text>
    </svg>
  `,

  spoolQueueLifecycle: `
    <svg class="diagram-svg" viewBox="0 0 620 365" role="img" aria-label="MTA spool and queue state machine showing incoming, active, deferred, bounce, and delivered transitions">
      ${markerDefs('spool')}
      <rect x="6" y="6" width="608" height="353" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-amber)">MTA SPOOL AND QUEUE ENGINE (LOCAL LAB MODEL)</text>

      <!-- Incoming -->
      <rect x="24" y="58" width="142" height="72" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="95" y="84" text-anchor="middle" class="svg-title" fill="var(--accent-cyan)">incoming/</text>
      <text x="95" y="103" text-anchor="middle" class="svg-small" fill="var(--svg-text)">New spool files</text>
      <text x="95" y="119" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">fsync + Queue ID</text>

      <!-- Active -->
      <rect x="228" y="58" width="160" height="72" fill="var(--tint-amber)" stroke="var(--accent-amber)" stroke-width="1.8" />
      <text x="308" y="84" text-anchor="middle" class="svg-title" fill="var(--accent-amber)">active/</text>
      <text x="308" y="103" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Queue Manager</text>
      <text x="308" y="119" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Bounded workers</text>

      <!-- Delivered -->
      <rect x="454" y="58" width="140" height="72" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" stroke-width="1.6" />
      <text x="524" y="84" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">Delivered</text>
      <text x="524" y="103" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Remote 250 OK</text>
      <text x="524" y="119" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Spool file removed</text>

      <!-- Deferred -->
      <rect x="228" y="198" width="160" height="84" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="308" y="224" text-anchor="middle" class="svg-title" fill="var(--accent-amber)">deferred/</text>
      <text x="308" y="244" text-anchor="middle" class="svg-small" fill="var(--svg-text)">4xx / Network Down</text>
      <text x="308" y="262" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Exponential backoff</text>
      <text x="308" y="276" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">Retry clock active</text>

      <!-- Hold / Inspect -->
      <rect x="24" y="198" width="142" height="84" fill="var(--svg-surface)" stroke="var(--accent-violet)" stroke-width="1.5" />
      <text x="95" y="224" text-anchor="middle" class="svg-title" fill="var(--accent-violet)">hold/</text>
      <text x="95" y="244" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Admin Quarantine</text>
      <text x="95" y="262" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Paused for audit</text>
      <text x="95" y="276" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">Manual release</text>

      <!-- Bounce -->
      <rect x="454" y="198" width="140" height="84" fill="var(--tint-rose)" stroke="var(--accent-rose)" stroke-width="1.6" />
      <text x="524" y="224" text-anchor="middle" class="svg-title" fill="var(--accent-rose)">bounce/</text>
      <text x="524" y="244" text-anchor="middle" class="svg-small" fill="var(--svg-text)">5xx or TTL Expired</text>
      <text x="524" y="262" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Generates DSN</text>
      <text x="524" y="276" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">Null sender &lt;&gt;</text>

      <!-- Arrows -->
      <line x1="166" y1="94" x2="224" y2="94" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#spoolArrowCyan)" />
      <text x="195" y="84" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Claim</text>

      <line x1="388" y1="94" x2="450" y2="94" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#spoolArrowEmerald)" />
      <text x="419" y="84" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">2xx</text>

      <!-- Active to Deferred and Back -->
      <line x1="286" y1="130" x2="286" y2="194" stroke="var(--accent-amber)" stroke-width="2" marker-end="url(#spoolArrowAmber)" />
      <text x="252" y="166" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">4xx Defer</text>

      <line x1="330" y1="198" x2="330" y2="134" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#spoolArrowCyan)" />
      <text x="366" y="166" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">Requeue</text>

      <!-- Active to Bounce -->
      <path d="M 388 112 L 422 112 L 422 224 L 450 224" fill="none" stroke="var(--accent-rose)" stroke-width="1.8" marker-end="url(#spoolArrowRose)" />
      <text x="436" y="176" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">5xx</text>

      <!-- Deferred to Bounce -->
      <line x1="388" y1="252" x2="450" y2="252" stroke="var(--accent-rose)" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#spoolArrowRose)" />
      <text x="419" y="243" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">Max Age</text>

      <!-- Incoming to Hold -->
      <line x1="95" y1="130" x2="95" y2="194" stroke="var(--accent-violet)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#spoolArrowViolet)" />
      <text x="132" y="166" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">Policy Hold</text>

      <!-- Footer bar -->
      <rect x="24" y="304" width="570" height="36" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <text x="309" y="326" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">Each spool entry stores both Envelope Metadata (MAIL FROM / RCPT TO) and raw RFC 5322 payload</text>
    </svg>
  `,

  dnsMxLookup: `
    <svg class="diagram-svg" viewBox="0 0 640 375" role="img" aria-label="Sequence diagram of DNS MX lookup, priority sorting, A and AAAA resolution, and primary to secondary failover">
      ${markerDefs('dns')}
      <rect x="6" y="6" width="628" height="363" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="32" class="svg-eyebrow" fill="var(--accent-violet)">DNS MX RESOLUTION AND FAILOVER SEQUENCE</text>

      <!-- Swimlane headers -->
      <rect x="24" y="46" width="126" height="36" fill="var(--svg-surface)" stroke="var(--accent-cyan)" />
      <text x="87" y="69" text-anchor="middle" class="svg-small" fill="var(--accent-cyan)">Outbound MTA</text>

      <rect x="190" y="46" width="134" height="36" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="257" y="69" text-anchor="middle" class="svg-small" fill="var(--accent-violet)">DNS Resolver</text>

      <rect x="364" y="46" width="114" height="36" fill="var(--svg-surface)" stroke="var(--accent-rose)" />
      <text x="421" y="69" text-anchor="middle" class="svg-small" fill="var(--accent-rose)">mx1 (Pref 10)</text>

      <rect x="502" y="46" width="114" height="36" fill="var(--svg-surface)" stroke="var(--accent-emerald)" />
      <text x="559" y="69" text-anchor="middle" class="svg-small" fill="var(--accent-emerald)">mx2 (Pref 20)</text>

      <!-- Lifelines -->
      <line x1="87" y1="82" x2="87" y2="348" stroke="var(--svg-border)" stroke-dasharray="4 4" />
      <line x1="257" y1="82" x2="257" y2="348" stroke="var(--svg-border)" stroke-dasharray="4 4" />
      <line x1="421" y1="82" x2="421" y2="348" stroke="var(--svg-border)" stroke-dasharray="4 4" />
      <line x1="559" y1="82" x2="559" y2="348" stroke="var(--svg-border)" stroke-dasharray="4 4" />

      <!-- Step 1: MX Query -->
      <line x1="87" y1="110" x2="253" y2="110" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#dnsArrowViolet)" />
      <text x="172" y="102" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">1. Query MX beta.lab.local</text>

      <!-- Step 2: MX Reply -->
      <line x1="257" y1="142" x2="91" y2="142" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#dnsArrowViolet)" />
      <text x="172" y="134" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">2. 10 mx1, 20 mx2</text>

      <!-- Step 3: A/AAAA Query -->
      <line x1="87" y1="176" x2="253" y2="176" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#dnsArrowCyan)" />
      <text x="172" y="168" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">3. Resolve A/AAAA for mx1 &amp; mx2</text>

      <line x1="257" y1="204" x2="91" y2="204" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#dnsArrowCyan)" />
      <text x="172" y="196" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">4. 198.51.100.21 &amp; .22</text>

      <!-- Step 5: Try Pref 10 and fail -->
      <line x1="87" y1="244" x2="417" y2="244" stroke="var(--accent-rose)" stroke-width="2" marker-end="url(#dnsArrowRose)" />
      <text x="254" y="236" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">5. TCP Port 25 to mx1 (Lowest preference first)</text>

      <line x1="421" y1="268" x2="91" y2="268" stroke="var(--accent-rose)" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#dnsArrowRose)" />
      <text x="254" y="261" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">6. Connection timeout / 421 Service unavailable</text>

      <!-- Step 7: Failover to Pref 20 -->
      <line x1="87" y1="306" x2="555" y2="306" stroke="var(--accent-emerald)" stroke-width="2.2" marker-end="url(#dnsArrowEmerald)" />
      <text x="322" y="298" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">7. Automatic failover: TCP Port 25 to mx2 (Pref 20)</text>

      <line x1="559" y1="334" x2="91" y2="334" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#dnsArrowEmerald)" />
      <text x="322" y="326" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">8. 220 mx2.beta.lab.local ESMTP Ready</text>
    </svg>
  `,

  portsAndTls: `
    <svg class="diagram-svg" viewBox="0 0 640 375" role="img" aria-label="Comparison of Explicit STARTTLS on Port 587 versus Implicit TLS on Port 465">
      ${markerDefs('tls')}
      <rect x="6" y="6" width="628" height="363" fill="var(--svg-bg)" stroke="var(--svg-border)" />

      <!-- Left Half: Port 587 Explicit STARTTLS -->
      <rect x="20" y="20" width="292" height="334" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-opacity="0.6" />
      <text x="36" y="44" class="svg-eyebrow" fill="var(--accent-amber)">PORT 587: EXPLICIT STARTTLS</text>

      <text x="64" y="68" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">Client</text>
      <text x="268" y="68" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">MSA :587</text>
      <line x1="64" y1="74" x2="64" y2="338" stroke="var(--svg-border)" stroke-dasharray="3 3" />
      <line x1="268" y1="74" x2="268" y2="338" stroke="var(--svg-border)" stroke-dasharray="3 3" />

      <!-- Cleartext zone -->
      <rect x="34" y="82" width="264" height="100" fill="var(--tint-rose)" />
      <text x="166" y="96" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">CLEARTEXT PHASE (Stripping risk)</text>
      <line x1="268" y1="112" x2="68" y2="112" stroke="var(--svg-muted)" stroke-width="1.5" marker-end="url(#tlsArrowMuted)" />
      <text x="166" y="108" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">220 msa.lab.local ESMTP</text>
      <line x1="64" y1="134" x2="264" y2="134" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#tlsArrowCyan)" />
      <text x="166" y="129" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">EHLO client.lab.local</text>
      <line x1="268" y1="154" x2="68" y2="154" stroke="var(--svg-muted)" stroke-width="1.5" marker-end="url(#tlsArrowMuted)" />
      <text x="166" y="149" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">250 STARTTLS</text>
      <line x1="64" y1="174" x2="264" y2="174" stroke="var(--accent-amber)" stroke-width="1.8" marker-end="url(#tlsArrowAmber)" />
      <text x="166" y="170" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">STARTTLS</text>

      <!-- TLS Handshake -->
      <rect x="34" y="192" width="264" height="32" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" />
      <text x="166" y="212" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">220 Ready + TLS 1.3 Handshake</text>

      <!-- Encrypted Zone -->
      <rect x="34" y="232" width="264" height="106" fill="var(--tint-emerald)" fill-opacity="0.45" />
      <text x="166" y="248" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">ENCRYPTED SESSION</text>
      <line x1="64" y1="268" x2="264" y2="268" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#tlsArrowEmerald)" />
      <text x="166" y="263" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">Second EHLO (Mandatory Reset)</text>
      <line x1="64" y1="296" x2="264" y2="296" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#tlsArrowEmerald)" />
      <text x="166" y="291" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">AUTH PLAIN + Credentials</text>
      <line x1="64" y1="322" x2="264" y2="322" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#tlsArrowEmerald)" />
      <text x="166" y="317" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">MAIL FROM / RCPT TO / DATA</text>

      <!-- Right Half: Port 465 Implicit TLS -->
      <rect x="328" y="20" width="292" height="334" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-opacity="0.7" />
      <text x="344" y="44" class="svg-eyebrow" fill="var(--accent-emerald)">PORT 465: IMPLICIT TLS (RFC 8314)</text>

      <text x="372" y="68" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">Client</text>
      <text x="576" y="68" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">MSA :465</text>
      <line x1="372" y1="74" x2="372" y2="338" stroke="var(--svg-border)" stroke-dasharray="3 3" />
      <line x1="576" y1="74" x2="576" y2="338" stroke="var(--svg-border)" stroke-dasharray="3 3" />

      <!-- Immediate TLS -->
      <rect x="342" y="86" width="264" height="48" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" stroke-width="1.6" />
      <text x="474" y="107" text-anchor="middle" class="svg-small" fill="var(--accent-emerald)">Immediate TLS 1.3 Handshake</text>
      <text x="474" y="124" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">Zero plaintext SMTP bytes ever sent</text>

      <!-- Encrypted Session -->
      <rect x="342" y="148" width="264" height="190" fill="var(--tint-emerald)" fill-opacity="0.45" />
      <text x="474" y="166" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">ENCRYPTED FROM FIRST BYTE</text>

      <line x1="576" y1="194" x2="376" y2="194" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#tlsArrowEmerald)" />
      <text x="474" y="188" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">220 msa.lab.local ESMTP</text>

      <line x1="372" y1="226" x2="572" y2="226" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#tlsArrowEmerald)" />
      <text x="474" y="220" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">Single EHLO (Already trusted)</text>

      <line x1="372" y1="260" x2="572" y2="260" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#tlsArrowEmerald)" />
      <text x="474" y="254" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">AUTH PLAIN + Credentials</text>

      <line x1="372" y1="294" x2="572" y2="294" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#tlsArrowEmerald)" />
      <text x="474" y="288" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">MAIL FROM / RCPT TO / DATA</text>

      <text x="474" y="324" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">Faster RTT + Immune to STARTTLS strip</text>
    </svg>
  `,

  statusCodeAnatomy: `
    <svg class="diagram-svg" viewBox="0 0 600 320" role="img" aria-label="Structural anatomy of SMTP three digit status codes and RFC 3463 enhanced status codes">
      <rect x="6" y="6" width="588" height="308" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-cyan)">DECODING AN SMTP SERVER REPLY LINE</text>

      <!-- Example reply bar -->
      <rect x="24" y="48" width="552" height="58" fill="var(--svg-surface)" stroke="var(--svg-border)" />
      <rect x="40" y="58" width="38" height="38" fill="var(--tint-rose)" stroke="var(--accent-rose)" stroke-width="1.6" />
      <text x="59" y="83" text-anchor="middle" class="svg-hero-digit" fill="var(--accent-rose)">5</text>

      <rect x="84" y="58" width="38" height="38" fill="var(--tint-amber)" stroke="var(--accent-amber)" stroke-width="1.6" />
      <text x="103" y="83" text-anchor="middle" class="svg-hero-digit" fill="var(--accent-amber)">5</text>

      <rect x="128" y="58" width="38" height="38" fill="var(--tint-cyan)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="147" y="83" text-anchor="middle" class="svg-hero-digit" fill="var(--accent-cyan)">0</text>

      <rect x="184" y="58" width="114" height="38" fill="var(--tint-violet)" stroke="var(--accent-violet)" stroke-width="1.6" />
      <text x="241" y="83" text-anchor="middle" class="svg-title" fill="var(--accent-violet)">5.7.1</text>

      <text x="316" y="82" class="svg-small" fill="var(--svg-text)">DMARC policy rejected message</text>

      <!-- Four columns explaining digits -->
      <rect x="24" y="132" width="128" height="162" fill="var(--svg-surface)" stroke="var(--accent-rose)" />
      <text x="88" y="156" text-anchor="middle" class="svg-badge" fill="var(--accent-rose)">1st Digit: Class</text>
      <text x="36" y="182" class="svg-tiny" fill="var(--accent-emerald)">2xx: Complete</text>
      <text x="36" y="204" class="svg-tiny" fill="var(--accent-cyan)">3xx: Intermediate</text>
      <text x="36" y="226" class="svg-tiny" fill="var(--accent-amber)">4xx: Retry Later</text>
      <text x="36" y="248" class="svg-tiny" fill="var(--accent-rose)">5xx: Fatal Fail</text>
      <text x="36" y="276" class="svg-tiny" fill="var(--svg-muted)">Drives queue state</text>

      <rect x="164" y="132" width="132" height="162" fill="var(--svg-surface)" stroke="var(--accent-amber)" />
      <text x="230" y="156" text-anchor="middle" class="svg-badge" fill="var(--accent-amber)">2nd Digit: Scope</text>
      <text x="176" y="182" class="svg-tiny" fill="var(--svg-text)">x0x: Syntax</text>
      <text x="176" y="204" class="svg-tiny" fill="var(--svg-text)">x1x: Information</text>
      <text x="176" y="226" class="svg-tiny" fill="var(--svg-text)">x2x: Connections</text>
      <text x="176" y="248" class="svg-tiny" fill="var(--svg-text)">x5x: Mail System</text>
      <text x="176" y="276" class="svg-tiny" fill="var(--svg-muted)">Subsystem category</text>

      <rect x="308" y="132" width="124" height="162" fill="var(--svg-surface)" stroke="var(--accent-cyan)" />
      <text x="370" y="156" text-anchor="middle" class="svg-badge" fill="var(--accent-cyan)">3rd Digit: Detail</text>
      <text x="320" y="184" class="svg-tiny" fill="var(--svg-text)">Finest granularity</text>
      <text x="320" y="206" class="svg-tiny" fill="var(--svg-muted)">550: User / policy</text>
      <text x="320" y="228" class="svg-tiny" fill="var(--svg-muted)">552: Size exceeded</text>
      <text x="320" y="250" class="svg-tiny" fill="var(--svg-muted)">554: Txn failed</text>
      <text x="320" y="276" class="svg-tiny" fill="var(--svg-muted)">RFC 5321 codes</text>

      <rect x="444" y="132" width="132" height="162" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="510" y="156" text-anchor="middle" class="svg-badge" fill="var(--accent-violet)">Enhanced Code</text>
      <text x="456" y="184" class="svg-tiny" fill="var(--svg-text)">class.subj.detail</text>
      <text x="456" y="206" class="svg-tiny" fill="var(--svg-muted)">2.0.0: Success</text>
      <text x="456" y="228" class="svg-tiny" fill="var(--svg-muted)">4.2.2: Full inbox</text>
      <text x="456" y="250" class="svg-tiny" fill="var(--svg-muted)">5.1.1: Bad address</text>
      <text x="456" y="272" class="svg-tiny" fill="var(--svg-muted)">5.7.1: Auth reject</text>
    </svg>
  `,

  pushVsPull: `
    <svg class="diagram-svg" viewBox="0 0 920 290" role="img" aria-label="Architectural boundary separating SMTP push transport from IMAP and POP3 pull mailbox access">
      ${markerDefs('pp')}
      <rect x="8" y="8" width="904" height="274" fill="var(--svg-bg)" stroke="var(--svg-border)" />

      <!-- Left Side: Push -->
      <rect x="24" y="26" width="406" height="238" fill="var(--tint-cyan)" stroke="var(--accent-cyan)" stroke-opacity="0.45" />
      <text x="42" y="52" class="svg-eyebrow" fill="var(--accent-cyan)">PUSH FAMILY: SMTP (SEND AND RELAY)</text>

      <rect x="42" y="74" width="110" height="72" fill="var(--svg-surface)" stroke="var(--accent-cyan)" />
      <text x="97" y="102" text-anchor="middle" class="svg-title" fill="var(--svg-text)">Sender MUA</text>
      <text x="97" y="122" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Submits 465/587</text>

      <rect x="176" y="74" width="112" height="72" fill="var(--svg-surface)" stroke="var(--accent-amber)" />
      <text x="232" y="102" text-anchor="middle" class="svg-title" fill="var(--svg-text)">MSA &amp; MTAs</text>
      <text x="232" y="122" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Relays Port 25</text>

      <rect x="312" y="74" width="100" height="72" fill="var(--svg-surface)" stroke="var(--accent-emerald)" />
      <text x="362" y="102" text-anchor="middle" class="svg-title" fill="var(--svg-text)">MDA</text>
      <text x="362" y="122" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Writes Maildir</text>

      <line x1="152" y1="110" x2="173" y2="110" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#ppArrowCyan)" />
      <line x1="288" y1="110" x2="309" y2="110" stroke="var(--accent-amber)" stroke-width="2" marker-end="url(#ppArrowAmber)" />

      <text x="42" y="182" class="svg-small" fill="var(--svg-text)">Moves envelopes forward toward recipient domain</text>
      <text x="42" y="204" class="svg-small" fill="var(--svg-muted)">No concept of folders, read flags, or mailbox search</text>
      <text x="42" y="226" class="svg-small" fill="var(--svg-muted)">Ends the moment MDA persists bytes to storage</text>

      <!-- Center Boundary: Mailbox Store -->
      <rect x="444" y="42" width="108" height="206" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-width="2" />
      <text x="498" y="96" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">Mailbox</text>
      <text x="498" y="116" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">Storage</text>
      <text x="498" y="148" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Maildir or mbox</text>
      <text x="498" y="170" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Decoupling</text>
      <text x="498" y="186" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Boundary</text>

      <line x1="412" y1="110" x2="441" y2="110" stroke="var(--accent-emerald)" stroke-width="2.2" marker-end="url(#ppArrowEmerald)" />

      <!-- Right Side: Pull -->
      <rect x="566" y="26" width="330" height="238" fill="var(--tint-violet)" stroke="var(--accent-violet)" stroke-opacity="0.45" />
      <text x="584" y="52" class="svg-eyebrow" fill="var(--accent-violet)">PULL / SYNC FAMILY: IMAP &amp; POP3</text>

      <rect x="586" y="74" width="130" height="72" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="651" y="102" text-anchor="middle" class="svg-title" fill="var(--svg-text)">IMAP / POP3</text>
      <text x="651" y="122" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Dovecot / Cyrus</text>

      <rect x="746" y="68" width="132" height="36" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="812" y="91" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Laptop Client</text>

      <rect x="746" y="114" width="132" height="36" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="812" y="137" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Mobile Client</text>

      <line x1="552" y1="110" x2="583" y2="110" stroke="var(--accent-violet)" stroke-width="2.2" marker-end="url(#ppArrowViolet)" />
      <line x1="716" y1="96" x2="743" y2="86" stroke="var(--accent-violet)" stroke-width="1.8" marker-end="url(#ppArrowViolet)" />
      <line x1="716" y1="122" x2="743" y2="132" stroke="var(--accent-violet)" stroke-width="1.8" marker-end="url(#ppArrowViolet)" />

      <text x="584" y="182" class="svg-small" fill="var(--svg-text)">Client initiated retrieval and sync</text>
      <text x="584" y="204" class="svg-small" fill="var(--svg-muted)">IMAP: 143 / 993 (Folders, Flags, IDLE)</text>
      <text x="584" y="226" class="svg-small" fill="var(--svg-muted)">POP3: 110 / 995 (Download Inbox)</text>
    </svg>
  `,

  imapVsPop3: `
    <svg class="diagram-svg" viewBox="0 0 600 350" role="img" aria-label="Visual comparison of POP3 single device download model versus IMAP multi device server synchronized model">
      ${markerDefs('ip')}
      <rect x="6" y="6" width="588" height="338" fill="var(--svg-bg)" stroke="var(--svg-border)" />

      <!-- Top: POP3 -->
      <rect x="20" y="22" width="560" height="142" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-opacity="0.6" />
      <text x="36" y="46" class="svg-eyebrow" fill="var(--accent-amber)">POP3 (PORTS 110 / 995): DOWNLOAD AND DELETE MODEL</text>

      <rect x="36" y="64" width="144" height="82" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="108" y="90" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Server INBOX</text>
      <text x="108" y="110" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Single flat drop</text>
      <text x="108" y="128" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">DELE clears copy</text>

      <line x1="180" y1="105" x2="294" y2="105" stroke="var(--accent-amber)" stroke-width="2" marker-end="url(#ipArrowAmber)" />
      <text x="237" y="96" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">RETR + DELE</text>

      <rect x="298" y="64" width="136" height="82" fill="var(--tint-amber)" stroke="var(--accent-amber)" />
      <text x="366" y="90" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Primary PC</text>
      <text x="366" y="110" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">Local archive only</text>
      <text x="366" y="128" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Offline friendly</text>

      <rect x="454" y="64" width="110" height="82" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-dasharray="4 3" />
      <text x="509" y="96" text-anchor="middle" class="svg-small" fill="var(--svg-muted)">Phone</text>
      <text x="509" y="116" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">Out of sync</text>

      <!-- Bottom: IMAP -->
      <rect x="20" y="182" width="560" height="148" fill="var(--svg-surface)" stroke="var(--accent-violet)" stroke-opacity="0.7" />
      <text x="36" y="206" class="svg-eyebrow" fill="var(--accent-violet)">IMAP4rev2 (PORTS 143 / 993): SERVER SYNCHRONIZED STATE</text>

      <rect x="36" y="222" width="180" height="92" fill="var(--tint-violet)" stroke="var(--accent-violet)" />
      <text x="126" y="244" text-anchor="middle" class="svg-small" fill="var(--accent-violet)">Authoritative Server Store</text>
      <text x="126" y="264" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">INBOX / Sent / Archive / Drafts</text>
      <text x="126" y="282" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">Flags: Seen, Flagged, Answered</text>
      <text x="126" y="300" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">Partial MIME body fetch + IDLE</text>

      <line x1="216" y1="248" x2="326" y2="248" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#ipArrowViolet)" marker-start="url(#ipArrowViolet)" />
      <line x1="216" y1="292" x2="326" y2="292" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#ipArrowViolet)" marker-start="url(#ipArrowViolet)" />
      <text x="271" y="274" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">Two way sync</text>

      <rect x="330" y="224" width="112" height="42" fill="var(--svg-bg)" stroke="var(--accent-emerald)" />
      <text x="386" y="249" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Laptop MUA</text>

      <rect x="330" y="274" width="112" height="42" fill="var(--svg-bg)" stroke="var(--accent-emerald)" />
      <text x="386" y="299" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Phone MUA</text>

      <rect x="458" y="224" width="106" height="92" fill="var(--svg-bg)" stroke="var(--accent-emerald)" />
      <text x="511" y="256" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Webmail</text>
      <text x="511" y="276" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">All share</text>
      <text x="511" y="292" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">identical state</text>
    </svg>
  `,

  mailboxWorkflow: `
    <svg class="diagram-svg" viewBox="0 0 920 335" role="img" aria-label="Six step multi device workflow combining SMTP submission, IMAP APPEND, MX relay, Maildir delivery, and IMAP IDLE sync">
      ${markerDefs('wf')}
      <rect x="8" y="8" width="904" height="319" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-cyan)">REAL WORLD MULTI DEVICE WORKFLOW: ALICE TO BOB</text>

      <!-- Swimlane columns -->
      <rect x="24" y="48" width="118" height="34" fill="var(--svg-surface)" stroke="var(--accent-cyan)" />
      <text x="83" y="70" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">Alice Laptop</text>

      <rect x="168" y="48" width="132" height="34" fill="var(--svg-surface)" stroke="var(--accent-cyan)" />
      <text x="234" y="70" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">Alpha MSA + IMAP</text>

      <rect x="330" y="48" width="118" height="34" fill="var(--svg-surface)" stroke="var(--accent-amber)" />
      <text x="389" y="70" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">Alpha MTA</text>

      <rect x="478" y="48" width="126" height="34" fill="var(--svg-surface)" stroke="var(--accent-emerald)" />
      <text x="541" y="70" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">Beta MX + MDA</text>

      <rect x="634" y="48" width="118" height="34" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="693" y="70" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">Beta IMAP</text>

      <rect x="780" y="48" width="116" height="34" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="838" y="70" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">Bob Phone + PC</text>

      <!-- Lifelines -->
      <line x1="83" y1="82" x2="83" y2="308" stroke="var(--svg-border)" stroke-dasharray="4 4" />
      <line x1="234" y1="82" x2="234" y2="308" stroke="var(--svg-border)" stroke-dasharray="4 4" />
      <line x1="389" y1="82" x2="389" y2="308" stroke="var(--svg-border)" stroke-dasharray="4 4" />
      <line x1="541" y1="82" x2="541" y2="308" stroke="var(--svg-border)" stroke-dasharray="4 4" />
      <line x1="693" y1="82" x2="693" y2="308" stroke="var(--svg-border)" stroke-dasharray="4 4" />
      <line x1="838" y1="82" x2="838" y2="308" stroke="var(--svg-border)" stroke-dasharray="4 4" />

      <!-- Step 1 -->
      <line x1="83" y1="112" x2="230" y2="112" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#wfArrowCyan)" />
      <text x="156" y="104" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">1. SMTP 465 Submit</text>

      <!-- Step 2 -->
      <line x1="83" y1="146" x2="230" y2="146" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#wfArrowViolet)" />
      <text x="156" y="138" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">2. IMAP 993 APPEND Sent</text>

      <!-- Step 3 -->
      <line x1="234" y1="166" x2="385" y2="166" stroke="var(--accent-amber)" stroke-width="2" marker-end="url(#wfArrowAmber)" />
      <text x="311" y="158" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">3. Spool + DKIM Sign</text>

      <!-- Step 4 -->
      <line x1="389" y1="202" x2="537" y2="202" stroke="var(--accent-amber)" stroke-width="2.2" marker-end="url(#wfArrowAmber)" />
      <text x="463" y="194" text-anchor="middle" class="svg-tiny" fill="var(--accent-amber)">4. SMTP 25 + STARTTLS</text>

      <!-- Step 5 -->
      <line x1="541" y1="238" x2="689" y2="238" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#wfArrowEmerald)" />
      <text x="615" y="230" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">5. Sieve + Maildir/new/</text>

      <!-- Step 6 -->
      <line x1="693" y1="268" x2="834" y2="268" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#wfArrowViolet)" />
      <text x="764" y="260" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">6. IMAP IDLE Push</text>

      <!-- Step 7 -->
      <line x1="838" y1="296" x2="697" y2="296" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#wfArrowEmerald)" />
      <text x="764" y="289" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">STORE +Flags Seen</text>
    </svg>
  `,

  tlsVsSpoofing: `
    <svg class="diagram-svg" viewBox="0 0 640 360" role="img" aria-label="Diagram demonstrating why valid TLS encryption between servers does not prevent a rogue host from spoofing a sender domain">
      ${markerDefs('spoof')}
      <rect x="6" y="6" width="628" height="348" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-rose)">WHY TRANSPORT TLS ALONE CANNOT PREVENT SPOOFING</text>

      <!-- Rogue Server -->
      <rect x="24" y="64" width="158" height="126" fill="var(--tint-rose)" stroke="var(--accent-rose)" stroke-width="1.8" />
      <text x="103" y="90" text-anchor="middle" class="svg-title" fill="var(--accent-rose)">Unauthorized Host</text>
      <text x="103" y="110" text-anchor="middle" class="svg-small" fill="var(--svg-text)">rogue.lab.test</text>
      <text x="103" y="130" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">IP: 203.0.113.99</text>
      <text x="103" y="152" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">Claims inside DATA:</text>
      <text x="103" y="170" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">From: ceo@alpha.lab.local</text>

      <!-- Encrypted TLS Pipe -->
      <rect x="212" y="88" width="216" height="78" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" stroke-width="2" />
      <text x="320" y="114" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">Valid TLS 1.3 Tunnel</text>
      <text x="320" y="134" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">Strong AES / ChaCha20 cipher</text>
      <text x="320" y="150" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Network eavesdropper blocked</text>

      <line x1="182" y1="127" x2="208" y2="127" stroke="var(--accent-rose)" stroke-width="2" marker-end="url(#spoofArrowRose)" />
      <line x1="428" y1="127" x2="454" y2="127" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#spoofArrowEmerald)" />

      <!-- Target MX -->
      <rect x="458" y="64" width="158" height="126" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="537" y="90" text-anchor="middle" class="svg-title" fill="var(--accent-cyan)">Victim Target MX</text>
      <text x="537" y="110" text-anchor="middle" class="svg-small" fill="var(--svg-text)">mx1.beta.lab.local</text>
      <text x="537" y="134" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">TLS check: PASS</text>
      <text x="537" y="154" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">Without SPF/DKIM/DMARC:</text>
      <text x="537" y="172" text-anchor="middle" class="svg-tiny" fill="var(--accent-rose)">Accepts forged From!</text>

      <!-- Bottom Contrast Cards -->
      <rect x="24" y="216" width="286" height="118" fill="var(--svg-surface)" stroke="var(--accent-emerald)" />
      <text x="40" y="240" class="svg-title" fill="var(--accent-emerald)">What TLS Solves (Pipe Security)</text>
      <text x="40" y="264" class="svg-small" fill="var(--svg-text)">Encrypts credentials and mail on the wire</text>
      <text x="40" y="286" class="svg-small" fill="var(--svg-muted)">Authenticates receiving MX hostname</text>
      <text x="40" y="308" class="svg-small" fill="var(--svg-muted)">Hardened by MTA STS and DANE TLSA</text>

      <rect x="330" y="216" width="286" height="118" fill="var(--svg-surface)" stroke="var(--accent-violet)" />
      <text x="346" y="240" class="svg-title" fill="var(--accent-violet)">What Auth Solves (Sender Identity)</text>
      <text x="346" y="264" class="svg-small" fill="var(--svg-text)">SPF: Is sending IP authorized by domain?</text>
      <text x="346" y="286" class="svg-small" fill="var(--svg-text)">DKIM: Did domain sign this exact message?</text>
      <text x="346" y="308" class="svg-small" fill="var(--svg-text)">DMARC: Does identity align with From:?</text>
    </svg>
  `,

  spfFlow: `
    <svg class="diagram-svg" viewBox="0 0 640 350" role="img" aria-label="SPF verification workflow checking connecting IP against DNS TXT policy of the envelope MAIL FROM domain">
      ${markerDefs('spf')}
      <rect x="6" y="6" width="628" height="338" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-cyan)">SPF VERIFICATION FLOW (RFC 7208)</text>

      <!-- Sender -->
      <rect x="24" y="62" width="164" height="106" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="106" y="88" text-anchor="middle" class="svg-title" fill="var(--accent-cyan)">Connecting MTA</text>
      <text x="106" y="110" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Source IP:</text>
      <text x="106" y="128" text-anchor="middle" class="svg-badge" fill="var(--accent-amber)">198.51.100.10</text>
      <text x="106" y="150" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">MAIL FROM: alpha.lab.local</text>

      <!-- Inbound MX -->
      <rect x="240" y="62" width="170" height="106" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-width="1.6" />
      <text x="325" y="88" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">Inbound MX</text>
      <text x="325" y="110" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Extracts Envelope</text>
      <text x="325" y="128" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Domain: alpha.lab.local</text>
      <text x="325" y="148" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Matches IP vs TXT rules</text>

      <!-- DNS Authority -->
      <rect x="462" y="62" width="154" height="106" fill="var(--svg-surface)" stroke="var(--accent-violet)" stroke-width="1.6" />
      <text x="539" y="88" text-anchor="middle" class="svg-title" fill="var(--accent-violet)">DNS TXT Record</text>
      <text x="539" y="110" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">alpha.lab.local TXT</text>
      <text x="539" y="130" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">v=spf1 ip4:198.51.100.10</text>
      <text x="539" y="148" text-anchor="middle" class="svg-tiny" fill="var(--accent-emerald)">mx ~all</text>

      <!-- Arrows -->
      <line x1="188" y1="114" x2="236" y2="114" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#spfArrowCyan)" />
      <text x="212" y="104" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">SMTP</text>

      <line x1="410" y1="98" x2="458" y2="98" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#spfArrowViolet)" />
      <text x="434" y="89" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">TXT?</text>
      <line x1="458" y1="130" x2="414" y2="130" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#spfArrowViolet)" />
      <text x="434" y="146" text-anchor="middle" class="svg-tiny" fill="var(--accent-violet)">Policy</text>

      <!-- Outcome boxes -->
      <rect x="24" y="204" width="184" height="118" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" />
      <text x="116" y="228" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">IP Matches (+)</text>
      <text x="116" y="252" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Result: SPF Pass</text>
      <text x="116" y="274" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Logged in Authentication</text>
      <text x="116" y="292" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Results header</text>

      <rect x="228" y="204" width="184" height="118" fill="var(--tint-amber)" stroke="var(--accent-amber)" />
      <text x="320" y="228" text-anchor="middle" class="svg-title" fill="var(--accent-amber)">Mismatch (~ / Fail)</text>
      <text x="320" y="252" text-anchor="middle" class="svg-small" fill="var(--svg-text)">SoftFail or Fail</text>
      <text x="320" y="274" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Feeds into DMARC</text>
      <text x="320" y="292" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">and spam scoring</text>

      <rect x="432" y="204" width="184" height="118" fill="var(--tint-rose)" stroke="var(--accent-rose)" />
      <text x="524" y="228" text-anchor="middle" class="svg-title" fill="var(--accent-rose)">&gt;10 DNS Lookups</text>
      <text x="524" y="252" text-anchor="middle" class="svg-small" fill="var(--svg-text)">Result: PermError</text>
      <text x="524" y="274" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">Too many include / mx</text>
      <text x="524" y="292" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">chains break SPF!</text>

      <line x1="325" y1="168" x2="325" y2="200" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#spfArrowEmerald)" />
    </svg>
  `,

  dkimFlow: `
    <svg class="diagram-svg" viewBox="0 0 640 365" role="img" aria-label="DKIM cryptographic signing on the sending MTA and public key verification via DNS on the receiving MTA">
      ${markerDefs('dkim')}
      <rect x="6" y="6" width="628" height="353" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="24" y="34" class="svg-eyebrow" fill="var(--accent-violet)">DKIM CRYPTOGRAPHIC SIGNING AND VERIFICATION (RFC 6376)</text>

      <!-- Sender Signing Box -->
      <rect x="24" y="54" width="224" height="176" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.6" />
      <text x="136" y="78" text-anchor="middle" class="svg-title" fill="var(--accent-cyan)">Outbound MTA (Signer)</text>
      <text x="40" y="102" class="svg-small" fill="var(--svg-text)">1. Canonicalize headers &amp; body</text>
      <text x="40" y="124" class="svg-small" fill="var(--svg-text)">2. Compute SHA256 body hash (bh)</text>
      <text x="40" y="146" class="svg-small" fill="var(--svg-text)">3. Sign From, To, Subject + bh</text>
      <rect x="40" y="160" width="192" height="54" fill="var(--tint-amber)" stroke="var(--accent-amber)" />
      <text x="136" y="182" text-anchor="middle" class="svg-small" fill="var(--accent-amber)">Domain Private Key (Secret)</text>
      <text x="136" y="200" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">RSA 2048 or Ed25519 key</text>

      <!-- Receiver Verifying Box -->
      <rect x="392" y="54" width="224" height="176" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-width="1.6" />
      <text x="504" y="78" text-anchor="middle" class="svg-title" fill="var(--accent-emerald)">Inbound MTA (Verifier)</text>
      <text x="408" y="102" class="svg-small" fill="var(--svg-text)">1. Read d= and s= from header</text>
      <text x="408" y="124" class="svg-small" fill="var(--svg-text)">2. Fetch Public Key from DNS</text>
      <text x="408" y="146" class="svg-small" fill="var(--svg-text)">3. Recompute SHA256 body hash</text>
      <rect x="408" y="160" width="192" height="54" fill="var(--tint-emerald)" stroke="var(--accent-emerald)" />
      <text x="504" y="182" text-anchor="middle" class="svg-small" fill="var(--accent-emerald)">Verify Cryptographic Signature</text>
      <text x="504" y="200" text-anchor="middle" class="svg-tiny" fill="var(--svg-text)">Tamper proof + Survives relay</text>

      <!-- Transport Arrow -->
      <line x1="248" y1="126" x2="388" y2="126" stroke="var(--accent-cyan)" stroke-width="2.2" marker-end="url(#dkimArrowCyan)" />
      <rect x="262" y="92" width="114" height="24" fill="var(--tint-cyan)" />
      <text x="319" y="108" text-anchor="middle" class="svg-tiny" fill="var(--accent-cyan)">DKIM Signature</text>
      <text x="319" y="144" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">SMTP Transport</text>

      <!-- DNS Public Key Box at Bottom -->
      <rect x="108" y="256" width="424" height="86" fill="var(--tint-violet)" stroke="var(--accent-violet)" stroke-width="1.6" />
      <text x="320" y="280" text-anchor="middle" class="svg-title" fill="var(--accent-violet)">DNS Public Key Record (TXT)</text>
      <text x="320" y="302" text-anchor="middle" class="svg-small" fill="var(--svg-text)">lab2026._domainkey.alpha.lab.local</text>
      <text x="320" y="324" text-anchor="middle" class="svg-tiny" fill="var(--svg-muted)">v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8A...</text>

      <line x1="504" y1="230" x2="450" y2="254" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#dkimArrowViolet)" />
      <line x1="430" y1="254" x2="484" y2="230" stroke="var(--accent-violet)" stroke-width="2" marker-end="url(#dkimArrowViolet)" />
    </svg>
  `,

  synthesisOverview: `
    <svg class="diagram-svg" viewBox="0 0 920 280" role="img" aria-label="Unified synthesis map connecting transport foundations, SMTP mechanics, mailbox access, and authentication security">
      <rect x="8" y="8" width="904" height="264" fill="var(--svg-bg)" stroke="var(--svg-border)" />
      <text x="26" y="34" class="svg-eyebrow" fill="var(--accent-cyan)">COMPLETE SMTP ENGINEERING MENTAL MODEL</text>

      <!-- 4 Pillars -->
      <rect x="24" y="52" width="206" height="202" fill="var(--svg-surface)" stroke="var(--accent-cyan)" stroke-width="1.5" />
      <text x="40" y="78" class="svg-badge" fill="var(--accent-cyan)">CHAPTER 1</text>
      <text x="40" y="100" class="svg-title" fill="var(--svg-text)">Foundations</text>
      <text x="40" y="128" class="svg-tiny" fill="var(--svg-muted)">Asynchronous push relay</text>
      <text x="40" y="148" class="svg-tiny" fill="var(--svg-muted)">Durable spool + backoff</text>
      <text x="40" y="168" class="svg-tiny" fill="var(--svg-muted)">ARPANET to RFC 5321</text>
      <text x="40" y="188" class="svg-tiny" fill="var(--svg-muted)">ESMTP + MIME extensions</text>
      <text x="40" y="228" class="svg-tiny" fill="var(--accent-cyan)">Reliability first</text>

      <rect x="246" y="52" width="206" height="202" fill="var(--svg-surface)" stroke="var(--accent-amber)" stroke-width="1.5" />
      <text x="262" y="78" class="svg-badge" fill="var(--accent-amber)">CHAPTER 2</text>
      <text x="262" y="100" class="svg-title" fill="var(--svg-text)">Wire Mechanics</text>
      <text x="262" y="128" class="svg-tiny" fill="var(--svg-muted)">MUA, MSA, MTA, MDA</text>
      <text x="262" y="148" class="svg-tiny" fill="var(--svg-muted)">DNS MX preference routing</text>
      <text x="262" y="168" class="svg-tiny" fill="var(--svg-muted)">Ports 25, 465, 587 + TLS</text>
      <text x="262" y="188" class="svg-tiny" fill="var(--svg-muted)">Envelope vs Headers</text>
      <text x="262" y="228" class="svg-tiny" fill="var(--accent-amber)">2xx / 4xx / 5xx state</text>

      <rect x="468" y="52" width="206" height="202" fill="var(--svg-surface)" stroke="var(--accent-violet)" stroke-width="1.5" />
      <text x="484" y="78" class="svg-badge" fill="var(--accent-violet)">CHAPTER 3</text>
      <text x="484" y="100" class="svg-title" fill="var(--svg-text)">Access &amp; Storage</text>
      <text x="484" y="128" class="svg-tiny" fill="var(--svg-muted)">Push vs Pull boundary</text>
      <text x="484" y="148" class="svg-tiny" fill="var(--svg-muted)">IMAP (993) vs POP3 (995)</text>
      <text x="484" y="168" class="svg-tiny" fill="var(--svg-muted)">Maildir atomic vs mbox</text>
      <text x="484" y="188" class="svg-tiny" fill="var(--svg-muted)">IMAP APPEND + IDLE sync</text>
      <text x="484" y="228" class="svg-tiny" fill="var(--accent-violet)">Multi device continuity</text>

      <rect x="690" y="52" width="206" height="202" fill="var(--svg-surface)" stroke="var(--accent-emerald)" stroke-width="1.5" />
      <text x="706" y="78" class="svg-badge" fill="var(--accent-emerald)">CHAPTER 4</text>
      <text x="706" y="100" class="svg-title" fill="var(--svg-text)">Authentication</text>
      <text x="706" y="128" class="svg-tiny" fill="var(--svg-muted)">TLS protects wire only</text>
      <text x="706" y="148" class="svg-tiny" fill="var(--svg-muted)">SPF IP authorization</text>
      <text x="706" y="168" class="svg-tiny" fill="var(--svg-muted)">DKIM crypto signature</text>
      <text x="706" y="188" class="svg-tiny" fill="var(--svg-muted)">DMARC alignment + rua</text>
      <text x="706" y="228" class="svg-tiny" fill="var(--accent-emerald)">Spoofing defense</text>
    </svg>
  `
};
