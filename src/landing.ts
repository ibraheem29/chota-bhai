import {
  renderChrome,
  renderNavbar,
  renderPlatformBoard,
  renderWhySplit,
  renderPricingGrid,
  renderContactBox,
  renderPrefooter,
  renderFooter,
} from './shared.ts';

export function renderLanding(): string {
  const marqueeItems = [
    'Web Architecture',
    'AI & Workflow Automation',
    'API & Webhook Bridges',
    'Custom Web Apps',
    'Zero-Touch Operations',
    'LCP 0.4s Engineering',
    'CRM & ERP Sync',
    'Headless Commerce',
  ];

  const marqueeMarkup = [...marqueeItems, ...marqueeItems]
    .map(
      (item) => `
      <div class="marquee-item">
        <span>${item}</span>
        <span class="sep">✦</span>
      </div>`
    )
    .join('');

  return `
    ${renderChrome()}
    ${renderNavbar('home')}

    <main id="top">
      <!-- HERO SECTION -->
      <section class="hero">
        <div class="container">
          <div class="hero-grid hero-grid-single">
            <div class="hero-content">
              <div class="swiss-tag">
                <span class="pulse-dot"></span>
                <span>WEB ENGINEERING &amp; AUTONOMOUS OPS</span>
              </div>

              <h1 class="hero-title">
                Your <span class="neo-serif">Vision.</span><br />
                Our Digital Weapon
              </h1>

              <p class="hero-copy">
                CBC merges Swiss-precision web engineering with silent AI workflow automation.
                Fixed scopes, zero manual drag, and sub-second digital infrastructure you own
                completely.
              </p>

              <div class="hero-cta-row">
                <a href="/contact.html" class="btn btn-primary magnetic">
                  Book Fixed-Scope Sprint →
                </a>
                <a href="/services.html" class="btn btn-ghost magnetic">
                  Explore Services
                </a>
              </div>

              <div class="hero-metrics">
                <div>
                  <div class="hero-metric-val">
                    <span data-count="99">0</span>.9%
                  </div>
                  <div class="hero-metric-label">Pipeline Uptime</div>
                </div>
                <div>
                  <div class="hero-metric-val">
                    <span data-count="14">0</span>d
                  </div>
                  <div class="hero-metric-label">Avg Sprint Ship</div>
                </div>
                <div>
                  <div class="hero-metric-val">
                    <span data-count="320">0</span>+
                  </div>
                  <div class="hero-metric-label">Hrs Saved / Mo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 2: PLATFORMS CAROUSEL WITH REAL PRODUCT LOGOS -->
      <section class="section" id="platforms">
        <div class="container">
          <div class="platforms-head" data-blur-reveal>
            <div>
              <div class="swiss-tag">
                <span class="pulse-dot"></span>
                <span>PLATFORM FLUENCY</span>
              </div>
              <h2 class="section-heading">
                The platforms your<br />
                <span class="neo-serif">team already runs on.</span>
              </h2>
            </div>
            <div class="platforms-stats">
              <div><strong>32</strong><span>Leading platforms</span></div>
              <div><strong>11</strong><span>Connected disciplines</span></div>
            </div>
          </div>

          <div class="platform-board" data-blur-reveal>${renderPlatformBoard()}</div>
        </div>
      </section>

      <!-- REEDED GLASS MARQUEE -->
      <div class="reeded-banner reeded-glass" aria-hidden="true">
        <div class="reeded-banner-glow"></div>
        <div class="marquee-track">${marqueeMarkup}</div>
      </div>

      <!-- ABOUT US SECTION -->
      <section class="section" id="about">
        <div class="container">
          <div data-blur-reveal>
            <div class="swiss-tag">
              <span class="pulse-dot"></span>
              <span>ABOUT US</span>
            </div>
            <h2 class="section-heading">
              Built for Teams That<br />
              <span class="neo-serif">Refuse to Stand Still.</span>
            </h2>
            <p class="section-sub">
              CBC is a focused web engineering and automation studio. We bridge the gap between
              high-converting digital storefronts and the silent backend workflows that keep your
              business running effortlessly.
            </p>
          </div>

          <div class="about-grid">
            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">01</div>
              <h3>One Accountable Team</h3>
              <p>
                No juggling separate web freelancers, automation consultants, and DevOps vendors.
                Strategy, engineering, and operations move inside one disciplined sprint rhythm.
              </p>
            </div>

            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">02</div>
              <h3>Engineering Over Fluff</h3>
              <p>
                Every website is built for sub-second LCP and clean SEO; every workflow is built
                with typed error handling, webhooks, and full observability.
              </p>
            </div>

            <div class="about-card liquid-glass spotlight-card" data-blur-reveal>
              <div class="about-num">03</div>
              <h3>Full Ownership Always</h3>
              <p>
                From repositories and cloud accounts to n8n workflows and API credentials — you
                own 100% of what we ship with zero vendor lock-in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- WHY US SECTION (INTERACTIVE SPLIT SPOTLIGHT SHOWCASE) -->
      <section class="section why-section" id="why-us">
        <div class="container">
          <div class="why-header" data-blur-reveal>
            <div class="swiss-tag">
              <span class="pulse-dot"></span>
              <span>WHY US</span>
            </div>
            <h2 class="section-heading">
              Why Founders Choose<br />
              <span class="neo-serif">CBC Over Agencies.</span>
            </h2>
          </div>

          ${renderWhySplit()}
        </div>
      </section>

      <!-- PRICING SECTION (4 LUXURY TIER CARDS) -->
      <section class="section pricing-section" id="pricing">
        <div class="container">
          <div data-blur-reveal>
            <div class="swiss-tag">
              <span class="pulse-dot"></span>
              <span>TRANSPARENT PRICING</span>
            </div>
            <h2 class="section-heading">
              Fixed-Scope <span class="neo-serif">Packages.</span>
            </h2>
            <p class="section-sub">
              Upfront investment, clear deliverables, and zero hidden retainers. Pick a sprint
              package or request a tailored architecture scope.
            </p>
          </div>

          ${renderPricingGrid(() => '#contact')}
        </div>
      </section>

      <!-- CONTACT US / SCOPE REQUEST -->
      <section class="section" id="contact">
        <div id="scope" aria-hidden="true"></div>
        <div class="container">
          ${renderContactBox()}
        </div>
      </section>

      ${renderPrefooter()}
    </main>

    ${renderFooter()}
  `;
}
