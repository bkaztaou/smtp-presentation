/* Structured slide deck content and presenter speaker notes for the SMTP protocol presentation. */

export const CHAPTERS = [
  { id: 'cover', label: 'Page de Garde', short: 'Cover', startSlide: 0 },
  { id: 'intro', label: 'Introduction', short: 'Intro', startSlide: 1 },
  { id: 'foundations', label: '1. Foundations', short: '1. Foundations', startSlide: 2 },
  { id: 'internals', label: '2. Under the Hood', short: '2. Internals', startSlide: 4 },
  { id: 'access', label: '3. IMAP & POP3', short: '3. IMAP & POP3', startSlide: 8 },
  { id: 'security', label: '4. Security', short: '4. Security', startSlide: 9 },
  { id: 'conclusion', label: 'Conclusion', short: 'Conclusion', startSlide: 11 }
];

export const SLIDES = [
  /* PAGE DE GARDE (COVER SLIDE) */
  {
    id: 'cover',
    chapterId: 'cover',
    chapterLabel: 'Page de Garde',
    layout: 'cover',
    title: 'SMTP',
    subtitle: 'Simple Mail Transfer Protocol: Architecture, Transport, Access & Security',
    coverMeta: {
      school: 'ITSN',
      project: 'SMTP',
      author: 'Badr Kaztaoui',
      professor: 'Sara Amghar',
      documentType: 'Technical Project Presentation'
    },
    notes: 'Welcome everyone. Today I am presenting my project on SMTP (Simple Mail Transfer Protocol) for ITSN, supervised by Professor Sara Amghar. Press Right Arrow or Space to begin with the introduction.'
  },

  /* INTRODUCTION */
  {
    id: 'introduction',
    chapterId: 'intro',
    chapterLabel: 'Introduction',
    title: 'Introduction: How Electronic Mail Crosses the Internet',
    subtitle: 'Every day, billions of emails traverse independent networks reliably without a central authority. At the heart of this infrastructure is SMTP (Simple Mail Transfer Protocol), working alongside DNS, IMAP/POP3, and modern cryptographic authentication.',
    layout: 'hero',
    diagram: 'heroEcosystem',
    highlights: [
      { chapterId: 'foundations', badge: 'Chapter 1', title: 'Foundations & History', text: 'Push-based relay design, durable store-and-forward queues, and six decades from ARPANET to ESMTP.' },
      { chapterId: 'internals', badge: 'Chapter 2', title: 'Under the Hood', text: 'MUA/MSA/MTA/MDA roles, DNS MX routing, ports 25/465/587, interactive wire trace, and Envelope vs Headers.' },
      { chapterId: 'access', badge: 'Chapter 3', title: 'IMAP, POP3 & Storage', text: 'Push vs pull boundary, POP3 vs IMAP multi-device sync, and Maildir vs mbox server storage.' },
      { chapterId: 'security', badge: 'Chapter 4', title: 'Securing SMTP', text: 'Why TLS alone cannot stop spoofing, plus SPF, DKIM signatures, and interactive DMARC policy simulation.' }
    ],
    rfcs: ['RFC 5321 (SMTP)', 'RFC 5322 (IMF)', 'RFC 3207 (STARTTLS)', 'RFC 8314 (Port 465)', 'RFC 9051 (IMAP)', 'RFC 7208 (SPF)', 'RFC 6376 (DKIM)', 'RFC 7489 (DMARC)'],
    notes: 'Introduce the core problem: how do two completely independent mail domains exchange messages reliably when servers go offline and attackers attempt spoofing? Walk briefly through the 4 chapters on the roadmap.'
  },

  /* CHAPTER 1: FOUNDATIONS AND HISTORY */
  {
    id: 'what_is_smtp',
    chapterId: 'foundations',
    chapterLabel: 'Chapter 1: Foundations',
    title: 'What Is SMTP? Push Architecture & Store-and-Forward',
    subtitle: 'SMTP (RFC 5321) is an application-layer TCP protocol built to push mail reliably across independent domains, solving the synchronous failures of generic protocols like FTP or HTTP.',
    layout: 'split',
    diagram: 'storeAndForward',
    cards: [
      {
        title: 'Decentralized Push Relay',
        accent: 'cyan',
        points: [
          'Uses human-readable ASCII commands and 3-digit status codes over TCP, extended via EHLO.',
          'Routes dynamically by domain using DNS MX records—no central directory required.',
          'Separates transport routing (RFC 5321 Envelope) from message content (RFC 5322 Headers & Body).'
        ]
      },
      {
        title: 'Durable Store-and-Forward Contract',
        accent: 'emerald',
        points: [
          'Unlike FTP/HTTP where an offline target aborts immediately, every MTA writes the message to disk (fsync) before replying 250 OK.',
          'Transient 4xx errors move mail to a deferred queue with exponential backoff for up to 4–5 days.',
          'Permanent 5xx failures trigger a DSN bounce using null sender MAIL FROM:<> to prevent infinite bounce loops.'
        ]
      }
    ],
    notes: 'Highlight the fsync contract: once a receiving MTA returns 250 OK, it owns delivery or bounce generation. That single durability guarantee explains why email rarely loses messages silently.'
  },

  {
    id: 'smtp_history',
    chapterId: 'foundations',
    chapterLabel: 'Chapter 1: Foundations',
    title: 'Evolution of SMTP: From ARPANET to Modern Extensions',
    subtitle: 'SMTP evolved over six decades without breaking backward compatibility with its original 1982 ASCII command sequence.',
    layout: 'stacked',
    diagram: 'historyTimeline',
    milestones: [
      {
        era: '1965–1979: Local Mail & ARPANET',
        accent: 'cyan',
        detail: 'Started as local files on shared mainframes. In 1971, Ray Tomlinson introduced the user@host format across ARPANET, followed by early FTP-based mail commands.'
      },
      {
        era: '1982–1986: Birth of SMTP & DNS MX',
        accent: 'emerald',
        detail: 'Jon Postel authored RFC 821 (SMTP) and RFC 822 (Message Format) in 1982. RFC 974 (1986) introduced DNS MX records for dynamic domain mail routing.'
      },
      {
        era: '1993–2008: ESMTP, MIME & STARTTLS',
        accent: 'amber',
        detail: 'Extended SMTP (EHLO) enabled AUTH, SIZE, and PIPELINING. MIME unlocked attachments/UTF-8, Port 587 separated submission, STARTTLS added encryption, and RFC 5321 unified the spec.'
      },
      {
        era: '2012–Present: Cryptographic Defense',
        accent: 'violet',
        detail: 'SPF, DKIM, and DMARC curbed domain spoofing; RFC 8314 restored Implicit TLS on Port 465, joined by MTA-STS and DANE for strict transport security.'
      }
    ],
    notes: 'Remark on SMTP longevity: a modern server still speaks the exact MAIL FROM, RCPT TO, and DATA dialogue from 1982 while negotiating TLS 1.3 and modern extensions via EHLO.'
  },

  /* CHAPTER 2: HOW SMTP WORKS UNDER THE HOOD */
  {
    id: 'mail_roles',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: Under the Hood',
    title: 'Mail Architecture (MUA, MSA, MTA, MDA) & DNS MX Routing',
    subtitle: 'Modern mail splits user composition, authenticated submission, domain-to-domain relaying, and final mailbox storage into four specialized agents.',
    layout: 'stacked',
    diagram: 'mailRolesArchitecture',
    milestones: [
      {
        era: 'MUA (Mail User Agent)',
        accent: 'cyan',
        detail: 'Client app (Thunderbird, Apple Mail, webmail). Composes RFC 5322/MIME messages, submits via SMTP, and reads mail via IMAP or POP3.'
      },
      {
        era: 'MSA (Mail Submission Agent)',
        accent: 'cyan',
        detail: 'Authenticated intake on Ports 465/587. Enforces TLS and SASL AUTH, validates sender identity, and hands messages to the MTA.'
      },
      {
        era: 'MTA (Mail Transfer Agent)',
        accent: 'amber',
        detail: 'Core router (Postfix, Exim). Manages disk spools, queries DNS MX records (lowest preference tried first, automatic failover), signs DKIM, and relays over Port 25.'
      },
      {
        era: 'MDA (Mail Delivery Agent)',
        accent: 'emerald',
        detail: 'Final local writer (Dovecot LMTP). Runs user filters, checks storage quotas, and writes atomically into the recipient mailbox.'
      }
    ],
    notes: 'Clarify that one server suite like Postfix often serves as both MSA (ports 465/587) and MTA (port 25), handing final local delivery over LMTP to Dovecot (MDA/IMAP).'
  },

  {
    id: 'ports_and_tls',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: Under the Hood',
    title: 'SMTP Ports (25, 465, 587), TLS & Status Codes',
    subtitle: 'Port selection separates server relay from client submission, while 3-digit reply codes drive automated queue state transitions.',
    layout: 'split',
    diagram: 'portsAndTls',
    table: {
      caption: 'Standard SMTP Port Matrix',
      headers: ['Port', 'Role', 'TLS Mode', 'Key Operational Rules'],
      rows: [
        ['25', 'MTA-to-MTA Relay', 'Opportunistic STARTTLS', 'Server-to-server delivery; no user SASL login; blocked on residential ISPs.'],
        ['587', 'MSA Submission', 'Explicit STARTTLS', 'Starts cleartext then upgrades before AUTH; requires mandatory TLS to resist stripping.'],
        ['465', 'MSA Submission (RFC 8314)', 'Implicit TLS (SMTPS)', 'Modern IETF recommendation: immediate TLS handshake with zero plaintext bytes.']
      ]
    },
    callout: {
      tone: 'amber',
      title: 'SMTP 3-Digit Status Code Classes (RFC 5321)',
      text: '2xx (e.g. 220 Ready, 250 OK): Success — advance state or remove from spool. 3xx (354): Ready for DATA payload. 4xx (421, 450/451): Transient error — defer and retry with backoff. 5xx (535 Auth fail, 550 Policy/User reject): Permanent failure — stop and bounce.'
    },
    notes: 'Contrast Port 587 (explicit STARTTLS, vulnerable to active stripping if TLS is not enforced) with Port 465 (implicit TLS, zero plaintext bytes). Briefly review 2xx/4xx/5xx status classes.'
  },

  {
    id: 'wire_walkthrough',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: Under the Hood',
    title: 'Interactive Wire Protocol: EHLO, STARTTLS, MAIL FROM, RCPT TO, DATA',
    subtitle: 'Step through a complete authenticated SMTP transaction on port 587 to inspect TLS upgrades, post-TLS EHLO resets, and DATA dot-stuffing.',
    layout: 'lab',
    lab: 'smtpWire',
    callout: {
      tone: 'cyan',
      title: 'Two Essential Wire Rules',
      text: 'RFC 3207 mandates a second EHLO after STARTTLS so cleartext capabilities are discarded. During DATA, any line starting with a period is dot-stuffed (doubled) so only a lone "." line terminates the message.'
    },
    notes: 'Use Next Step or Auto Play to walk live through the 13 phases. Pause at STARTTLS and the second EHLO to show how AUTH only appears after encryption is active.'
  },

  {
    id: 'envelope_vs_headers',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: Under the Hood',
    title: 'Critical Distinction: SMTP Envelope vs Message Headers',
    subtitle: 'SMTP separates the routing envelope (RFC 5321) from the letter headers inside DATA (RFC 5322)—explaining BCC, mailing lists, and classical email spoofing.',
    layout: 'lab',
    lab: 'envelopeHeader',
    callout: {
      tone: 'rose',
      title: 'Root Cause of Email Spoofing',
      text: 'Standard SMTP allows MAIL FROM and Header From to differ completely. Servers check SPF on MAIL FROM, but users only see Header From—making DMARC alignment essential.'
    },
    notes: 'Toggle through all three tabs: Normal Mail, BCC & Mailing List (legitimate mismatch), and Unauthenticated Spoof to motivate the Security chapter.'
  },

  /* CHAPTER 3: IMAP, POP3 & STORAGE */
  {
    id: 'imap_vs_pop3',
    chapterId: 'access',
    chapterLabel: 'Chapter 3: IMAP, POP3 & Storage',
    title: 'Push vs Pull: IMAP, POP3 & Server Storage',
    subtitle: 'SMTP pushes mail into a server mailbox, then stops. Users need pull protocols (IMAP or POP3) to read, organize, and sync messages across devices.',
    layout: 'split',
    diagram: 'pushVsPull',
    table: {
      caption: 'POP3 vs IMAP4rev2 Comparison',
      headers: ['Dimension', 'POP3 (RFC 1939)', 'IMAP4rev2 (RFC 9051)'],
      rows: [
        ['Ports (TLS)', '110 (STLS) / 995 (Implicit TLS)', '143 (STARTTLS) / 993 (Implicit TLS)'],
        ['Sync Model', 'Download-and-delete drop box (1 device)', 'Authoritative server store synced across all devices'],
        ['Folders & Flags', 'INBOX only; no synced read flags', 'Nested folders + synced Seen, Flagged, Answered states'],
        ['Efficiency', 'Downloads full raw message + attachments', 'Partial MIME fetch + real-time IDLE push alerts']
      ]
    },
    callout: {
      tone: 'emerald',
      title: 'Server Storage: Maildir vs mbox',
      text: 'Modern servers prefer Maildir (one file per message across tmp/, new/, cur/) for lock-free concurrent MDA delivery and IMAP reads, avoiding legacy single-file mbox locking and full-file rewrites.'
    },
    notes: 'Emphasize that a mail client always uses two protocols: SMTP to push outgoing mail, and IMAP (993) or POP3 (995) to pull incoming mail. Also note that SMTP never populates the Sent folder—IMAP APPEND does.'
  },

  /* CHAPTER 4: SECURING SMTP */
  {
    id: 'spf_dkim_tls',
    chapterId: 'security',
    chapterLabel: 'Chapter 4: Security',
    title: 'Securing SMTP: Why TLS Is Not Enough, SPF & DKIM',
    subtitle: 'TLS encrypts the pipe between servers against eavesdroppers, but does not verify whether a sender is authorized to use a From domain.',
    layout: 'split',
    diagram: 'tlsVsSpoofing',
    cards: [
      {
        title: 'SPF — Sender Policy Framework (RFC 7208)',
        accent: 'cyan',
        points: [
          'DNS TXT allowlist of IP addresses/relays permitted to send for the Envelope MAIL FROM domain.',
          'Example: "v=spf1 ip4:198.51.100.10 mx ~all" (strict 10-DNS-lookup limit).',
          'Limits: Validates Envelope only (not Header From) and breaks on naive forwarding.'
        ]
      },
      {
        title: 'DKIM — Cryptographic Signing (RFC 6376)',
        accent: 'violet',
        points: [
          'Outbound MTA signs key headers (From, To, Subject) and SHA-256 body hash with a domain private key.',
          'Receiver fetches the public key from DNS (selector._domainkey.domain) to verify integrity.',
          'Survives forwarding, but alone does not force the signing domain (d=) to match Header From.'
        ]
      }
    ],
    notes: 'Use the armored truck analogy: TLS protects the truck on the highway, while SPF (IP allowlist) and DKIM (cryptographic wax seal) verify sender authenticity.'
  },

  {
    id: 'dmarc_deep_dive',
    chapterId: 'security',
    chapterLabel: 'Chapter 4: Security',
    title: 'DMARC: Identifier Alignment, Policies & Live Simulator',
    subtitle: 'DMARC (RFC 7489) closes the spoofing gap by requiring SPF or DKIM to pass AND align with the visible Header From domain, while enforcing receiver policies.',
    layout: 'lab',
    lab: 'dmarcEvaluator',
    cards: [
      {
        title: 'DMARC Policy Enforcement (_dmarc.domain)',
        accent: 'cyan',
        points: [
          'Alignment: Either SPF (MAIL FROM) or DKIM (d=) must pass and match Header From (Relaxed r or Strict s).',
          'Policies: p=none (monitor via XML rua reports) → p=quarantine (Spam) → p=reject (refuse with 550 5.7.1).'
        ]
      }
    ],
    notes: 'Demonstrate a spoof attempt in the simulator: set MAIL FROM to rogue.lab.test with SPF Pass and DKIM None—DMARC still fails and rejects because the domain does not align with Header From!'
  },

  /* CONCLUSION */
  {
    id: 'conclusion',
    chapterId: 'conclusion',
    chapterLabel: 'Conclusion',
    title: 'Conclusion: Engineering Reliable & Trusted Email',
    subtitle: 'SMTP remains one of the Internet’s most resilient protocols because it separates simple, durable transport from modular access and cryptographic security layers.',
    layout: 'conclusion',
    diagram: 'synthesisOverview',
    takeaways: [
      {
        badge: '01 · Reliability',
        title: 'Durable Asynchronous Design',
        text: 'Store-and-forward disk spools, exponential backoff, and DNS MX failover keep global email running even across network outages.'
      },
      {
        badge: '02 · Modularity',
        title: 'Clear Protocol Boundaries',
        text: 'Separating SMTP push (25/465/587) from IMAP/POP3 pull (993/995) and Maildir storage enables seamless multi-device workflows.'
      },
      {
        badge: '03 · Trust & Security',
        title: 'Defense in Depth',
        text: 'Combining Implicit TLS / STARTTLS for wire confidentiality with SPF, DKIM, and aligned DMARC policies protects both transit and sender identity.'
      }
    ],
    closing: {
      headline: 'Thank You for Your Attention',
      subline: 'Questions & Discussion',
      meta: 'Badr Kaztaoui · Project: SMTP · ITSN · Supervised by Prof. Sara Amghar'
    },
    notes: 'Summarize the three core takeaways—reliability, modularity, and defense in depth—thank Professor Sara Amghar and the audience, and open the floor for questions.'
  }
];
