/* Complete structured slide deck content and presenter speaker notes for the SMTP protocol presentation. */

export const CHAPTERS = [
  { id: 'overview', label: 'Overview', short: 'Intro', startSlide: 0 },
  { id: 'foundations', label: '1. Foundations & History', short: '1. Foundations', startSlide: 1 },
  { id: 'internals', label: '2. SMTP Under the Hood', short: '2. Internals', startSlide: 5 },
  { id: 'access', label: '3. IMAP, POP3 & Storage', short: '3. IMAP & POP3', startSlide: 12 },
  { id: 'security', label: '4. SPF, DKIM & DMARC', short: '4. Security', startSlide: 16 }
];

export const SLIDES = [
  {
    id: 'title',
    chapterId: 'overview',
    chapterLabel: 'Interactive Technical Presentation',
    title: 'The SMTP Protocol: Engineering Reliable Internet Mail',
    subtitle: 'From ARPANET store and forward relays to modern cryptographic sender authentication, mailbox storage engines, and local lab diagnostics.',
    layout: 'hero',
    diagram: 'heroEcosystem',
    highlights: [
      { badge: 'Chapter 1', title: 'Foundations & History', text: 'Why generic transfer protocols failed email, durable store and forward queues, and six decades from Unix mail to ESMTP.' },
      { badge: 'Chapter 2', title: 'Under the Hood', text: 'MUA, MSA, MTA, MDA, spool lifecycles, DNS MX routing, ports 25, 465, 587, STARTTLS, wire commands, status codes, and Envelope vs Headers.' },
      { badge: 'Chapter 3', title: 'IMAP, POP3 & Storage', text: 'Push vs pull architecture, Maildir vs mbox concurrency, protocol ports, and complete multi device mailbox workflows.' },
      { badge: 'Chapter 4', title: 'Securing SMTP', text: 'Why TLS alone cannot stop spoofing, plus SPF DNS TXT policies, DKIM cryptographic signatures, DMARC alignment, and XML reports.' }
    ],
    rfcs: ['RFC 821 / 5321', 'RFC 5322', 'RFC 3207', 'RFC 8314', 'RFC 9051', 'RFC 7208', 'RFC 6376', 'RFC 7489'],
    notes: 'Welcome to this deep technical walkthrough of the Simple Mail Transfer Protocol. Use Arrow keys or Space to navigate, press N anytime to toggle these speaker notes, press O for the slide outline, and press F for fullscreen. Every command and demonstration in this deck is strictly framed for isolated local labs and authorized testing environments.'
  },

  /* CHAPTER 1: FOUNDATIONS AND HISTORY */
  {
    id: 'what_is_smtp',
    chapterId: 'foundations',
    chapterLabel: 'Chapter 1: Foundations & History',
    title: 'What Is SMTP? Core Identity and Design Philosophy',
    subtitle: 'Simple Mail Transfer Protocol (RFC 5321) is the Internet standard application layer protocol dedicated to pushing electronic mail messages reliably across independent administrative domains.',
    layout: 'split',
    diagram: 'tcpStack',
    cards: [
      {
        title: 'Push Oriented Relay Architecture',
        accent: 'cyan',
        points: [
          'The sender initiates a TCP connection and pushes the message toward the recipient domain.',
          'Operates across decentralized networks with zero central directory or single global authority.',
          'Each relay server evaluates routing independently using DNS Mail Exchanger records.'
        ]
      },
      {
        title: 'Stateful Text Command Dialogue',
        accent: 'emerald',
        points: [
          'Runs over reliable TCP byte streams using human readable ASCII verbs and 3 digit numeric reply codes.',
          'Extensions negotiated through EHLO unlock TLS encryption, UTF8 addresses (SMTPUTF8), and pipelining.',
          'Separates transport routing metadata (RFC 5321 Envelope) cleanly from message content (RFC 5322 IMF).'
        ]
      },
      {
        title: 'Asynchronous Fault Tolerance',
        accent: 'amber',
        points: [
          'Designed for an unreliable Internet where target servers reboot, lose links, or fill disks.',
          'Decouples submission from final delivery through persistent disk queues and automated retries.'
        ]
      }
    ],
    notes: 'Emphasize the clean separation between RFC 5321 (SMTP transport protocol) and RFC 5322 (Internet Message Format headers and body). SMTP itself does not care whether the body contains plain text, HTML, or Base64 MIME attachments; its primary job is moving an envelope safely from sender to destination domain over TCP.'
  },

  {
    id: 'why_not_generic',
    chapterId: 'foundations',
    chapterLabel: 'Chapter 1: Foundations & History',
    title: 'Why Generic Transfer Protocols Were Not Enough',
    subtitle: 'Early ARPANET engineers initially piggybacked email onto FTP (RFC 114 and RFC 354), but generic file transfer exposed four structural failures at scale.',
    layout: 'split',
    diagram: 'genericVsSmtp',
    table: {
      caption: 'Protocol Capability Comparison',
      headers: ['Requirement', 'Generic Transfer (FTP / HTTP)', 'Dedicated Mail Relay (SMTP)'],
      rows: [
        ['Host Availability', 'Synchronous: both endpoints must be online simultaneously', 'Asynchronous: durable queues bridge hours or days of downtime'],
        ['Addressing & Routing', 'Requires exact host path and user credentials on remote host', 'Routes by domain via DNS MX with automatic primary/backup failover'],
        ['Multi Recipient Fanout', 'Must upload N separate copies to N target paths manually', 'Sends one DATA payload after listing multiple RCPT TO envelopes'],
        ['Failure Handling', 'Immediate socket abort; user manually retries later', 'Distinguishes transient 4xx retries from permanent 5xx DSN bounces'],
        ['Loop & Trace Control', 'No standardized hop audit headers or loop limits', 'Prepends Received trace headers at every hop and enforces MaxHops']
      ]
    },
    notes: 'Walk through the top half of the diagram first: with FTP or raw HTTP push, if the recipient server is undergoing maintenance or behind a flaky dialup or WAN link, the transfer fails immediately. Mail also requires domain level discovery, mailing list expansion, alias resolution, and structured bounce notifications, none of which belong inside a generic file transfer protocol.'
  },

  {
    id: 'store_and_forward',
    chapterId: 'foundations',
    chapterLabel: 'Chapter 1: Foundations & History',
    title: 'Store and Forward Mechanics',
    subtitle: 'Reliability in SMTP rests on a strict durability contract: every relay hop persists the complete envelope and payload to non volatile disk before acknowledging acceptance.',
    layout: 'split',
    diagram: 'storeAndForward',
    cards: [
      {
        title: '1. The Atomic 250 OK Responsibility Transfer',
        accent: 'emerald',
        points: [
          'A receiving MTA MUST write the message and envelope to disk and call fsync() before returning 250 OK after DATA.',
          'Once 250 OK arrives, the sending MTA deletes its local copy; the receiver now owns delivery or bounce generation.',
          'If power fails before 250 OK, the sender keeps its spool file and retries safely (at least once delivery).'
        ]
      },
      {
        title: '2. Deferred Queuing and Exponential Backoff',
        accent: 'amber',
        points: [
          'Transient errors (4xx replies, TCP timeouts, DNS ServFail) move the message to the deferred queue.',
          'Retry intervals grow progressively (for example 5 min, 15 min, 30 min, 1 hour) up to a queue lifetime of 4 to 5 days.',
          'Permanent 5xx errors or expired TTL trigger a Delivery Status Notification (DSN) sent with null envelope sender MAIL FROM:<> to prevent infinite bounce storms.'
        ]
      },
      {
        title: '3. Trace Headers and Loop Prevention',
        accent: 'cyan',
        points: [
          'Every hop prepends a Received header containing timestamp, peer IP, TLS cipher, and queue ID.',
          'MTAs count Received headers and reject messages exceeding MaxHops (commonly 25 to 50) to halt misconfigured forwarding loops.'
        ]
      }
    ],
    notes: 'Highlight the fsync contract! That single rule explains why SMTP rarely loses mail silently even during datacenter outages. Also point out the elegance of MAIL FROM:<> (the null reverse path): if a bounce message itself bounces, servers MUST NOT generate a second bounce to an empty reverse path, completely eliminating infinite bounce loops.'
  },

  {
    id: 'smtp_history',
    chapterId: 'foundations',
    chapterLabel: 'Chapter 1: Foundations & History',
    title: 'Full History: From Unix Mail and ARPANET to Modern Extensions',
    subtitle: 'SMTP evolved incrementally over sixty years without ever breaking backward compatibility with its core ASCII command architecture.',
    layout: 'stacked',
    diagram: 'historyTimeline',
    milestones: [
      {
        era: '1965 to 1971: Shared Host Mail',
        accent: 'cyan',
        detail: 'MIT CTSS MAIL (1965) and early Unix mail appended plain text messages directly into local files such as /var/mail/user on one shared mainframe.'
      },
      {
        era: '1971 to 1979: ARPANET & FTP Mail',
        accent: 'violet',
        detail: 'Ray Tomlinson paired SNDMSG with CPYNET in 1971 and picked the @ symbol to separate mailbox from host. FTP added MAIL/MLFL commands (RFC 524), while RFC 561 and RFC 733 standardized headers.'
      },
      {
        era: '1980 to 1986: Birth of SMTP & DNS MX',
        accent: 'emerald',
        detail: 'Jon Postel authored MTP (RFC 788), then RFC 821 (SMTP) and RFC 822 (Message Format) in August 1982. UUCP dialup batch networks bridged non ARPANET hosts using bang paths until RFC 974 (1986) introduced DNS MX records.'
      },
      {
        era: '1993 to 1998: ESMTP, MIME & Submission',
        accent: 'amber',
        detail: 'RFC 1425 and RFC 1869 created Extended SMTP (EHLO), enabling SIZE, 8BITMIME, PIPELINING, and AUTH. MIME (RFC 2045) unlocked attachments and UTF8. RFC 2476 separated Port 587 submission.'
      },
      {
        era: '1999 to 2008: STARTTLS & RFC 5321',
        accent: 'cyan',
        detail: 'STARTTLS (RFC 2487 / RFC 3207) added opportunistic and mandatory TLS encryption. RFC 2821 (2001) and RFC 5321 / RFC 5322 (2008) unified decades of operational clarifications.'
      },
      {
        era: '2012 to Modern Era: Security & UTF8',
        accent: 'emerald',
        detail: 'SMTPUTF8 (RFC 6531) internationalized addresses. SPF (RFC 7208), DKIM (RFC 6376), and DMARC (RFC 7489) curbed spoofing. RFC 8314 restored Implicit TLS on Port 465, joined by MTA STS (RFC 8461), DANE (RFC 7672), and ARC (RFC 8617).'
      }
    ],
    notes: 'Point out how remarkable SMTP longevity is: a modern RFC 5321 server still speaks the exact same MAIL FROM, RCPT TO, and DATA sequence Jon Postel wrote in 1982, yet layers TLS 1.3, cryptographic DKIM signatures, DNSSEC DANE, and UTF8 support smoothly via EHLO capability negotiation.'
  },

  /* CHAPTER 2: HOW SMTP WORKS UNDER THE HOOD */
  {
    id: 'mail_roles',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: SMTP Under the Hood',
    title: 'Mail Architecture Roles: MUA, MSA, MTA, and MDA',
    subtitle: 'Modern email separates user authoring, authenticated submission, domain to domain relaying, and local mailbox storage into four distinct architectural agents.',
    layout: 'stacked',
    diagram: 'mailRolesArchitecture',
    milestones: [
      {
        era: 'MUA (Mail User Agent)',
        accent: 'cyan',
        detail: 'Client software (Thunderbird, Apple Mail, mutt, webmail). Composes RFC 5322 / MIME payloads, submits outbound mail to an MSA, and retrieves inbound mail via IMAP or POP3.'
      },
      {
        era: 'MSA (Mail Submission Agent)',
        accent: 'cyan',
        detail: 'Dedicated intake gate on Ports 465 or 587 (RFC 6409). Requires TLS and SASL AUTH, verifies the user is allowed to send as the claimed address, adds missing Date or Message ID headers, and hands off to the MTA.'
      },
      {
        era: 'MTA (Mail Transfer Agent)',
        accent: 'amber',
        detail: 'Core routing engine (Postfix, Exim, OpenSMTPD, Sendmail). Manages disk spools, signs outbound DKIM, resolves DNS MX records, relays over Port 25, and evaluates inbound SPF/DKIM/DMARC policies.'
      },
      {
        era: 'MDA (Mail Delivery Agent)',
        accent: 'emerald',
        detail: 'Final local writer (Dovecot LMTP, procmail, maildrop). Executes user Sieve filters, checks mailbox storage quotas, and writes the message atomically into the recipient Maildir or mbox.'
      }
    ],
    notes: 'Clarify that one software suite such as Postfix often acts as both MSA (on ports 465 and 587 with strict AUTH rules) and MTA (on port 25 for server to server relay), while handing off final delivery over LMTP (Local Mail Transfer Protocol, RFC 2033) to Dovecot acting as MDA and IMAP server.'
  },

  {
    id: 'spool_and_queue',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: SMTP Under the Hood',
    title: 'Inside the MTA: Spool Architecture and Queue Lifecycle',
    subtitle: 'An MTA operates as a crash resilient transactional queue manager so network congestion or downstream failures never block incoming connections.',
    layout: 'split',
    diagram: 'spoolQueueLifecycle',
    cards: [
      {
        title: 'Queue Directories & State Transitions',
        accent: 'amber',
        points: [
          'incoming/: Newly accepted messages persisted via fsync with a unique Queue ID.',
          'active/: Bounded working set currently scheduled to delivery workers (prevents RAM exhaustion during traffic spikes).',
          'deferred/: Messages awaiting exponential backoff retries after 4xx replies or unreachable MX hosts.',
          'hold/ & bounce/: Administrative quarantine for inspection, plus structured DSN generation on 5xx or expired lifetime.'
        ]
      },
      {
        title: 'Local Lab Queue Inspection Commands',
        accent: 'cyan',
        code: {
          label: 'Authorized Local Lab MTA Inspection (Postfix)',
          content: '# Inspect active and deferred local lab queues\nmailq\n\n# Inspect envelope and headers of a queued test message\npostcat /var/spool/postfix/deferred/9/9F4C21A0E\n\n# Note: Run strictly on your own local lab MTA instance'
        }
      }
    ],
    notes: 'Explain why bounded concurrency in the active queue matters: if a local lab or enterprise server suddenly receives 50,000 messages, loading all of them into RAM would crash the daemon. Keeping excess items on disk in incoming/ and deferred/ ensures stable memory usage under heavy load.'
  },

  {
    id: 'dns_mx_lookups',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: SMTP Under the Hood',
    title: 'DNS MX Lookups and Mail Routing Resolution',
    subtitle: 'Before opening TCP Port 25, the outbound MTA resolves the recipient domain from RCPT TO using the RFC 5321 Section 5 DNS algorithm.',
    layout: 'split',
    diagram: 'dnsMxLookup',
    cards: [
      {
        title: 'RFC 5321 Resolution Algorithm',
        accent: 'violet',
        points: [
          '1. Extract destination domain from envelope RCPT TO:<bob@beta.lab.local>.',
          '2. Query DNS for MX resource records; sort ascending by numeric preference (lowest number tried first, e.g. 10 before 20).',
          '3. Randomize equal preference records to distribute load evenly across active clusters.',
          '4. Resolve each MX hostname to A (IPv4) and AAAA (IPv6) addresses; MX targets MUST be canonical hostnames, never CNAMEs or raw IP literals.',
          '5. Implicit Fallback & Null MX: If no MX record exists, try the domain A/AAAA record directly. A Null MX record (0 .) per RFC 7505 explicitly declares the domain accepts zero email.'
        ]
      },
      {
        title: 'Local Lab DNS Verification',
        accent: 'cyan',
        code: {
          label: 'Querying Local Lab Authoritative DNS',
          content: '# Query MX records for local lab target domain\ndig MX beta.lab.local +short\n# Output:\n# 10 mx1.beta.lab.local.\n# 20 mx2.beta.lab.local.\n\n# Resolve A record for primary exchanger\ndig A mx1.beta.lab.local +short'
        }
      }
    ],
    notes: 'A frequent misconfiguration in labs is pointing an MX record at a CNAME or putting a raw IP address in the MX RDATA field. RFC 5321 forbids both. Also highlight Null MX (RFC 7505, written as preference 0 and target dot): publishing a Null MX on non mail domains prevents remote MTAs from wasting retries against web servers.'
  },

  {
    id: 'ports_and_tls',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: SMTP Under the Hood',
    title: 'SMTP Ports (25, 465, 587) and STARTTLS vs Implicit TLS',
    subtitle: 'Choosing the right port separates server to server relaying from authenticated client submission and closes protocol downgrade vulnerabilities.',
    layout: 'split',
    diagram: 'portsAndTls',
    table: {
      caption: 'Standard SMTP Port Matrix',
      headers: ['Port', 'Role', 'TLS Mode', 'Key Operational Rules'],
      rows: [
        ['25', 'MTA to MTA Relay', 'Opportunistic STARTTLS', 'Public server to server delivery; no user SASL login; blocked outbound on residential ISPs to stop botnet spam.'],
        ['587', 'MSA Submission (RFC 6409)', 'Explicit STARTTLS', 'Starts in cleartext then upgrades to TLS before AUTH. Must enforce mandatory TLS on client to resist STARTTLS stripping.'],
        ['465', 'MSA Submission (RFC 8314)', 'Implicit TLS (SMTPS)', 'Modern IETF recommendation for MUAs. Performs TLS handshake immediately after TCP SYN/ACK with zero plaintext SMTP bytes.']
      ]
    },
    callout: {
      tone: 'emerald',
      title: 'Why RFC 8314 Restored Port 465',
      text: 'Historically Port 465 was deprecated in favor of Port 587 STARTTLS, but active network attackers could strip the STARTTLS advertisement from cleartext EHLO replies. RFC 8314 (2018) formally standardized Implicit TLS on Port 465 as the preferred submission mode for MUAs.'
    },
    notes: 'Be sure to emphasize why Port 25 still uses opportunistic STARTTLS: across the open Internet, legacy servers might lack valid certificates or TLS support. Modern standards like MTA STS (RFC 8461) and DNSSEC DANE TLSA (RFC 7672) allow receiving domains to instruct outbound MTAs to require strict verified TLS on Port 25 too.'
  },

  {
    id: 'wire_walkthrough',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: SMTP Under the Hood',
    title: 'Interactive Wire Protocol: EHLO, STARTTLS, MAIL FROM, RCPT TO, DATA',
    subtitle: 'Step through a complete authenticated local lab SMTP transaction on 127.0.0.1 port 587 to inspect state transitions, post TLS capability resets, and dot stuffing.',
    layout: 'lab',
    lab: 'smtpWire',
    callout: {
      tone: 'cyan',
      title: 'Two Subtle Wire Rules Every Engineer Must Know',
      text: 'First, RFC 3207 mandates a fresh EHLO after STARTTLS so capabilities negotiated in cleartext are discarded. Second, during DATA transparency (dot stuffing), any body line starting with a period has an extra period prepended by the sender and stripped by the receiver so only a lone period on its own line terminates the message.'
    },
    notes: 'Use the interactive Next Step or Auto Play buttons to walk live through all 13 phases. Pause at Step 4 (STARTTLS) and Step 6 (Second EHLO) to point out how AUTH PLAIN is intentionally absent from the initial cleartext capability list and only appears inside the TLS 1.3 session.'
  },

  {
    id: 'status_codes',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: SMTP Under the Hood',
    title: 'SMTP Status Codes and Enhanced Status Codes',
    subtitle: 'Every server response starts with a machine readable 3 digit code (RFC 5321) paired with an RFC 3463 enhanced status code that drives queue retries and diagnostics.',
    layout: 'split',
    diagram: 'statusCodeAnatomy',
    table: {
      caption: 'Essential SMTP Reply Codes in Production and Local Labs',
      headers: ['Code', 'Enhanced', 'Class & Meaning', 'MTA Action'],
      rows: [
        ['220', '2.0.0', 'Service ready (Greeting or TLS start)', 'Proceed with EHLO or TLS handshake'],
        ['235', '2.7.0', 'SASL authentication succeeded', 'Proceed to MAIL FROM'],
        ['250', '2.0.0', 'Requested mail action completed', 'Advance state or remove spooled copy'],
        ['354', 'None', 'Start mail input; end with CRLF.CRLF', 'Stream RFC 5322 headers and body'],
        ['421', '4.4.2', 'Service temporarily closing / rate limit', 'Close socket and requeue for backoff'],
        ['450 / 451', '4.2.2', 'Mailbox busy, greylisted, or local error', 'Keep in deferred queue; retry later'],
        ['535', '5.7.8', 'Authentication credentials invalid', 'Abort submission; alert user'],
        ['550', '5.1.1 / 5.7.1', 'User unknown or SPF/DMARC policy reject', 'Stop immediately; generate DSN bounce'],
        ['552', '5.3.4', 'Message exceeds fixed maximum size', 'Permanent failure; do not retry']
      ]
    },
    callout: {
      tone: 'amber',
      title: 'Multi Line Reply Framing',
      text: 'When a server returns multiple lines (such as EHLO extensions), intermediate lines place a continuation marker directly after the 3 digit code, while the final terminating line uses a space character after the 3 digits so the client knows the reply is complete.'
    },
    notes: 'Stress the critical operational difference between 4xx and 5xx: returning a 550 during a temporary database outage causes remote MTAs to bounce legitimate mail permanently! Well engineered MTAs strictly emit 451 Temporary Local Error whenever backend lookups or storage are transiently unavailable.'
  },

  {
    id: 'envelope_vs_headers',
    chapterId: 'internals',
    chapterLabel: 'Chapter 2: SMTP Under the Hood',
    title: 'Critical Distinction: SMTP Envelope vs Message Headers',
    subtitle: 'SMTP separates the routing envelope (RFC 5321) from the letter headers inside DATA (RFC 5322). Understanding this gap explains BCC, mailing lists, and email spoofing.',
    layout: 'lab',
    lab: 'envelopeHeader',
    callout: {
      tone: 'rose',
      title: 'Root Cause of Classical Email Spoofing',
      text: 'Standard SMTP allows MAIL FROM and Header From to differ completely. Receiving MTAs route bounces using MAIL FROM (recorded as Return Path upon delivery), but user mail clients display Header From. Without DMARC alignment, an unauthorized sender can pass SPF on its own envelope domain while displaying a forged executive address in Header From.'
    },
    notes: 'Click through all three scenarios in the interactive inspector! Start with Normal Lab Mail, switch to BCC & Mailing List to show why mismatched envelopes and headers are legitimately required by VERP bounce tracking and blind carbon copies, then finish on Unauthenticated Spoof to motivate Chapter 4.'
  },

  /* CHAPTER 3: SMTP ALONGSIDE IMAP AND POP3 */
  {
    id: 'push_vs_pull',
    chapterId: 'access',
    chapterLabel: 'Chapter 3: IMAP, POP3 & Storage',
    title: 'Push vs Pull: Why Email Needs Two Protocol Families',
    subtitle: 'SMTP moves mail across the network into a recipient mailbox, but it provides zero commands to list folders, search messages, sync read flags, or pull mail onto user devices.',
    layout: 'stacked',
    diagram: 'pushVsPull',
    milestones: [
      {
        era: 'SMTP Push Boundary',
        accent: 'cyan',
        detail: 'Handles outbound submission (465/587) and server to server relay (25). Once the receiving MDA writes the message into the user mailbox store, SMTP work is 100% finished.'
      },
      {
        era: 'Mailbox Store Decoupling',
        accent: 'emerald',
        detail: 'Acts as a durable buffer between asynchronous server arrivals and intermittent user connections from phones, laptops, and webmail clients.'
      },
      {
        era: 'IMAP & POP3 Pull Access',
        accent: 'violet',
        detail: 'User initiated protocols authenticated over TLS (Ports 993 and 995) that read, organize, flag, or download messages from the server mail store.'
      }
    ],
    notes: 'A common misconception among newcomers is that SMTP handles both sending and receiving into a client app. Clarify that a mail client ALWAYS speaks two separate protocols: SMTP to push outgoing mail to the MSA, and IMAP or POP3 to pull incoming mail from the mailbox server.'
  },

  {
    id: 'imap_vs_pop3',
    chapterId: 'access',
    chapterLabel: 'Chapter 3: IMAP, POP3 & Storage',
    title: 'POP3 vs IMAP4rev2 Deep Technical Comparison',
    subtitle: 'While POP3 treats the server as a temporary drop box for one device, IMAP treats the server as the authoritative synchronized source of truth across all devices.',
    layout: 'split',
    diagram: 'imapVsPop3',
    table: {
      caption: 'Technical Protocol Comparison: POP3 vs IMAP',
      headers: ['Dimension', 'POP3 (RFC 1939)', 'IMAP4rev2 (RFC 9051)'],
      rows: [
        ['Ports (Plain / TLS)', '110 (STLS) / 995 (Implicit TLS)', '143 (STARTTLS) / 993 (Implicit TLS)'],
        ['Core Commands', 'USER, PASS, STAT, LIST, RETR, DELE, QUIT', 'LOGIN, SELECT, FETCH, SEARCH, STORE, COPY, EXPUNGE, IDLE'],
        ['Folder Hierarchy', 'INBOX only; no server folders', 'Full nested folders (INBOX, Sent, Drafts, Archive, Custom)'],
        ['Message Flags', 'None synchronized on server', 'Persistent flags (Seen, Answered, Flagged, Deleted, custom keywords)'],
        ['Bandwidth Control', 'Downloads entire raw message + attachments', 'Partial MIME fetch (headers first, attachments on demand) + server search'],
        ['Concurrency & Push', 'Exclusive mailbox lock; periodic client polling', 'Multi device concurrent sessions + real time IMAP IDLE push alerts']
      ]
    },
    notes: 'Highlight IMAP partial MIME fetching and IDLE: on a mobile network, an IMAP client downloads only small envelope headers first and fetches a 15 MB PDF attachment only when the user taps it. IMAP IDLE keeps a lightweight TCP session open so new arrivals appear instantly without battery draining polling.'
  },

  {
    id: 'maildir_vs_mbox',
    chapterId: 'access',
    chapterLabel: 'Chapter 3: IMAP, POP3 & Storage',
    title: 'Server Storage Models: Maildir vs mbox',
    subtitle: 'Beneath SMTP, MDA, and IMAP lies the physical disk layout. Choosing between single file mbox and per message Maildir directly governs concurrency, locking, and crash safety.',
    layout: 'lab',
    lab: 'storageModel',
    callout: {
      tone: 'emerald',
      title: 'Why Modern Mail Servers Prefer Maildir (and Indexed mdbox)',
      text: 'Maildir eliminates mailbox wide locks by writing to tmp/, calling fsync(), and atomically renaming into new/. Concurrent MDA deliveries and multi device IMAP sessions never corrupt one another. High scale systems like Dovecot also offer mdbox to pack messages into indexed chunks for lower inode overhead.'
    },
    notes: 'Walk through the interactive Maildir vs mbox lab! Click 1. MDA Delivers, 2. IMAP Reads, and 3. Delete Msg 1 in Maildir mode first, then toggle to mbox mode and repeat those same three actions to show locking contention, >From body escaping, and full file rewrites.'
  },

  {
    id: 'mailbox_workflows',
    chapterId: 'access',
    chapterLabel: 'Chapter 3: IMAP, POP3 & Storage',
    title: 'Real World Multi Device Mailbox Workflows',
    subtitle: 'Sending a single email from a laptop and reading it on a phone coordinates SMTP submission, IMAP APPEND, DNS MX relay, Sieve filtering, Maildir delivery, and IMAP IDLE sync.',
    layout: 'stacked',
    diagram: 'mailboxWorkflow',
    milestones: [
      {
        era: 'Step 1 & 2: Dual Client Write (SMTP + IMAP)',
        accent: 'cyan',
        detail: 'Alice MUA submits the message via SMTP Port 465 AND issues IMAP APPEND on Port 993 to store a copy in her Sent folder (SMTP itself never populates Sent!).'
      },
      {
        era: 'Step 3 & 4: DKIM Signing & MX Relay',
        accent: 'amber',
        detail: 'Alpha MTA persists to spool, signs headers and body with DKIM, resolves Beta MX records, and pushes over Port 25 upgraded with STARTTLS.'
      },
      {
        era: 'Step 5: Verification & Sieve MDA Delivery',
        accent: 'emerald',
        detail: 'Beta MX checks SPF, DKIM, and DMARC, stamps Authentication Results, and hands off via LMTP to Dovecot MDA, which runs Sieve rules and atomically creates Maildir/new/ file.'
      },
      {
        era: 'Step 6: Instant Multi Device IMAP Sync',
        accent: 'violet',
        detail: 'Beta IMAP notifies Bob phone via IDLE; Bob opens the message (moving it to Maildir/cur/ with flag :2,S), and Bob desktop syncs the Seen state immediately via CONDSTORE / QRESYNC.'
      }
    ],
    notes: 'Make sure to point out Step 2: many engineers are surprised to learn that SMTP does NOT put copies into the Sent folder! Either the MUA explicitly runs IMAP APPEND to Sent, or modern integrated providers use a combined submission pipeline (such as RFC 4468 BURL or JMAP) to avoid uploading attachments twice.'
  },

  /* CHAPTER 4: SECURING SMTP WITH SPF, DKIM, AND DMARC */
  {
    id: 'why_tls_not_enough',
    chapterId: 'security',
    chapterLabel: 'Chapter 4: Securing SMTP',
    title: 'Why TLS Alone Does Not Stop Email Spoofing',
    subtitle: 'Transport Layer Security protects bytes against network eavesdroppers between two adjacent servers, but it makes zero guarantees about who is authorized to use a From domain.',
    layout: 'split',
    diagram: 'tlsVsSpoofing',
    cards: [
      {
        title: '1. Pipe Encryption Is Not Identity Authorization',
        accent: 'rose',
        points: [
          'An unauthorized server at rogue.lab.test can negotiate flawless TLS 1.3 with mx1.beta.lab.local using strong modern ciphers.',
          'Inside that encrypted tunnel, it can still send Header From: ceo@alpha.lab.local.',
          'TLS verified the encryption channel and receiving MX certificate, NOT whether rogue.lab.test belongs to alpha.lab.local.'
        ]
      },
      {
        title: '2. Hop by Hop Decryption Exposure',
        accent: 'amber',
        points: [
          'Unlike end to end PGP or S/MIME, SMTP TLS terminates at every intermediate MTA.',
          'Each relay decrypts the message into memory and spool to evaluate routing, antivirus, and spam policies before re encrypting to the next hop.'
        ]
      },
      {
        title: '3. Layered Defense Required',
        accent: 'emerald',
        points: [
          'Wire Protection: Implicit TLS (465/993), STARTTLS + MTA STS (RFC 8461) / DANE TLSA (RFC 7672).',
          'Sender Authentication: SPF (IP authorization) + DKIM (cryptographic integrity) + DMARC (Header From alignment & policy).'
        ]
      }
    ],
    notes: 'Use this analogy: TLS is an armored truck driving between post offices, keeping robbers off the highway. SPF, DKIM, and DMARC are the government passport checks and wax seals proving the person who dropped the letter in the mailbox actually represents the company printed on the letterhead.'
  },

  {
    id: 'spf_deep_dive',
    chapterId: 'security',
    chapterLabel: 'Chapter 4: Securing SMTP',
    title: 'SPF: Sender Policy Framework (RFC 7208)',
    subtitle: 'SPF lets a domain publish an authoritative DNS TXT allowlist of IP addresses and mail relays permitted to send mail using its Envelope MAIL FROM domain.',
    layout: 'split',
    diagram: 'spfFlow',
    cards: [
      {
        title: 'DNS TXT Syntax & Qualifiers',
        accent: 'cyan',
        code: {
          label: 'Local Lab SPF DNS TXT Record (alpha.lab.local)',
          content: 'dig TXT alpha.lab.local +short\n"v=spf1 ip4:198.51.100.10 ip6:2001:db8::10 mx include:relay.alpha.lab.local ~all"'
        },
        points: [
          'Mechanisms: ip4, ip6, mx, a, include (delegates to another domain SPF record), and all (catchall).',
          'Qualifiers: + (Pass, default), ~ (SoftFail, accept and mark suspicious), ? (Neutral), and strict Fail prefix before all (hard fail).',
          'Hard Limit: Maximum 10 DNS querying mechanisms (include, mx, a, ptr, exists); exceeding 10 returns PermError!'
        ]
      },
      {
        title: 'Two Critical SPF Blind Spots',
        accent: 'amber',
        points: [
          'Envelope Only: SPF validates MAIL FROM (or EHLO when MAIL FROM is <>), NOT the visible Header From shown to users.',
          'Forwarding Fragility: Auto forwarding a message changes the connecting client IP to the forwarder IP, breaking SPF unless the forwarder implements Sender Rewriting Scheme (SRS).'
        ]
      }
    ],
    notes: 'Emphasize the 10 DNS lookup limit! Organizations that chain multiple SaaS marketing and ticketing vendors via include statements frequently hit 11+ lookups, causing SPF PermError across every outbound email. Also note why ~all (SoftFail) paired with DMARC p=reject is widely preferred in modern deployments over strict hard fail when forwarding edge cases exist.'
  },

  {
    id: 'dkim_deep_dive',
    chapterId: 'security',
    chapterLabel: 'Chapter 4: Securing SMTP',
    title: 'DKIM: Cryptographic Message Signing (RFC 6376)',
    subtitle: 'DomainKeys Identified Mail attaches a cryptographic digital signature to email headers and body, verified via a public key published in DNS.',
    layout: 'split',
    diagram: 'dkimFlow',
    cards: [
      {
        title: 'Anatomy of a DKIM Signature Header',
        accent: 'violet',
        code: {
          label: 'Local Lab DKIM Signature Fields & DNS Public Key',
          content: 'DKIM Signature: v=1; a=rsa sha256; c=relaxed/relaxed;\n  d=alpha.lab.local; s=lab2026;\n  h=from:to:subject:date:message id;\n  bh=47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=;\n  b=k9LmQ2...Base64Signature...\n\n# Local lab public key lookup:\ndig TXT lab2026._domainkey.alpha.lab.local +short'
        }
      },
      {
        title: 'Key Technical Properties',
        accent: 'emerald',
        points: [
          'Canonicalization (c=relaxed/relaxed): Tolerates minor whitespace folding added by intermediate MTAs without invalidating the signature.',
          'Selectors (s=lab2026): Enable zero downtime key rotation and separate keys per sending service.',
          'Survives Forwarding: Because the signature travels inside the message rather than depending on sending IP, DKIM remains valid across standard forwarding hops.',
          'Limitation: Mailing lists that alter Subject tags or append footers break hashes (addressed by ARC, RFC 8617), and DKIM alone does not force d= to match Header From.'
        ]
      }
    ],
    notes: 'Highlight why h= (signed header list) should always include From, To, Subject, Date, and MIME headers, and why security engineers recommend oversigning critical headers like From (listing from:from in h=) so an attacker cannot prepend a second forged From header in transit.'
  },

  {
    id: 'dmarc_deep_dive',
    chapterId: 'security',
    chapterLabel: 'Chapter 4: Securing SMTP',
    title: 'DMARC: Identifier Alignment, Policies, and Aggregate Reports',
    subtitle: 'DMARC (RFC 7489) bridges the final gap by requiring SPF or DKIM to align with the visible Header From domain, instructing receivers how to handle failures, and sending XML visibility reports.',
    layout: 'lab',
    lab: 'dmarcEvaluator',
    cards: [
      {
        title: 'Phased Rollout & Policy Tag Reference (_dmarc.alpha.lab.local)',
        accent: 'cyan',
        points: [
          'Identifier Alignment: Either SPF (MAIL FROM domain) OR DKIM (d= domain) must both PASS and align with Header From (r = relaxed organizational domain match, s = strict exact match).',
          'p=none: Monitor only; deliver normally while analyzing daily rua XML Aggregate Reports to discover all legitimate senders.',
          'p=quarantine: Route failing messages to Spam / Junk (gradually ramp using pct=25 to pct=100).',
          'p=reject: Refuse unauthorized spoofed mail outright at SMTP time (550 5.7.1) before mailbox delivery; protect subdomains via sp=reject.'
        ]
      }
    ],
    notes: 'Try demonstrating three live cases in the DMARC simulator: (1) Set MAIL FROM to rogue.lab.test with SPF Pass, DKIM None, and p=reject, and watch DMARC FAIL even though SPF passed on the rogue domain! (2) Set MAIL FROM to mail.alpha.lab.local with SPF Pass and toggle Alignment Mode between Relaxed and Strict. (3) Simulate email forwarding where SPF Fails, but DKIM Pass + Aligned rescues DMARC!'
  },

  {
    id: 'local_lab_playbook',
    chapterId: 'security',
    chapterLabel: 'Chapter 4: Synthesis & Local Lab',
    title: 'Local Lab Verification Playbook & Protocol Synthesis',
    subtitle: 'All commands below target isolated local labs (127.0.0.1 and RFC 2606 / .lab.local test zones) for authorized protocol inspection and defensive validation.',
    layout: 'split',
    diagram: 'synthesisOverview',
    cards: [
      {
        title: 'Authorized Local Lab Python STARTTLS Probe',
        accent: 'cyan',
        code: {
          label: 'Verify Local Lab MSA Port 587 STARTTLS Handshake',
          content: 'import smtplib, ssl\n\nctx = ssl.create_default_context()\nwith smtplib.SMTP("127.0.0.1", 587) as client:\n    client.set_debuglevel(1)\n    client.ehlo("client.lab.local")\n    client.starttls(context=ctx)\n    client.ehlo("client.lab.local")\n    print("Extensions:", client.esmtp_features)'
        }
      },
      {
        title: 'Local Lab DNS Authentication Audit Checklist',
        accent: 'emerald',
        code: {
          label: 'Audit MX, SPF, DKIM, and DMARC in Local Lab DNS',
          content: '# 1. Verify MX routing priority\ndig MX beta.lab.local +short\n\n# 2. Verify SPF TXT policy & lookup budget\ndig TXT alpha.lab.local +short\n\n# 3. Verify DKIM selector public key\ndig TXT lab2026._domainkey.alpha.lab.local +short\n\n# 4. Verify DMARC alignment & enforcement policy\ndig TXT _dmarc.alpha.lab.local +short'
        }
      }
    ],
    notes: 'Conclude by tying all four chapters together using the synthesis schematic: reliable asynchronous delivery (Chapter 1), precise agent boundaries and wire state machines (Chapter 2), decoupled Maildir and IMAP multi device sync (Chapter 3), and layered TLS plus SPF, DKIM, and DMARC spoofing defense (Chapter 4). Invite questions and encourage hands on testing inside an isolated local Docker or VM mail lab.'
  }
];
