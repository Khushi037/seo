import { SITE_URL, buildBreadcrumbSchema, escapeHtml } from './templates.mjs';
import { BLOG_POSTS } from './content-blog.mjs';

const FAQ_ITEMS = [
  {
    q: 'What is cybersecurity awareness, and why does it matter for everyday people?',
    a: 'Cybersecurity awareness is understanding common online threats—like phishing, weak passwords, and malicious links—and knowing how to respond safely. Most cyberattacks target human habits rather than breaking encryption, so awareness protects your finances, identity, coursework, and small-business records.'
  },
  {
    q: 'What is the single most important step I can take to stay safe online?',
    a: 'Turn on two-factor authentication (2FA) using an authenticator app or passkey and stop reusing passwords across accounts. Using a password manager makes it effortless to give every login a unique 16+ character password.'
  },
  {
    q: 'Are built-in antivirus tools like Windows Security and macOS protections enough?',
    a: 'For most everyday users and students, keeping your operating system updated with built-in protections (like Microsoft Defender and macOS XProtect/Gatekeeper) enabled is very effective—provided you also avoid pirated software, inspect email links, and maintain offline backups.'
  },
  {
    q: 'Is SMS text-message 2FA safe, or should I switch?',
    a: 'SMS 2FA is much better than using a password alone, so keep it on if a website offers nothing else. However, whenever a bank, email provider, or social platform offers an authenticator app or passkey/hardware key, switch to that option because SMS can be intercepted via SIM-swapping.'
  },
  {
    q: 'How often should I change my passwords?',
    a: 'Current NIST guidelines recommend against forcing arbitrary 90-day password changes, because frequent rotations encourage predictable patterns. Instead, create a unique long password or passphrase per site and change it immediately if a service announces a breach or you suspect phishing.'
  },
  {
    q: 'How does the 3-2-1 backup rule protect against ransomware?',
    a: 'Keeping 3 copies of your data on 2 different storage types with at least 1 offline or immutable copy ensures ransomware on your laptop cannot encrypt your safety net. If an infection hits, you can wipe the device cleanly and restore your files without paying criminals.'
  },
  {
    q: 'Is it safe to use public Wi-Fi at a café, hotel, or campus?',
    a: 'Casual browsing of HTTPS websites is generally low risk, but avoid banking or accessing sensitive business portals on open public networks. Prefer your phone’s cellular hotspot or a trustworthy VPN, verify the exact network name, and disable automatic Wi-Fi joining.'
  },
  {
    q: 'What should I do right away if I clicked a phishing link?',
    a: 'From a clean device, immediately change the password for that account (and any account where you reused it), sign out of all active sessions, turn on 2FA, alert your bank or IT team if financial details were shared, and run a malware scan if you downloaded any file.'
  },
  {
    q: 'How can small businesses afford good cybersecurity on a tight budget?',
    a: 'Start with free and low-cost high-impact controls: mandatory MFA on email and accounting tools, a shared team password manager, automated cloud + offline backups, automatic OS/browser updates, and a two-person phone callback rule before approving wire or vendor bank changes.'
  },
  {
    q: 'How can I tell if a voice call or video message is an AI deepfake scam?',
    a: 'Never rely solely on how familiar a voice or face looks during an urgent money request. Hang up, call the person back on a saved trusted phone number, and confirm using a pre-agreed family safe word or workplace approval channel.'
  }
];

export function getCorePages() {
  const homeOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ShieldWise',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/icon-512.png`,
    description:
      'Independent cybersecurity awareness education for everyday internet users, students, and small businesses.'
  };

  const homeWebSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ShieldWise Cybersecurity Awareness',
    url: `${SITE_URL}/`,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/blog/?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  const homePage = {
    title: 'Cybersecurity Awareness Guide for Everyday Online Safety',
    description:
      'Learn practical cybersecurity awareness tips to stay safe online. Explore top threats, phishing protection, password guides, and interactive self-checks.',
    path: '/',
    preloadHero: true,
    schemas: [homeOrgSchema, homeWebSiteSchema],
    mainHtml: `
      <section class="section-dark hero">
        <div class="container hero-grid">
          <div>
            <span class="eyebrow">Practical Digital Safety</span>
            <h1>Cybersecurity Awareness Made Simple for Everyday Life</h1>
            <p class="lead">Clear, jargon-free guides to help everyday internet users, students, and small businesses spot phishing, stop ransomware, and protect accounts with confidence.</p>
            <div class="hero-actions">
              <a class="btn btn-accent" href="/safety-tips/">Explore Safety Tips</a>
              <a class="btn btn-outline-light" href="/threats-guide/">View Threats Guide</a>
              <a class="btn btn-outline-light" href="/quiz/">Take 2-Min Quiz</a>
            </div>
            <div class="hero-trust" aria-label="Key site highlights">
              <span>&#10003; Aligned with NIST &amp; CISA guidance</span>
              <span>&#10003; Zero trackers or ads</span>
              <span>&#10003; Built for individuals &amp; small teams</span>
            </div>
          </div>
          <div class="hero-media">
            <picture>
              <source srcset="/images/cybersecurity-awareness-hero.avif" type="image/avif">
              <source srcset="/images/cybersecurity-awareness-hero.webp" type="image/webp">
              <img src="/images/cybersecurity-awareness-hero.webp" alt="Digital shield protecting a laptop, smartphone, padlock, and small business cloud network" width="720" height="540" fetchpriority="high">
            </picture>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="what-is-awareness">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">The Foundation</span>
            <h2 id="what-is-awareness">What Is Cybersecurity Awareness—and Why Does It Matter?</h2>
            <p class="lead">Software firewalls alone cannot stop an attack if someone is tricked into handing over a login code or opening a poisoned invoice. Cybersecurity awareness turns everyday caution into your strongest security layer.</p>
          </div>
          <div class="card-grid card-grid-3">
            <article class="card">
              <div class="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <h3>Everyday Internet Users</h3>
              <p>Protect online banking, family photos, personal email, and shopping accounts from fake delivery texts, password leaks, and tech-support scams.</p>
              <a class="card-link" href="/safety-tips/">Read everyday safety tips &rarr;</a>
            </article>
            <article class="card">
              <div class="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <h3>Students &amp; Educators</h3>
              <p>Stay safe on shared campus Wi-Fi, spot fake scholarship or internship emails, and keep theses and coursework backed up offline.</p>
              <a class="card-link" href="/blog/is-public-wifi-safe/">Check campus Wi-Fi safety &rarr;</a>
            </article>
            <article class="card">
              <div class="card-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <h3>Small Businesses</h3>
              <p>Prevent costly wire-transfer fraud, ransomware downtime, and employee credential takeovers using low-cost habits and team checklists.</p>
              <a class="card-link" href="/blog/what-is-ransomware-how-to-prevent/">Learn ransomware prevention &rarr;</a>
            </article>
          </div>
          <div class="callout">
            <h3>Key Takeaways: How to Stay Safe Online</h3>
            <ul>
              <li><strong>Pause before clicking:</strong> Artificial urgency in emails, texts, or voice calls is the #1 sign of social engineering.</li>
              <li><strong>Never reuse passwords:</strong> Use a password manager plus <a href="/blog/what-is-two-factor-authentication/">two-factor authentication</a> on every critical account.</li>
              <li><strong>Back up what matters:</strong> Keep an offline or immutable backup copy so ransomware cannot hold your files hostage.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section section-alt" aria-labelledby="top-threats-heading">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Know the Landscape</span>
            <h2 id="top-threats-heading">Top Cyber Threats Targeting Users Today</h2>
            <p class="lead">Recognizing how attackers operate makes their tricks easy to spot. Explore our complete <a href="/threats-guide/">Cyber Threats Guide</a> for full prevention playbooks.</p>
          </div>
          <div class="card-grid card-grid-3">
            <article class="card">
              <h3>Phishing &amp; Smishing</h3>
              <p>Deceptive emails and text messages impersonating banks, parcel carriers, or IT desks to harvest passwords and payment details.</p>
              <a class="card-link" href="/blog/how-to-spot-phishing-email/">How to spot phishing &rarr;</a>
            </article>
            <article class="card">
              <h3>Ransomware &amp; Malware</h3>
              <p>Malicious software that locks files or steals saved browser passwords via fake software installers and poisoned attachments.</p>
              <a class="card-link" href="/blog/what-is-ransomware-how-to-prevent/">Prevent ransomware &rarr;</a>
            </article>
            <article class="card">
              <h3>Password &amp; Credential Attacks</h3>
              <p>Automated bots replaying leaked logins from old data breaches across email, shopping, and financial websites.</p>
              <a class="card-link" href="/blog/how-to-create-strong-password/">Create strong passwords &rarr;</a>
            </article>
            <article class="card">
              <h3>Public Wi-Fi Interception</h3>
              <p>Rogue "Evil Twin" hotspots and unencrypted captive portals waiting at airports, cafés, and hotels.</p>
              <a class="card-link" href="/blog/is-public-wifi-safe/">Stay safe on public Wi-Fi &rarr;</a>
            </article>
            <article class="card">
              <h3>AI Voice &amp; Deepfake Scams</h3>
              <p>Cloned voices of relatives or executives requesting urgent wire transfers, gift cards, or confidential codes.</p>
              <a class="card-link" href="/blog/ai-deepfake-scams-protection/">Stop AI deepfake scams &rarr;</a>
            </article>
            <article class="card">
              <h3>Social Engineering</h3>
              <p>Psychological pressure, pretexting, and fake tech-support popups designed to override careful judgment.</p>
              <a class="card-link" href="/threats-guide/#social-engineering">Explore full threats guide &rarr;</a>
            </article>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="latest-guides-heading">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Step-by-Step Guides</span>
            <h2 id="latest-guides-heading">Popular Cybersecurity Awareness Articles</h2>
            <p class="lead">Actionable tutorials grounded in guidance from <a href="https://www.cisa.gov/secure-our-world" target="_blank" rel="noopener noreferrer">CISA</a>, <a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer">NIST</a>, and the <a href="https://safety.google/" target="_blank" rel="noopener noreferrer">Google Safety Center</a>.</p>
          </div>
          <div class="card-grid card-grid-3">
            ${BLOG_POSTS.slice(0, 3)
              .map(
                (post) => `
              <article class="card blog-card">
                <div class="blog-card-media">
                  <picture>
                    <source srcset="${post.imageBase}.avif" type="image/avif">
                    <source srcset="${post.imageBase}.webp" type="image/webp">
                    <img src="${post.imageBase}.webp" alt="${escapeHtml(post.imageAlt)}" width="800" height="450" loading="lazy">
                  </picture>
                </div>
                <div class="blog-card-body">
                  <div class="card-meta"><span class="badge">${escapeHtml(post.category)}</span><span>${post.readTime}</span></div>
                  <h3><a href="/blog/${post.slug}/">${escapeHtml(post.h1)}</a></h3>
                  <p>${escapeHtml(post.lead)}</p>
                  <a class="card-link" href="/blog/${post.slug}/">Read guide &rarr;</a>
                </div>
              </article>`
              )
              .join('')}
          </div>
          <div class="hero-actions" style="margin-top:2rem;">
            <a class="btn btn-primary" href="/blog/">Browse All 6 Guides</a>
            <a class="btn btn-outline-dark" href="/quiz/">Test Your Knowledge in the Quiz</a>
          </div>
        </div>
      </section>
    `
  };

  const aboutBreadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about/' }
  ];
  const aboutPage = {
    title: 'About ShieldWise — Our Cybersecurity Awareness Mission',
    description:
      'Discover ShieldWise’s mission to make cybersecurity awareness accessible for everyday internet users, students, and small businesses through clear guides.',
    path: '/about/',
    breadcrumbs: aboutBreadcrumbs,
    banner: {
      eyebrow: 'Who We Are',
      h1: 'About ShieldWise: Practical Cybersecurity Awareness for Everyone',
      lead: 'We translate complex security standards into plain-English habits that protect real people, classrooms, and small teams.'
    },
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About ShieldWise',
        url: `${SITE_URL}/about/`
      },
      buildBreadcrumbSchema(aboutBreadcrumbs)
    ],
    mainHtml: `
      <section class="section">
        <div class="container article-content" style="max-width:52rem;">
          <h2>Our Mission</h2>
          <p>Most online safety resources fall into one of two extremes: dense technical manuals written for enterprise engineers, or vague fear-mongering headlines that leave readers feeling helpless. ShieldWise bridges that gap with calm, actionable cybersecurity awareness guides anyone can put into practice in fifteen minutes.</p>

          <div class="callout">
            <h3>Key Takeaways</h3>
            <ul>
              <li>Every guide is written in plain language without scare tactics or affiliate hype.</li>
              <li>Recommendations align with public frameworks from <strong>CISA</strong>, <strong>NIST</strong>, and the <strong>Google Safety Center</strong>.</li>
              <li>Our static site uses zero ad trackers, keeping your reading experience fast and private.</li>
            </ul>
          </div>

          <h2>Who ShieldWise Is Built For</h2>
          <ul>
            <li><strong>Everyday internet users &amp; families:</strong> People managing online banking, healthcare portals, shopping accounts, and aging relatives’ phone security.</li>
            <li><strong>Students &amp; lifelong learners:</strong> High school and college students navigating shared dorm Wi-Fi, university accounts, and internship job scams.</li>
            <li><strong>Small business owners &amp; nonprofits:</strong> Lean teams without a full-time IT department who still face phishing, invoice fraud, and ransomware risks.</li>
          </ul>

          <h2>Editorial Standards &amp; Contributors</h2>
          <p>Accuracy and clarity come first. Every article displays its author, publication date, and last-reviewed date so you know the guidance reflects current threat realities.</p>
          <div class="card-grid card-grid-2" style="margin-block:1.5rem;">
            <article class="card">
              <h3>Elena Vance, CISSP</h3>
              <p class="card-meta">Lead Security Educator &amp; Phishing Researcher</p>
              <p>Twelve years leading security awareness workshops for universities and community organizations, specializing in phishing defense, identity protection, and usable MFA.</p>
            </article>
            <article class="card">
              <h3>Marcus Patel</h3>
              <p class="card-meta">Small Business IT &amp; Continuity Advisor</p>
              <p>Advises independent clinics, retail shops, and remote teams on low-budget ransomware resilience, 3-2-1 backup architecture, and safe remote connectivity.</p>
            </article>
          </div>

          <h2>Authoritative References We Rely On</h2>
          <p>Whenever we explain password policy, multi-factor authentication, or incident reporting, we cross-check against open public guidance from <a href="https://www.cisa.gov/secure-our-world" target="_blank" rel="noopener noreferrer">CISA Secure Our World</a>, the <a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer">NIST Cybersecurity Framework</a>, and the <a href="https://safety.google/" target="_blank" rel="noopener noreferrer">Google Safety Center</a>.</p>
          <p>Ready to get started? Explore our <a href="/threats-guide/">Threats Guide</a>, follow our <a href="/safety-tips/">Safety Tips Checklist</a>, or <a href="/contact/">send us a note</a>.</p>
        </div>
      </section>
    `
  };

  const threatsBreadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Threats Guide', href: '/threats-guide/' }
  ];
  const threatsPage = {
    title: 'Cyber Threats Guide: Phishing, Ransomware & AI Scams',
    description:
      'Understand common online threats including phishing, ransomware, malware, social engineering, password attacks, public Wi-Fi risks, and AI deepfake scams.',
    path: '/threats-guide/',
    breadcrumbs: threatsBreadcrumbs,
    banner: {
      eyebrow: 'Threat Encyclopedia',
      h1: 'Cyber Threats Guide: Recognize Modern Online Attacks Early',
      lead: 'Learn how seven common digital threats work, the warning signs to spot, and the exact defensive steps that stop them.'
    },
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Cyber Threats Guide',
        url: `${SITE_URL}/threats-guide/`
      },
      buildBreadcrumbSchema(threatsBreadcrumbs)
    ],
    mainHtml: `
      <section class="section">
        <div class="container">
          <div class="callout">
            <h2>Key Takeaways</h2>
            <ul>
              <li>Nearly every major breach starts with a simple human trigger: a rushed click, a reused password, or an unverified urgent request.</li>
              <li>Understanding threat mechanics helps you spot patterns across email, text messages, phone calls, and websites.</li>
              <li>Combine two habits—<a href="/safety-tips/">unique passwords with 2FA</a> plus offline backups—to neutralize most common threats.</li>
            </ul>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Threat Category</th>
                  <th>Primary Target</th>
                  <th>Strongest Everyday Defense</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Phishing</strong></td><td>Passwords, 2FA codes, banking logins</td><td>Domain inspection, password manager, passkeys/FIDO2</td></tr>
                <tr><td><strong>Ransomware</strong></td><td>Personal &amp; business files</td><td>3-2-1 offline backups, automatic updates</td></tr>
                <tr><td><strong>Malware &amp; Spyware</strong></td><td>Device control, saved browser data</td><td>Official app stores only, built-in endpoint protection</td></tr>
                <tr><td><strong>Social Engineering</strong></td><td>Trust, urgency, human helpfulness</td><td>Pause and verify through an independent channel</td></tr>
                <tr><td><strong>Password Attacks</strong></td><td>Accounts reusing leaked logins</td><td>Unique 16+ character passwords per site + 2FA</td></tr>
                <tr><td><strong>Public Wi-Fi Risks</strong></td><td>Unencrypted traffic, local shares</td><td>Cellular hotspot or trusted VPN + HTTPS-Only</td></tr>
                <tr><td><strong>AI &amp; Deepfake Scams</strong></td><td>Emergency transfers, CEO fraud</td><td>Safe words, known-number callbacks, dual approval</td></tr>
              </tbody>
            </table>
          </div>

          <div class="card-grid card-grid-2" style="margin-top:2rem;">
            <article class="card" id="phishing">
              <span class="badge">Threat 01</span>
              <h2 style="margin-top:0.5rem;">Phishing &amp; Spear-Phishing</h2>
              <p>Fraudulent emails, SMS messages (smishing), and fake login pages masquerading as banks, parcel carriers, universities, or cloud software providers.</p>
              <ul>
                <li><strong>Watch for:</strong> Misspelled lookalike domains, 2-hour deadlines, and links redirecting away from official websites.</li>
                <li><strong>Defend:</strong> Never sign in from an email button; navigate independently and enable phishing-resistant MFA.</li>
              </ul>
              <a class="card-link" href="/blog/how-to-spot-phishing-email/">Read: How to Spot a Phishing Email &rarr;</a>
            </article>

            <article class="card" id="ransomware">
              <span class="badge">Threat 02</span>
              <h2 style="margin-top:0.5rem;">Ransomware</h2>
              <p>Extortion malware that encrypts personal documents or company servers—and frequently threatens to leak stolen files unless ransom is paid.</p>
              <ul>
                <li><strong>Watch for:</strong> Unexpected invoice ZIP/HTML attachments, cracked downloads, or exposed Remote Desktop logins.</li>
                <li><strong>Defend:</strong> Maintain 3-2-1 backups with an offline/immutable copy and patch devices promptly.</li>
              </ul>
              <a class="card-link" href="/blog/what-is-ransomware-how-to-prevent/">Read: What Is Ransomware &amp; Prevention &rarr;</a>
            </article>

            <article class="card" id="malware">
              <span class="badge">Threat 03</span>
              <h2 style="margin-top:0.5rem;">Malware, Info-Stealers &amp; Scareware</h2>
              <p>Trojans, spyware, and malicious browser extensions bundled inside fake "codec updates," pirated games, or rogue PDF converters.</p>
              <ul>
                <li><strong>Watch for:</strong> Browser popups demanding you call a toll-free "Microsoft/Apple support" number or run pasted terminal commands.</li>
                <li><strong>Defend:</strong> Install software solely from official vendor sites or app stores and keep built-in antivirus active.</li>
              </ul>
              <a class="card-link" href="/safety-tips/#updates">See software &amp; browsing protections &rarr;</a>
            </article>

            <article class="card" id="social-engineering">
              <span class="badge">Threat 04</span>
              <h2 style="margin-top:0.5rem;">Social Engineering &amp; Pretexting</h2>
              <p>Psychological manipulation where scammers invent believable stories—like an urgent HR policy update or locked delivery—to bypass technical controls.</p>
              <ul>
                <li><strong>Watch for:</strong> Appeals to secrecy, fear of account deletion, or pressure from an alleged authority figure.</li>
                <li><strong>Defend:</strong> Slow down, verify identity using official directories, and check <a href="https://www.cisa.gov/secure-our-world" target="_blank" rel="noopener noreferrer">CISA guidance</a>.</li>
              </ul>
              <a class="card-link" href="/quiz/">Test your instincts in the quiz &rarr;</a>
            </article>

            <article class="card" id="password-attacks">
              <span class="badge">Threat 05</span>
              <h2 style="margin-top:0.5rem;">Password Attacks &amp; Credential Stuffing</h2>
              <p>Automated bots feeding billions of breached username-password pairs into banking, email, and shopping sites until a reused login unlocks.</p>
              <ul>
                <li><strong>Watch for:</strong> Unexplained login alerts or password-reset emails you did not request.</li>
                <li><strong>Defend:</strong> Use unique random passwords generated by a password manager plus 2FA everywhere.</li>
              </ul>
              <a class="card-link" href="/blog/how-to-create-strong-password/">Read: How to Create a Strong Password &rarr;</a>
            </article>

            <article class="card" id="public-wifi">
              <span class="badge">Threat 06</span>
              <h2 style="margin-top:0.5rem;">Public Wi-Fi Risks &amp; Evil Twins</h2>
              <p>Lookalike open hotspots at cafés, airports, and dorms designed to intercept unencrypted traffic or show spoofed social-login portals.</p>
              <ul>
                <li><strong>Watch for:</strong> Multiple near-identical Wi-Fi names or browser certificate warnings.</li>
                <li><strong>Defend:</strong> Use your phone’s cellular hotspot for sensitive logins or enable a reputable VPN with auto-join off.</li>
              </ul>
              <a class="card-link" href="/blog/is-public-wifi-safe/">Read: Is Public Wi-Fi Safe? &rarr;</a>
            </article>
          </div>

          <article class="card" id="deepfake-scams" style="margin-top:1.5rem;">
            <span class="badge">Threat 07</span>
            <h2 style="margin-top:0.5rem;">Deepfake &amp; AI-Powered Impersonation Scams</h2>
            <p>Criminals now clone voices from short social media clips and generate synthetic video calls to pose as distressed relatives, scholarship advisors, or small-business executives requesting immediate money transfers.</p>
            <ul>
              <li><strong>Watch for:</strong> Urgent wire, gift card, or crypto demands paired with Caller ID numbers you cannot independently confirm.</li>
              <li><strong>Defend:</strong> Hang up, dial a saved trusted number, and confirm with a pre-agreed family safe word or two-person finance rule.</li>
            </ul>
            <a class="card-link" href="/blog/ai-deepfake-scams-protection/">Read: AI &amp; Deepfake Scams Guide &rarr;</a>
          </article>
        </div>
      </section>
    `
  };

  const safetyBreadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Safety Tips', href: '/safety-tips/' }
  ];
  const safetyPage = {
    title: 'Cybersecurity Best Practices & Everyday Safety Tips',
    description:
      'Follow proven cybersecurity awareness tips to stay safe online: strong passwords, two-factor authentication, timely updates, backups, and safe browsing.',
    path: '/safety-tips/',
    breadcrumbs: safetyBreadcrumbs,
    banner: {
      eyebrow: 'Actionable Checklist',
      h1: 'Cybersecurity Best Practices: 6 Essential Habits to Stay Safe Online',
      lead: 'You do not need expensive enterprise software to stay safe online. Build these six everyday habits across your personal, student, and small-business devices.'
    },
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Cybersecurity Best Practices and Everyday Safety Tips',
        url: `${SITE_URL}/safety-tips/`
      },
      buildBreadcrumbSchema(safetyBreadcrumbs)
    ],
    mainHtml: `
      <section class="section">
        <div class="container article-content" style="max-width:52rem;">
          <div class="callout">
            <h2>Key Takeaways: Your 15-Minute Security Tune-Up</h2>
            <ul>
              <li>Install a reputable password manager and stop reusing passwords across accounts.</li>
              <li>Turn on authenticator-app or passkey 2FA on email, banking, and cloud storage first.</li>
              <li>Enable automatic updates for your operating system, browser, and mobile apps.</li>
              <li>Set up automated 3-2-1 backups with at least one offline or immutable copy.</li>
            </ul>
          </div>

          <h2 id="passwords">1. Use Long, Unique Passwords &amp; a Password Manager</h2>
          <p>Password reuse is the fastest route to an account takeover. Follow <a href="https://pages.nist.gov/800-63-4/" target="_blank" rel="noopener noreferrer">NIST password guidance</a> by prioritizing length (14–16+ characters) over awkward symbol tricks.</p>
          <ul>
            <li>Memorize strong 4+ random word passphrases only for your device unlock, primary email, and password manager.</li>
            <li>Let your password manager generate unique random passwords for every website.</li>
            <li>Check out our full walkthrough: <a href="/blog/how-to-create-strong-password/">How to Create a Strong Password</a>.</li>
          </ul>

          <h2 id="mfa">2. Enable Two-Factor Authentication (2FA / MFA)</h2>
          <p>Adding a second factor stops attackers cold even if a data breach leaks your password. Prefer passkeys, hardware FIDO2 keys, or authenticator apps over SMS codes whenever available.</p>
          <ul>
            <li>Start with your primary email, password vault, bank, and university or work logins.</li>
            <li>Save your one-time backup recovery codes offline in case you lose your phone.</li>
            <li>Learn how different methods compare in our <a href="/blog/what-is-two-factor-authentication/">2FA Guide</a>.</li>
          </ul>

          <h2 id="updates">3. Keep Software, Browsers &amp; Routers Updated</h2>
          <p>Software updates close newly discovered security holes before criminals can automate attacks against them.</p>
          <ul>
            <li>Turn on automatic updates on Windows, macOS, iOS, Android, and your primary web browser.</li>
            <li>Uninstall browser extensions and apps you no longer use.</li>
            <li>Restart your device weekly so pending kernel and browser security patches take effect.</li>
          </ul>

          <h2 id="backups">4. Follow the 3-2-1 Backup Rule</h2>
          <p>Hard drives fail, laptops get stolen in campus libraries, and ransomware locks unbacked files. Keep <strong>3 copies</strong> of critical photos, coursework, and business records across <strong>2 storage media types</strong>, with <strong>1 copy stored offline or immutable</strong>.</p>
          <ul>
            <li>Disconnect external USB backup drives after syncing so malware cannot encrypt them.</li>
            <li>Test restoring a sample file twice a year to verify your backups actually work.</li>
          </ul>

          <h2 id="browsing">5. Practice Safe Browsing &amp; Phishing Protection</h2>
          <p>Treat urgent links and unexpected downloads with healthy skepticism—no matter how polished the branding looks.</p>
          <ul>
            <li>Enable "Always use secure connections" (HTTPS-Only Mode) in your browser privacy settings.</li>
            <li>Never install software from search ads or popups claiming your computer is infected; use official vendor websites or built-in app stores.</li>
            <li>Review our <a href="/blog/how-to-spot-phishing-email/">9 signs of a phishing email</a> and bookmark the <a href="https://safety.google/" target="_blank" rel="noopener noreferrer">Google Safety Center</a>.</li>
          </ul>

          <h2 id="social-media">6. Lock Down Social Media &amp; Personal Data</h2>
          <p>Oversharing personal details helps scammers craft believable phishing messages, reset passwords via security questions, or scrape voice clips for AI deepfake scams.</p>
          <ul>
            <li>Set social profiles to private/friends-only and remove birth years, phone numbers, and home addresses from public bios.</li>
            <li>Wait until you return home before posting live vacation photos or boarding passes.</li>
            <li>Review connected third-party apps every few months and revoke unused permissions.</li>
          </ul>

          <div class="callout callout-warning">
            <h3>Small Business Quick Wins</h3>
            <p style="margin:0;">Give each staff member an individual login (never shared admin accounts), enforce MFA across cloud email and accounting tools, and require phone callback verification on a known number before changing vendor bank details.</p>
          </div>

          <div class="hero-actions" style="margin-top:2rem;">
            <a class="btn btn-primary" href="/quiz/">Take the Self-Check Quiz</a>
            <a class="btn btn-outline-dark" href="/threats-guide/">Review Cyber Threats Guide</a>
          </div>
        </div>
      </section>
    `
  };

  const blogBreadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog/' }
  ];
  const categories = ['Phishing & Scams', 'Passwords & 2FA', 'Malware & Backups', 'Network Safety'];
  const blogIndexPage = {
    title: 'Cybersecurity Awareness Blog: Guides & How-To Articles',
    description:
      'Read practical cybersecurity awareness articles on phishing protection, ransomware prevention, strong passwords, 2FA, public Wi-Fi safety, and AI scams.',
    path: '/blog/',
    breadcrumbs: blogBreadcrumbs,
    extraScripts: ['/js/blog-filter.min.js'],
    banner: {
      eyebrow: 'Knowledge Hub',
      h1: 'Cybersecurity Awareness Blog & Practical Guides',
      lead: 'In-depth, plain-English tutorials on phishing protection, strong passwords, ransomware prevention, public Wi-Fi safety, 2FA, and AI scam defense.'
    },
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'ShieldWise Cybersecurity Awareness Blog',
        url: `${SITE_URL}/blog/`
      },
      buildBreadcrumbSchema(blogBreadcrumbs)
    ],
    mainHtml: `
      <section class="section">
        <div class="container">
          <div class="filter-bar" role="region" aria-label="Filter blog articles">
            <div class="filter-pills" role="group" aria-label="Filter by category">
              <button type="button" class="filter-pill" data-filter="all" aria-pressed="true">All Topics</button>
              ${categories
                .map(
                  (cat) =>
                    `<button type="button" class="filter-pill" data-filter="${escapeHtml(cat)}" aria-pressed="false">${escapeHtml(cat)}</button>`
                )
                .join('')}
            </div>
            <div>
              <label for="blog-search" class="sr-only">Search blog articles</label>
              <input id="blog-search" type="search" class="search-input" placeholder="Search guides (e.g. phishing, 2FA)">
            </div>
          </div>

          <p id="blog-results-count" class="lead" style="font-size:0.98rem;margin-bottom:1.5rem;" aria-live="polite">Showing ${BLOG_POSTS.length} of ${BLOG_POSTS.length} cybersecurity awareness articles.</p>

          <div id="blog-grid" class="card-grid card-grid-3">
            ${BLOG_POSTS.map(
              (post) => `
              <article class="card blog-card" data-category="${escapeHtml(post.category)}" data-tags="${escapeHtml(post.tags.join(','))}">
                <div class="blog-card-media">
                  <picture>
                    <source srcset="${post.imageBase}.avif" type="image/avif">
                    <source srcset="${post.imageBase}.webp" type="image/webp">
                    <img src="${post.imageBase}.webp" alt="${escapeHtml(post.imageAlt)}" width="800" height="450" loading="lazy">
                  </picture>
                </div>
                <div class="blog-card-body">
                  <div class="card-meta">
                    <span class="badge">${escapeHtml(post.category)}</span>
                    <span>${post.readTime}</span>
                  </div>
                  <h2><a href="/blog/${post.slug}/" style="font-size:1.2rem;">${escapeHtml(post.h1)}</a></h2>
                  <p>${escapeHtml(post.lead)}</p>
                  <p style="font-size:0.84rem;color:#475569;margin-bottom:0.75rem;">By ${escapeHtml(post.author.split(',')[0])} &middot; Updated ${post.updatedLabel}</p>
                  <a class="card-link" href="/blog/${post.slug}/">Read full guide &rarr;</a>
                </div>
              </article>`
            ).join('')}
          </div>
        </div>
      </section>
    `
  };

  const quizBreadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Quiz', href: '/quiz/' }
  ];
  const quizPage = {
    title: 'Cybersecurity Awareness Quiz: Test Your Online Safety',
    description:
      'Take our free 10-question cybersecurity awareness quiz to check your readiness against phishing, weak passwords, public Wi-Fi risks, and AI scams.',
    path: '/quiz/',
    breadcrumbs: quizBreadcrumbs,
    extraScripts: ['/js/quiz.min.js'],
    banner: {
      eyebrow: 'Interactive Self-Check',
      h1: 'Cybersecurity Awareness Quiz: How Safe Are Your Habits?',
      lead: 'Answer 10 realistic scenarios covering phishing emails, passwords, 2FA, ransomware backups, public Wi-Fi, and AI voice scams.'
    },
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Quiz',
        name: 'Cybersecurity Awareness Self-Check Quiz',
        description:
          'A 10-question interactive self-check testing everyday phishing protection, password hygiene, 2FA, and scam awareness.',
        educationalLevel: 'Beginner to Intermediate',
        url: `${SITE_URL}/quiz/`
      },
      buildBreadcrumbSchema(quizBreadcrumbs)
    ],
    mainHtml: `
      <section class="section">
        <div class="container">
          <div id="quiz-app" class="quiz-card">
            <noscript>
              <h2>JavaScript Required for Interactive Quiz</h2>
              <p>Enable JavaScript to run the interactive 10-question self-check, or review our <a href="/safety-tips/">Cybersecurity Best Practices checklist</a> and <a href="/threats-guide/">Threats Guide</a> directly.</p>
            </noscript>
          </div>
        </div>
      </section>
    `
  };

  const faqBreadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'FAQ', href: '/faq/' }
  ];
  const faqPage = {
    title: 'Cybersecurity Awareness FAQ: Common Questions Answered',
    description:
      'Find clear answers to common cybersecurity awareness questions on passwords, 2FA, antivirus software, public Wi-Fi, phishing protection, and backups.',
    path: '/faq/',
    breadcrumbs: faqBreadcrumbs,
    banner: {
      eyebrow: 'Quick Answers',
      h1: 'Cybersecurity Awareness Frequently Asked Questions',
      lead: 'Straightforward answers to common questions from individuals, students, and small business owners.'
    },
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      },
      buildBreadcrumbSchema(faqBreadcrumbs)
    ],
    mainHtml: `
      <section class="section">
        <div class="container">
          <div class="faq-list">
            ${FAQ_ITEMS.map(
              (item, idx) => `
              <details class="faq-item"${idx === 0 ? ' open' : ''}>
                <summary>${escapeHtml(item.q)}</summary>
                <div class="faq-answer">
                  <p style="margin-top:0.85rem;margin-bottom:0;">${escapeHtml(item.a)}</p>
                </div>
              </details>`
            ).join('')}
          </div>
          <div class="callout" style="max-width:50rem;margin-top:2rem;">
            <h2>Still Have a Question?</h2>
            <p style="margin-bottom:0;">Browse our <a href="/blog/">in-depth blog guides</a>, test your readiness in our <a href="/quiz/">Cybersecurity Quiz</a>, or visit <a href="/contact/">Contact ShieldWise</a>.</p>
          </div>
        </div>
      </section>
    `
  };

  const contactBreadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Contact', href: '/contact/' }
  ];
  const contactPage = {
    title: 'Contact ShieldWise — Questions & Security Feedback',
    description:
      'Get in touch with ShieldWise for cybersecurity awareness feedback, classroom or small-business guide requests, and content corrections. Form demo notice.',
    path: '/contact/',
    breadcrumbs: contactBreadcrumbs,
    extraScripts: ['/js/contact.min.js'],
    includeNewsletter: false,
    banner: {
      eyebrow: 'Reach Out',
      h1: 'Contact ShieldWise: Feedback & Guide Suggestions',
      lead: 'Have a cybersecurity topic you want explained clearly, or spotted something we should update? Send us a message below.'
    },
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact ShieldWise',
        url: `${SITE_URL}/contact/`
      },
      buildBreadcrumbSchema(contactBreadcrumbs)
    ],
    mainHtml: `
      <section class="section">
        <div class="container article-content" style="max-width:44rem;">
          <div class="callout callout-warning">
            <h2>Static Site Form Notice</h2>
            <p style="margin:0;">This website is built with pure static HTML, CSS, and client-side JavaScript for maximum speed and security. Submitting this form validates your inputs locally; to receive live submissions in production, connect the <code>&lt;form&gt;</code> action to a backend API or static form service such as Formspree, Netlify Forms, or Web3Forms.</p>
          </div>

          <form id="contact-form" class="form-stack" action="#" method="post" novalidate>
            <div class="form-group">
              <label for="contact-name">Full Name <span aria-hidden="true">*</span></label>
              <input id="contact-name" name="name" type="text" class="form-control" autocomplete="name" required aria-describedby="contact-name-error">
              <div id="contact-name-error" class="field-error" aria-live="polite"></div>
            </div>

            <div class="form-group">
              <label for="contact-email">Email Address <span aria-hidden="true">*</span></label>
              <input id="contact-email" name="email" type="email" class="form-control" autocomplete="email" required aria-describedby="contact-email-error">
              <div id="contact-email-error" class="field-error" aria-live="polite"></div>
            </div>

            <div class="form-group">
              <label for="contact-topic">Topic <span aria-hidden="true">*</span></label>
              <select id="contact-topic" name="topic" class="form-control" required aria-describedby="contact-topic-error">
                <option value="">Select a topic...</option>
                <option value="guide-request">Suggest a new cybersecurity guide</option>
                <option value="small-business">Small business / classroom resource question</option>
                <option value="correction">Content feedback or technical correction</option>
                <option value="general">General inquiry</option>
              </select>
              <div id="contact-topic-error" class="field-error" aria-live="polite"></div>
            </div>

            <div class="form-group">
              <label for="contact-message">Message <span aria-hidden="true">*</span></label>
              <textarea id="contact-message" name="message" rows="5" class="form-control" required aria-describedby="contact-message-error"></textarea>
              <div id="contact-message-error" class="field-error" aria-live="polite"></div>
            </div>

            <div class="form-group">
              <label style="display:flex;align-items:flex-start;gap:0.6rem;font-weight:500;">
                <input id="contact-consent" name="consent" type="checkbox" style="margin-top:0.3rem;width:1.1rem;height:1.1rem;" required aria-describedby="contact-consent-error">
                <span>I understand this is a static educational site and have reviewed the <a href="/privacy-policy/">Privacy Policy</a>.</span>
              </label>
              <div id="contact-consent-error" class="field-error" aria-live="polite"></div>
            </div>

            <div>
              <button type="submit" class="btn btn-primary">Validate &amp; Send Message</button>
            </div>

            <div id="contact-status" class="form-status hidden" role="status" aria-live="polite"></div>
          </form>
        </div>
      </section>
    `
  };

  const privacyBreadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Privacy Policy', href: '/privacy-policy/' }
  ];
  const privacyPage = {
    title: 'Privacy Policy — ShieldWise Cybersecurity Awareness',
    description:
      'Read the ShieldWise Privacy Policy to understand what minimal data this static cybersecurity awareness website collects, cookies, and external link rules.',
    path: '/privacy-policy/',
    breadcrumbs: privacyBreadcrumbs,
    includeNewsletter: false,
    banner: {
      eyebrow: 'Trust & Transparency',
      h1: 'Privacy Policy',
      lead: 'Effective December 1, 2026 — How ShieldWise respects your privacy as an ad-free, tracker-free static educational website.'
    },
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'ShieldWise Privacy Policy',
        url: `${SITE_URL}/privacy-policy/`
      },
      buildBreadcrumbSchema(privacyBreadcrumbs)
    ],
    mainHtml: `
      <section class="section">
        <div class="container article-content" style="max-width:48rem;">
          <h2>1. Zero Tracking Cookies or Behavioral Advertising</h2>
          <p>As a cybersecurity awareness resource, ShieldWise believes privacy should be the default. We do not use advertising pixels, cross-site tracking cookies, fingerprinting scripts, or third-party analytics trackers.</p>

          <h2>2. Interactive Quiz &amp; Client-Side Forms</h2>
          <p>Our <a href="/quiz/">Cybersecurity Awareness Quiz</a> runs entirely inside your browser; your answers and scores are never transmitted to any server. Our <a href="/contact/">Contact form</a> and newsletter signup boxes run in static demonstration mode unless the site owner configures a backend form service.</p>

          <h2>3. Standard Hosting Server Logs</h2>
          <p>Static web hosting providers (such as GitHub Pages, Netlify, or Vercel) automatically record standard HTTP request metadata—such as IP address, browser user-agent, requested URL, and timestamp—for security, DDoS mitigation, and operational reliability under their respective privacy policies.</p>

          <h2>4. External Authoritative Links</h2>
          <p>Our guides link to trusted public resources including CISA, NIST, the FTC, and the Google Safety Center. Once you follow an external link, that destination site’s own privacy policy applies.</p>

          <h2>5. Security Headers &amp; HTTPS</h2>
          <p>ShieldWise is configured for strict HTTPS delivery with Content Security Policy (CSP), X-Frame-Options, X-Content-Type-Options, and Referrer-Policy protections.</p>

          <h2>6. Policy Updates &amp; Contact</h2>
          <p>If we ever add a live newsletter or backend form processor, this page will be updated before activation. Questions can be directed via our <a href="/contact/">Contact page</a>.</p>
        </div>
      </section>
    `
  };

  const notFoundPage = {
    title: 'Page Not Found (404) — ShieldWise Cybersecurity Hub',
    description:
      'The page you requested on ShieldWise could not be found. Browse our cybersecurity awareness guides, threats overview, safety tips, or security quiz.',
    path: '/404.html',
    noindex: true,
    includeNewsletter: false,
    banner: {
      eyebrow: 'Error 404',
      h1: 'Page Not Found (404)',
      lead: 'The page you were looking for may have moved or the URL was mistyped. Use the safe links below to continue exploring.'
    },
    mainHtml: `
      <section class="section">
        <div class="container" style="max-width:46rem;">
          <h2>Helpful Destinations</h2>
          <p>Verify the web address carefully—a habit that also protects against lookalike phishing links! Here is where you can go next:</p>
          <div class="card-grid card-grid-2" style="margin-block:1.5rem;">
            <article class="card">
              <h3><a href="/">Return to Home</a></h3>
              <p>Start from the main cybersecurity awareness overview.</p>
            </article>
            <article class="card">
              <h3><a href="/threats-guide/">Cyber Threats Guide</a></h3>
              <p>Learn about phishing, ransomware, Wi-Fi risks, and AI scams.</p>
            </article>
            <article class="card">
              <h3><a href="/safety-tips/">Safety Tips Checklist</a></h3>
              <p>Follow 6 practical steps to secure your accounts today.</p>
            </article>
            <article class="card">
              <h3><a href="/quiz/">Take the Security Quiz</a></h3>
              <p>Check your online safety instincts in 2 minutes.</p>
            </article>
          </div>
          <a class="btn btn-primary" href="/blog/">Browse All Blog Articles</a>
        </div>
      </section>
    `
  };

  return [
    homePage,
    aboutPage,
    threatsPage,
    safetyPage,
    blogIndexPage,
    quizPage,
    faqPage,
    contactPage,
    privacyPage,
    notFoundPage
  ];
}
