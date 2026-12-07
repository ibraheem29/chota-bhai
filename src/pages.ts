import {
  renderChrome,
  renderNavbar,
  renderPageHero,
  sectionHead,
  services,
  renderPlatformBoard,
  renderWhySplit,
  renderPricingGrid,
  renderContactBox,
  renderPrefooter,
  renderFooter,
  renderFaq,
} from './shared.ts';

/* ==========================================================================
   1. SERVICES PAGE (/services.html)
   ========================================================================== */
export function renderServicesPage(): string {
  const cards = services
    .map(
      (s, idx) => `
      <article class="svc-detail-card liquid-glass spotlight-card" id="svc-${s.id}" data-group="${s.group}" data-blur-reveal>
        <div class="svc-detail-top">
          <span class="svc-detail-icon">${s.icon}</span>
          <span class="svc-detail-badge">${s.group === 'build' ? 'BUILD &amp; GROW' : 'RUN &amp; PROTECT'}</span>
          <span class="svc-detail-time">${s.timeline}</span>
        </div>
        <div class="svc-detail-body">
          <div class="svc-detail-idx">0${idx + 1 < 10 ? idx + 1 : ''}${idx + 1 >= 10 ? idx + 1 : ''}</div>
          <h3>${s.name}</h3>
          <p>${s.long}</p>
          <ul class="svc-deliverables">
            ${s.deliverables.map((d) => `<li><span class="p-check" aria-hidden="true"></span>${d}</li>`).join('')}
          </ul>
        </div>
        <a href="/contact.html?service=${encodeURIComponent(s.name)}" class="btn btn-ghost btn-sm svc-cta">
          Scope ${s.name} →
        </a>
      </article>`
    )
    .join('');

  return `
    ${renderChrome()}
    ${renderNavbar('services')}
    <main id="top">
      ${renderPageHero({
        crumb: 'Services',
        tag: '11 CONNECTED DISCIPLINES',
        title: 'Everything You Need,',
        accent: 'Engineered Under One Roof.',
        sub: 'From sub-second web storefronts and custom SaaS software to autonomous AI workflows, cloud DevOps, and security — shipped on transparent fixed milestones.',
        ctaPrimary: { label: 'Start a Fixed-Scope Sprint →', href: '/contact.html' },
        ctaGhost: { label: 'View Packages & Pricing', href: '/pricing.html' },
        stats: [
          { value: '11', label: 'Core Disciplines' },
          { value: '32+', label: 'Platforms Supported' },
          { value: '14d', label: 'Avg Sprint Delivery' },
        ],
      })}

      <section class="section">
        <div class="container">
          <div class="svc-filter-bar" role="tablist" aria-label="Filter services">
            <button type="button" class="svc-filter-btn is-active" data-svc-filter="all">All Disciplines (11)</button>
            <button type="button" class="svc-filter-btn" data-svc-filter="build">Build &amp; Grow (5)</button>
            <button type="button" class="svc-filter-btn" data-svc-filter="run">Run &amp; Protect (6)</button>
          </div>

          <div class="svc-detail-grid" id="svc-detail-grid">${cards}</div>
        </div>
      </section>

      <section class="section" id="platforms">
        <div class="container">
          <div class="platforms-head" data-blur-reveal>
            <div>
              <div class="swiss-tag"><span class="pulse-dot"></span><span>PLATFORM FLUENCY</span></div>
              <h2 class="section-heading">The platforms your<br /><span class="neo-serif">team already runs on.</span></h2>
            </div>
            <div class="platforms-stats">
              <div><strong>32</strong><span>Leading platforms</span></div>
              <div><strong>11</strong><span>Connected disciplines</span></div>
            </div>
          </div>
          <div class="platform-board" data-blur-reveal>${renderPlatformBoard()}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead('DELIVERY SYSTEM', 'How Every Sprint', 'Ships.', 'Three predictable stages with visible staging links and zero black-box handoffs.')}
          <div class="about-grid">
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">STAGE 01</div>
              <h3>Diagnose &amp; Lock Scope</h3>
              <p>We audit your current stack and bottlenecks, delivering a written blueprint, milestone list, and flat price within 24 hours.</p>
            </div>
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">STAGE 02</div>
              <h3>Build, Wire &amp; Automate</h3>
              <p>Design, frontend, APIs, and workflow automations move together in one sprint with live preview links from week one.</p>
            </div>
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">STAGE 03</div>
              <h3>QA, Launch &amp; Hand Over</h3>
              <p>We stress-test edge cases, attach monitoring alerts, deploy to your cloud, and hand over 100% of repositories and keys.</p>
            </div>
          </div>
        </div>
      </section>

      ${renderPrefooter()}
    </main>
    ${renderFooter()}`;
}

/* ==========================================================================
   2. ABOUT US PAGE (/about.html)
   ========================================================================== */
export function renderAboutPage(): string {
  return `
    ${renderChrome()}
    ${renderNavbar('about')}
    <main id="top">
      ${renderPageHero({
        crumb: 'About Us',
        tag: 'INSIDE CBC STUDIO',
        title: 'Built for Teams That',
        accent: 'Refuse to Stand Still.',
        sub: 'CBC was founded to eliminate the broken agency model — uniting principal web engineers and automation architects inside one fast, accountable studio.',
        ctaPrimary: { label: 'Work With CBC →', href: '/contact.html' },
        ctaGhost: { label: 'Why Founders Choose Us', href: '/why-us.html' },
        stats: [
          { value: '99.9%', label: 'System Uptime' },
          { value: '320+', label: 'Client Hrs Saved / Mo' },
          { value: '100%', label: 'Code & Cloud Ownership' },
        ],
      })}

      <section class="section">
        <div class="container">
          <div class="story-grid" data-blur-reveal>
            <div class="story-card liquid-glass">
              <div class="bento-label">OUR ORIGIN &amp; THESIS</div>
              <h3>Growth Breaks at the Seam Between Website and Operations.</h3>
              <p>
                Most companies hire a design agency for their website, a freelancer for Zapier
                patches, and an IT vendor for hosting — leaving founders stuck translating between
                three disconnected teams when leads drop or workflows fail.
              </p>
              <p style="margin-top: 14px;">
                CBC closes that gap permanently. We engineer high-converting storefronts and wire
                them directly into resilient AI agents, CRMs, billing pipelines, and cloud
                infrastructure — shipped on fixed scopes with senior engineers from day one.
              </p>
            </div>

            <div class="story-highlights">
              <div class="story-stat liquid-glass">
                <strong>Zero</strong>
                <span>Account-manager telephone layers between you and the builders.</span>
              </div>
              <div class="story-stat liquid-glass">
                <strong>24h</strong>
                <span>Turnaround from initial brief to written architectural scope.</span>
              </div>
              <div class="story-stat liquid-glass">
                <strong>Global</strong>
                <span>Async-first remote delivery across US, UK, EU, MENA &amp; APAC timezones.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead('CORE PRINCIPLES', 'Three Rules We', 'Never Break.')}
          <div class="about-grid">
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">01</div>
              <h3>One Accountable Team</h3>
              <p>No fragmented vendor handoffs. Strategy, UI engineering, APIs, and workflow automation stay aligned under one lead.</p>
            </div>
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">02</div>
              <h3>Engineering Over Fluff</h3>
              <p>Sub-second Core Web Vitals, semantic SEO, HMAC-verified webhooks, and dead-letter retry queues come standard.</p>
            </div>
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">03</div>
              <h3>Full Ownership Always</h3>
              <p>Every Git repository, Figma file, n8n workflow JSON, and cloud credential belongs 100% to your organization.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead('OPERATING RHYTHM', 'Inside a 14-Day', 'CBC Sprint.')}
          <div class="timeline-grid" data-blur-reveal>
            <div class="timeline-step liquid-glass">
              <span class="tl-day">DAY 01–02</span>
              <h4>Diagnostic &amp; Blueprint</h4>
              <p>System audit, data-flow mapping, wireframe architecture, and locked milestone checklist.</p>
            </div>
            <div class="timeline-step liquid-glass">
              <span class="tl-day">DAY 03–07</span>
              <h4>Core Web &amp; UI Build</h4>
              <p>Responsive frontend implementation, motion polish, copy structure, and live staging link.</p>
            </div>
            <div class="timeline-step liquid-glass">
              <span class="tl-day">DAY 08–11</span>
              <h4>Automation &amp; API Wiring</h4>
              <p>CRM sync, AI lead qualification, payment webhooks, and automated Slack/email alerts.</p>
            </div>
            <div class="timeline-step liquid-glass">
              <span class="tl-day">DAY 12–14</span>
              <h4>QA, SEO &amp; Handover</h4>
              <p>Lighthouse 98+ verification, edge deployment, documentation walkthrough, and full repo transfer.</p>
            </div>
          </div>
        </div>
      </section>

      ${renderPrefooter()}
    </main>
    ${renderFooter()}`;
}

/* ==========================================================================
   3. WHY US PAGE (/why-us.html)
   ========================================================================== */
export function renderWhyUsPage(): string {
  const rows = [
    ['Pricing Structure', '100% Fixed Flat Scope upfront', 'Open-ended hourly billing &amp; overages'],
    ['Kickoff to Live', '7–14 day focused sprints', '3–5 months of drawn-out phases'],
    ['Who Builds Your System', 'Principal &amp; senior engineers direct', 'Handed off to junior contractors'],
    ['Communication', 'Direct Slack / async + live staging', 'Account manager relay delays'],
    ['Web + Backend Ops', 'Unified web, AI &amp; CRM architecture', 'Disconnected silos &amp; brittle plugins'],
    ['Performance Standard', 'Sub-second LCP &amp; Core Web Vitals 98+', 'Bloated templates &amp; slow page loads'],
    ['Code &amp; Workflow Ownership', '100% in your GitHub &amp; cloud accounts', 'Proprietary agency lock-in'],
    ['Post-Launch Clarity', 'Clean docs, walkthrough &amp; optional sprints', 'Mandatory high-fee monthly retainers'],
  ];

  return `
    ${renderChrome()}
    ${renderNavbar('why-us')}
    <main id="top">
      ${renderPageHero({
        crumb: 'Why Us',
        tag: 'THE CBC ADVANTAGE',
        title: 'Why Founders Choose',
        accent: 'CBC Over Agencies.',
        sub: 'Traditional agencies optimize for billable hours. CBC optimizes for shipped outcomes, sub-second speed, and systems that run without manual babysitting.',
        ctaPrimary: { label: 'Compare Packages →', href: '/pricing.html' },
        ctaGhost: { label: 'Book a 20-Min Diagnostic', href: '/contact.html' },
        stats: [
          { value: '$0', label: 'Surprise Overages' },
          { value: '6.4×', label: 'Faster Than Agencies' },
          { value: '< 15m', label: 'Direct Engineer Async' },
        ],
      })}

      <section class="section why-section">
        <div class="container">
          ${sectionHead('INTERACTIVE SPOTLIGHT', 'Four Pillars of', 'Productized Velocity.')}
          ${renderWhySplit()}
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead('SIDE-BY-SIDE', 'CBC Studio vs.', 'Traditional Agencies.')}
          <div class="compare-table-wrap liquid-glass" data-blur-reveal>
            <table class="compare-table">
              <thead>
                <tr>
                  <th>Dimension</th>
                  <th class="is-cbc-col">✦ CBC Studio</th>
                  <th>Traditional Agency</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    ([dim, cbc, ag]) => `
                  <tr>
                    <td>${dim}</td>
                    <td class="is-cbc-col"><span class="p-check" aria-hidden="true"></span>${cbc}</td>
                    <td class="is-muted-col">✕ ${ag}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      ${renderPrefooter()}
    </main>
    ${renderFooter()}`;
}

/* ==========================================================================
   4. PRICING PAGE (/pricing.html)
   ========================================================================== */
export function renderPricingPage(): string {
  return `
    ${renderChrome()}
    ${renderNavbar('pricing')}
    <main id="top">
      ${renderPageHero({
        crumb: 'Pricing',
        tag: 'TRANSPARENT PACKAGES',
        title: 'Clear Fixed-Scope',
        accent: 'Investment.',
        sub: 'Every package includes full code ownership, mobile-first performance, and direct senior engineering — zero hidden setup fees or surprise retainers.',
        ctaPrimary: { label: 'Need a Custom Quote? →', href: '/contact.html?package=Custom%20Package' },
        ctaGhost: { label: 'Explore All 11 Services', href: '/services.html' },
        stats: [
          { value: '$250', label: 'Entry Sprint' },
          { value: '5–14d', label: 'Turnaround Window' },
          { value: '100%', label: 'Upfront Clarity' },
        ],
      })}

      <section class="section pricing-section" id="pricing">
        <div class="container">
          ${renderPricingGrid((pkgId) => `/contact.html?package=${encodeURIComponent(pkgId)}`)}
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead('INCLUDED IN EVERY TIER', 'Standard Engineering', 'Guarantees.')}
          <div class="about-grid">
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">GUARANTEE 01</div>
              <h3>Written Scope Before Payment</h3>
              <p>You review and approve every page, integration, and milestone in writing before the sprint kicks off.</p>
            </div>
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">GUARANTEE 02</div>
              <h3>Live Staging Link</h3>
              <p>Watch your platform take shape on a live edge URL throughout the build — never wait weeks for a big reveal.</p>
            </div>
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">GUARANTEE 03</div>
              <h3>100% Repo &amp; Key Handover</h3>
              <p>At launch, everything deploys cleanly to your accounts with zero ongoing agency dependency.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead('PRICING FAQ', 'Common', 'Questions.')}
          ${renderFaq([
            {
              q: 'Are these one-time prices or monthly retainers?',
              a: 'Simple ($250), Gold ($350), and Premium ($450) are flat one-time sprint setups. Optional ongoing maintenance or growth retainers are available only if you ask for them.',
            },
            {
              q: 'What if my project needs custom software or complex AI workflows?',
              a: 'Choose the Custom Package. After a short discovery call, we break your build into clear fixed-price milestones so you still never pay blind hourly rates.',
            },
            {
              q: 'How fast can we kick off after choosing a package?',
              a: 'We respond within 24 hours with your scope sheet and can typically kick off within 48 hours.',
            },
            {
              q: 'Do I own the source code and automation workflows?',
              a: 'Yes — 100%. All code, design assets, and n8n/Zapier workflow blueprints live inside your own accounts.',
            },
          ])}
        </div>
      </section>

      ${renderPrefooter()}
    </main>
    ${renderFooter()}`;
}

/* ==========================================================================
   5. CONTACT US PAGE (/contact.html)
   ========================================================================== */
export function renderContactPage(): string {
  return `
    ${renderChrome()}
    ${renderNavbar('contact')}
    <main id="top">
      ${renderPageHero({
        crumb: 'Contact Us',
        tag: 'START YOUR SPRINT',
        title: 'Let’s Architect Your',
        accent: 'Next System.',
        sub: 'Tell us what you want to launch or automate. A principal engineer will review your brief and reply within 24 hours with a concrete architecture plan and fixed-scope quote.',
        stats: [
          { value: '< 24h', label: 'First Engineer Reply' },
          { value: 'Free', label: 'Architecture Roadmap' },
          { value: 'Fixed', label: 'Written Sprint Quote' },
        ],
      })}

      <section class="section" id="contact">
        <div id="scope" aria-hidden="true"></div>
        <div class="container">
          ${renderContactBox('Share Your', 'Brief.', 'Get a Fixed Plan in 24h.')}
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead('WHAT HAPPENS NEXT', 'From Brief to', 'Kickoff.')}
          <div class="about-grid">
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">STEP 01 · WITHIN 24H</div>
              <h3>Engineer Review</h3>
              <p>A senior builder reviews your goals, current stack, and timeline — no pushy sales development reps.</p>
            </div>
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">STEP 02 · 20 MINUTES</div>
              <h3>Scope Alignment Call</h3>
              <p>Optional focused call (or async Loom walkthrough) to finalize deliverables, integrations, and exact sprint price.</p>
            </div>
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">STEP 03 · DAY 01</div>
              <h3>Sprint Kickoff</h3>
              <p>Shared workspace provisioned, staging URL live within days, and predictable delivery to production.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${sectionHead('CONTACT FAQ', 'Before You', 'Reach Out.')}
          ${renderFaq([
            {
              q: 'Do I need a full technical specification before contacting you?',
              a: 'Not at all. Share the outcome you want or the manual bottleneck slowing your team down, and we will translate it into a clean technical scope.',
            },
            {
              q: 'Can you work alongside our existing internal team or CRM?',
              a: 'Yes. We routinely integrate directly with existing HubSpot, Salesforce, Shopify, Stripe, AWS, and custom codebases.',
            },
            {
              q: 'Which timezones do you support?',
              a: 'We work globally with async updates and overlapping call windows across Americas, Europe, Middle East, and Asia-Pacific.',
            },
          ])}
        </div>
      </section>
    </main>
    ${renderFooter()}`;
}
