/* ==========================================================================
   CBC — Shared site chrome & reusable sections (used by every page)
   ========================================================================== */

export type PageKey = 'home' | 'services' | 'about' | 'why-us' | 'pricing' | 'contact';

export interface Service {
  id: string;
  group: 'build' | 'run';
  icon: string;
  name: string;
  desc: string;
  long: string;
  deliverables: string[];
  timeline: string;
}

export const services: Service[] = [
  {
    id: 'web-apps',
    group: 'build',
    icon: '‹/›',
    name: 'Web & Apps',
    desc: 'Websites, stores, and mobile apps that convert',
    long: 'Sub-second marketing sites, headless storefronts and mobile-ready web apps engineered for conversion, SEO and long-term maintainability.',
    deliverables: ['Custom marketing websites', 'Shopify & headless commerce', 'Progressive web apps', 'Core Web Vitals 98+'],
    timeline: '7–18 days',
  },
  {
    id: 'software',
    group: 'build',
    icon: '▣',
    name: 'Software',
    desc: 'Custom software and SaaS, shipped on milestones',
    long: 'From MVP to production SaaS — typed codebases, clean APIs and role-based dashboards delivered in visible weekly milestones.',
    deliverables: ['SaaS MVP builds', 'Client & admin portals', 'Internal tools', 'REST / GraphQL APIs'],
    timeline: '3–8 weeks',
  },
  {
    id: 'ai-automation',
    group: 'build',
    icon: '✦',
    name: 'AI & Automation',
    desc: 'Chatbots, agents, and workflows that save hours',
    long: 'AI agents, lead routing and multi-step workflows with n8n and TypeScript workers that quietly remove repetitive work from your team.',
    deliverables: ['AI chat & support agents', 'Lead scoring & routing', 'n8n / Zapier / Make flows', 'Retry queues & alerts'],
    timeline: '7–14 days',
  },
  {
    id: 'marketing',
    group: 'build',
    icon: '◎',
    name: 'Marketing',
    desc: 'SEO, ads, and growth across every platform',
    long: 'Technical SEO, paid acquisition and conversion tracking wired directly to your CRM so every channel is measurable.',
    deliverables: ['Technical & local SEO', 'Google & Meta ads', 'Analytics & attribution', 'Landing page testing'],
    timeline: 'Monthly sprints',
  },
  {
    id: 'branding',
    group: 'build',
    icon: '◈',
    name: 'Branding',
    desc: 'Identity, design, and video that build trust',
    long: 'Logo systems, brand guidelines, UI kits and motion assets that make your product feel established from day one.',
    deliverables: ['Logo & identity system', 'Brand guidelines', 'UI / design systems', 'Motion & video assets'],
    timeline: '10–21 days',
  },
  {
    id: 'cloud-devops',
    group: 'run',
    icon: '☁',
    name: 'Cloud & DevOps',
    desc: 'Migrations, pipelines, and managed operations',
    long: 'CI/CD pipelines, containerised deployments and cloud migrations on AWS, Azure, GCP or Cloudflare with full observability.',
    deliverables: ['CI/CD pipelines', 'Cloud migrations', 'Docker & edge deploys', 'Monitoring & logging'],
    timeline: '1–4 weeks',
  },
  {
    id: 'hosting',
    group: 'run',
    icon: '▤',
    name: 'Hosting & Domains',
    desc: 'Managed infrastructure with humans behind it',
    long: 'Fast, secure managed hosting with SSL, backups, DNS and uptime monitoring — handled by engineers, not ticket bots.',
    deliverables: ['Managed hosting', 'Domains & DNS', 'SSL & daily backups', 'Uptime monitoring'],
    timeline: '24–48 hours',
  },
  {
    id: 'security',
    group: 'run',
    icon: '⛨',
    name: 'Security',
    desc: 'Audits, defense, and compliance readiness',
    long: 'Security audits, hardening and access controls that keep your platform, customer data and workflows protected.',
    deliverables: ['Security audits', 'App & server hardening', 'Access & secrets control', 'Compliance readiness'],
    timeline: '1–3 weeks',
  },
  {
    id: 'crm',
    group: 'run',
    icon: '⌘',
    name: 'CRM & Platforms',
    desc: 'Salesforce, Microsoft, HubSpot — done right',
    long: 'CRM setup, pipeline design and two-way integrations so sales, billing and operations share one source of truth.',
    deliverables: ['HubSpot & Salesforce setup', 'Pipeline automation', 'ERP & billing sync', 'Data migration'],
    timeline: '1–3 weeks',
  },
  {
    id: 'managed-it',
    group: 'run',
    icon: '⚙',
    name: 'Managed IT',
    desc: 'Help desk, IT operations, and support teams',
    long: 'Proactive IT operations, device management and help desk support for growing remote and hybrid teams.',
    deliverables: ['Help desk support', 'Device & user management', 'Workspace administration', 'IT documentation'],
    timeline: 'Ongoing',
  },
  {
    id: 'virtual-assistants',
    group: 'run',
    icon: '☺',
    name: 'Virtual Assistants',
    desc: 'Admin, executive, and back-office support on demand',
    long: 'Trained assistants for admin, inbox, scheduling and back-office tasks — working inside the systems we automate.',
    deliverables: ['Executive assistance', 'Inbox & calendar ops', 'Data entry & research', 'Back-office support'],
    timeline: 'Ongoing',
  },
];

const megaItem = (s: Service) => `
  <a href="/services.html#svc-${s.id}" class="mega-item">
    <span class="mega-icon">${s.icon}</span>
    <span>
      <span class="mega-name">${s.name}</span>
      <span class="mega-desc">${s.desc}</span>
    </span>
  </a>`;

export function renderChrome(): string {
  return `
    <div class="scroll-progress" id="scroll-progress"></div>
    <div class="cursor-dot" id="cursor-dot"></div>
    <div class="cursor-ring" id="cursor-ring"></div>
    <div id="three-stage" aria-hidden="true"></div>`;
}

export function renderNavbar(active: PageKey): string {
  const cur = (key: PageKey) => (key === active ? ' class="is-current" aria-current="page"' : '');
  const build = services.filter((s) => s.group === 'build').map(megaItem).join('');
  const run = services.filter((s) => s.group === 'run').map(megaItem).join('');

  return `
    <header class="navbar liquid-glass" id="navbar">
      <a href="/" class="brand" aria-label="CBC Home">
        <div class="brand-mark">CBC</div>
        <span class="brand-text">CBC.</span>
      </a>

      <nav aria-label="Primary Navigation">
        <ul class="nav-links">
          <li class="has-mega">
            <a href="/services.html" class="mega-trigger${active === 'services' ? ' is-current' : ''}" aria-haspopup="true">Services <span class="caret">⌄</span></a>
            <div class="mega-panel" role="menu">
              <div class="mega-intro">
                <div class="mega-eyebrow">CONNECTED CAPABILITIES</div>
                <h3>Everything you need, owned by one accountable team.</h3>
                <p>No vendor maze or fragmented handoffs. Strategy, design, technology and operations stay aligned around the outcome you agreed.</p>
                <div class="mega-count"><strong>11</strong> specialized disciplines</div>
                <a href="/services.html" class="btn btn-primary btn-sm">All Services →</a>
              </div>
              <div class="mega-col">
                <div class="mega-col-title">Build &amp; Grow</div>
                ${build}
              </div>
              <div class="mega-col">
                <div class="mega-col-title">Run &amp; Protect</div>
                ${run}
              </div>
            </div>
          </li>
          <li><a href="/about.html"${cur('about')}>About Us</a></li>
          <li><a href="/why-us.html"${cur('why-us')}>Why Us</a></li>
          <li><a href="/pricing.html"${cur('pricing')}>Pricing</a></li>
          <li><a href="/contact.html"${cur('contact')}>Contact Us</a></li>
        </ul>
      </nav>

      <div class="nav-actions">
        <a href="/contact.html" class="btn btn-primary btn-sm magnetic">Start Sprint →</a>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">☰</button>
      </div>
    </header>

    <!-- Draggable Hanging Lamp Pull-Cord Theme Switch (Top-Right) -->
    <div class="lamp-widget" id="lamp-widget" role="button" tabindex="0" aria-label="Pull cord down to toggle Light and Dark theme" title="Pull down to switch theme">
      <div class="lamp-fixture" aria-hidden="true">
        <div class="lamp-mount"></div>
        <div class="lamp-stem"></div>
        <div class="lamp-shade"></div>
        <div class="lamp-bulb" id="lamp-bulb"></div>
      </div>
      <div class="lamp-cord-track" id="lamp-cord-track">
        <div class="lamp-wire" id="lamp-wire"></div>
        <div class="lamp-knob" id="lamp-knob">
          <span class="lamp-knob-ring"></span>
          <span class="lamp-hint">PULL</span>
        </div>
      </div>
    </div>`;
}

/* Inner page hero (left-aligned, with breadcrumb) */
export function renderPageHero(opts: {
  crumb: string;
  tag: string;
  title: string;
  accent: string;
  sub: string;
  ctaPrimary?: { label: string; href: string };
  ctaGhost?: { label: string; href: string };
  stats?: Array<{ value: string; label: string }>;
}): string {
  const stats = opts.stats
    ? `<div class="page-hero-stats">${opts.stats
        .map((s) => `<div><strong>${s.value}</strong><span>${s.label}</span></div>`)
        .join('')}</div>`
    : '';
  const ctas =
    opts.ctaPrimary || opts.ctaGhost
      ? `<div class="page-hero-ctas">
          ${opts.ctaPrimary ? `<a href="${opts.ctaPrimary.href}" class="btn btn-primary magnetic">${opts.ctaPrimary.label}</a>` : ''}
          ${opts.ctaGhost ? `<a href="${opts.ctaGhost.href}" class="btn btn-ghost magnetic">${opts.ctaGhost.label}</a>` : ''}
        </div>`
      : '';

  return `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero-inner">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a><span>/</span><span aria-current="page">${opts.crumb}</span>
          </nav>
          <div class="swiss-tag"><span class="pulse-dot"></span><span>${opts.tag}</span></div>
          <h1 class="page-hero-title">${opts.title}<br /><span class="neo-serif">${opts.accent}</span></h1>
          <p class="page-hero-sub">${opts.sub}</p>
          ${ctas}
          ${stats}
        </div>
      </div>
    </section>`;
}

/* Section heading helper */
export function sectionHead(tag: string, title: string, accent: string, sub?: string): string {
  return `
    <div class="page-section-head" data-blur-reveal>
      <div class="swiss-tag"><span class="pulse-dot"></span><span>${tag}</span></div>
      <h2 class="section-heading">${title} <span class="neo-serif">${accent}</span></h2>
      ${sub ? `<p class="section-sub">${sub}</p>` : ''}
    </div>`;
}

/* ---------------- Platforms carousel ---------------- */
const platformRows: Array<{ tag: string; title: string; items: Array<{ name: string; logo: string }> }> = [
  {
    tag: 'Build',
    title: 'Web & Commerce',
    items: [
      { name: 'WordPress', logo: 'https://cdn.simpleicons.org/wordpress/21759B' },
      { name: 'Webflow', logo: 'https://cdn.simpleicons.org/webflow/146EF5' },
      { name: 'Shopify', logo: 'https://cdn.simpleicons.org/shopify/95BF47' },
      { name: 'WooCommerce', logo: 'https://cdn.simpleicons.org/woocommerce/96588A' },
      { name: 'Next.js', logo: 'https://cdn.simpleicons.org/nextdotjs/000000' },
      { name: 'React', logo: 'https://cdn.simpleicons.org/react/0088CC' },
      { name: 'Laravel', logo: 'https://cdn.simpleicons.org/laravel/FF2D20' },
      { name: 'Wix', logo: 'https://cdn.simpleicons.org/wix/0C6EFC' },
    ],
  },
  {
    tag: 'Scale',
    title: 'Cloud & Engineering',
    items: [
      { name: 'GitHub', logo: 'https://cdn.simpleicons.org/github/181717' },
      { name: 'Vercel', logo: 'https://cdn.simpleicons.org/vercel/000000' },
      { name: 'AWS', logo: 'https://api.iconify.design/logos/aws.svg' },
      { name: 'Microsoft Azure', logo: 'https://api.iconify.design/logos/microsoft-azure.svg' },
      { name: 'Google Cloud', logo: 'https://cdn.simpleicons.org/googlecloud/4285F4' },
      { name: 'Cloudflare', logo: 'https://cdn.simpleicons.org/cloudflare/F38020' },
      { name: 'Docker', logo: 'https://cdn.simpleicons.org/docker/2496ED' },
      { name: 'Node.js', logo: 'https://cdn.simpleicons.org/nodedotjs/339933' },
    ],
  },
  {
    tag: 'Automate',
    title: 'AI & Automation',
    items: [
      { name: 'n8n', logo: 'https://cdn.simpleicons.org/n8n/EA4B71' },
      { name: 'Zapier', logo: 'https://cdn.simpleicons.org/zapier/FF4F00' },
      { name: 'Make', logo: 'https://cdn.simpleicons.org/make/6D00CC' },
      { name: 'OpenAI', logo: 'https://api.iconify.design/logos/openai-icon.svg' },
      { name: 'Anthropic', logo: 'https://cdn.simpleicons.org/anthropic/191919' },
      { name: 'Airtable', logo: 'https://cdn.simpleicons.org/airtable/18BFFF' },
      { name: 'Slack', logo: 'https://api.iconify.design/logos/slack-icon.svg' },
      { name: 'Notion', logo: 'https://cdn.simpleicons.org/notion/000000' },
    ],
  },
  {
    tag: 'Grow',
    title: 'Growth & CRM',
    items: [
      { name: 'Google Ads', logo: 'https://cdn.simpleicons.org/googleads/4285F4' },
      { name: 'Google Analytics', logo: 'https://cdn.simpleicons.org/googleanalytics/E37400' },
      { name: 'YouTube', logo: 'https://cdn.simpleicons.org/youtube/FF0000' },
      { name: 'TikTok', logo: 'https://cdn.simpleicons.org/tiktok/000000' },
      { name: 'Meta', logo: 'https://cdn.simpleicons.org/meta/0467DF' },
      { name: 'HubSpot', logo: 'https://cdn.simpleicons.org/hubspot/FF7A59' },
      { name: 'Salesforce', logo: 'https://api.iconify.design/logos/salesforce.svg' },
      { name: 'Mailchimp', logo: 'https://cdn.simpleicons.org/mailchimp/FFE01B' },
    ],
  },
];

export function renderPlatformBoard(): string {
  return platformRows
    .map((row, ri) => {
      const cards = [...row.items, ...row.items, ...row.items]
        .map(
          (item) => `
          <div class="platform-card">
            <span class="platform-logo-box">
              <img src="${item.logo}" alt="${item.name} logo" loading="lazy" width="22" height="22" />
            </span>
            <span>${item.name}</span>
          </div>`
        )
        .join('');
      return `
      <div class="platform-row">
        <div class="platform-label">
          <span class="platform-tag">${row.tag}</span>
          <strong>${row.title}</strong>
        </div>
        <div class="platform-viewport">
          <div class="platform-track ${ri % 2 === 1 ? 'reverse' : ''}" style="--speed: ${34 + ri * 6}s">${cards}</div>
        </div>
      </div>`;
    })
    .join('');
}

/* ---------------- Why Us split spotlight ---------------- */
export function renderWhySplit(): string {
  const tab = (i: number, title: string, desc: string) => `
    <button type="button" class="why-tab${i === 0 ? ' is-active' : ''}" data-why-idx="${i}" role="tab" aria-selected="${i === 0}">
      <div class="why-tab-head">
        <span class="why-tab-num">0${i + 1}</span>
        <h3>${title}</h3>
        <span class="why-tab-arrow">→</span>
      </div>
      <p class="why-tab-desc">${desc}</p>
      <span class="why-tab-bar"><i></i></span>
    </button>`;

  return `
    <div class="why-split" id="why-split" data-blur-reveal>
      <div class="why-tabs" role="tablist" aria-label="Why CBC pillars">
        ${tab(0, 'Fixed Scope, Zero Surprises', 'Every sprint starts with a locked architecture blueprint, clear deliverables, and one flat price — zero hourly padding or surprise invoices.')}
        ${tab(1, 'Ship in Weeks, Not Quarters', 'Focused 14-day execution sprints put live staging links in your hands while traditional agencies are still polishing slide decks.')}
        ${tab(2, 'Direct Senior Builders', 'No account managers playing telephone with junior devs. You talk directly to the senior engineers architecting and shipping your system.')}
        ${tab(3, 'Web + Automation Unified', 'Your storefront, AI agents, CRM, and billing pipelines are built as one connected engine — and you own 100% of the code and workflows.')}
      </div>

      <div class="why-stage liquid-glass" id="why-stage">
        <div class="why-stage-glow"></div>

        <div class="why-panel is-active" data-why-panel="0">
          <div class="why-panel-top">
            <span class="why-index">01 // FIXED SCOPE</span>
            <span class="why-status-chip"><i class="why-live-dot"></i> LOCKED FLAT</span>
          </div>
          <div class="why-panel-metric"><strong>$0</strong><span>Hidden Overages or Hourly Drift</span></div>
          <div class="why-visual why-vis-scope" aria-hidden="true">
            <div class="scope-compare-row is-muted">
              <span class="scope-row-label">Old Agency</span>
              <div class="scope-bar-track"><div class="scope-bar-fill agency-drift"></div></div>
              <span class="scope-row-tag">Hourly Drift</span>
            </div>
            <div class="scope-compare-row is-cbc">
              <span class="scope-row-label">CBC Sprint</span>
              <div class="scope-bar-track"><div class="scope-bar-fill cbc-locked"></div></div>
              <span class="scope-row-tag">100% Fixed</span>
            </div>
            <div class="scope-milestones">
              <span class="ms-node is-done">✓ Spec</span><span class="ms-line"></span>
              <span class="ms-node is-done">✓ Build</span><span class="ms-line"></span>
              <span class="ms-node is-done">✓ QA</span><span class="ms-line"></span>
              <span class="ms-node is-pulse">● Ship</span>
            </div>
          </div>
        </div>

        <div class="why-panel" data-why-panel="1">
          <div class="why-panel-top">
            <span class="why-index">02 // FAST VELOCITY</span>
            <span class="why-status-chip">6.4× FASTER</span>
          </div>
          <div class="why-panel-metric"><strong>14d</strong><span>Average Sprint From Kickoff to Live</span></div>
          <div class="why-visual why-vis-velocity" aria-hidden="true">
            <div class="velocity-dial">
              <svg viewBox="0 0 180 100" class="velocity-svg">
                <path d="M 20 88 A 70 70 0 0 1 160 88" class="vel-track" />
                <path d="M 20 88 A 70 70 0 0 1 160 88" class="vel-progress" />
              </svg>
              <div class="velocity-readout"><strong>98<span>+</span></strong><small>LIGHTHOUSE SPEED</small></div>
            </div>
          </div>
        </div>

        <div class="why-panel" data-why-panel="2">
          <div class="why-panel-top">
            <span class="why-index">03 // SENIOR DIRECT</span>
            <span class="why-status-chip">&lt; 15m ASYNC</span>
          </div>
          <div class="why-panel-metric"><strong>0</strong><span>Layers of Account Managers Between Us</span></div>
          <div class="why-visual why-vis-direct" aria-hidden="true">
            <div class="direct-Noise">
              <span>Sales</span><s>→</s><span>Account Mgr</span><s>→</s><span>PM</span><s>→</s><span>Junior</span>
            </div>
            <div class="direct-bridge">
              <div class="bridge-node">FOUNDER</div>
              <div class="bridge-beam"><span class="beam-packet"></span></div>
              <div class="bridge-node is-accent">PRINCIPAL ENG</div>
            </div>
          </div>
        </div>

        <div class="why-panel" data-why-panel="3">
          <div class="why-panel-top">
            <span class="why-index">04 // CONNECTED STACK</span>
            <span class="why-status-chip"><i class="why-live-dot"></i> 100% YOURS</span>
          </div>
          <div class="why-panel-metric"><strong>24/7</strong><span>Autonomous Sync Across Your Tools</span></div>
          <div class="why-visual why-vis-stack" aria-hidden="true">
            <div class="stack-hub">
              <div class="hub-pill">Web App</div>
              <div class="hub-wire"><i class="wire-dot d1"></i></div>
              <div class="hub-core">CBC<br /><small>CORE</small></div>
              <div class="hub-wire"><i class="wire-dot d2"></i></div>
              <div class="hub-targets"><span>AI Agent</span><span>CRM &amp; ERP</span><span>Stripe Billing</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

/* ---------------- Pricing grid ---------------- */
interface Pkg {
  tier: string;
  desc: string;
  amount: string;
  term: string;
  note: string;
  features: string[];
  cta: string;
  featured?: boolean;
  id: string;
}

export const packages: Pkg[] = [
  {
    id: 'Simple ($250)',
    tier: 'Simple',
    desc: 'Perfect for new businesses or founders needing a fast, high-converting web presence.',
    amount: '$250',
    term: 'one-time setup',
    note: '5–7 days delivery · 100% ownership',
    features: [
      'Conversion-focused landing page',
      'Mobile-first responsive design',
      'Sub-second speed &amp; technical SEO',
      'Lead capture form + email alerts',
      'Basic analytics &amp; pixel setup',
      '2 rounds of design revisions',
    ],
    cta: 'Get Started →',
  },
  {
    id: 'Gold ($350)',
    tier: 'Gold',
    desc: 'Most popular. Multi-page custom website wired with automated lead &amp; booking flows.',
    amount: '$350',
    term: 'one-time setup',
    note: '7–10 days delivery · CRM sync included',
    features: [
      'Up to 5-page custom website build',
      'Interactive animations &amp; custom UI',
      'Calendar booking + CRM webhook sync',
      'On-page SEO &amp; schema markup',
      'Automated Slack / WhatsApp lead alerts',
      '3 rounds of revisions + launch QA',
    ],
    cta: 'Get Started →',
    featured: true,
  },
  {
    id: 'Premium ($450)',
    tier: 'Premium',
    desc: 'For scaling teams ready for a full web platform paired with AI &amp; workflow automation.',
    amount: '$450',
    term: 'one-time setup',
    note: '10–14 days delivery · AI &amp; ops automation',
    features: [
      'Up to 10-page custom site or storefront',
      'AI chatbot / automated lead qualification',
      'n8n / Zapier multi-step workflow setup',
      'Stripe / payment &amp; invoice integration',
      'Advanced SEO + Core Web Vitals 98+',
      '14-day post-launch priority support',
    ],
    cta: 'Get Started →',
  },
  {
    id: 'Custom Package',
    tier: 'Custom',
    desc: 'For SaaS products, custom web apps, multi-system API bridges, and enterprise portals.',
    amount: 'Custom',
    term: 'tailored scope',
    note: 'Dedicated senior squad · milestone billing',
    features: [
      'Full-stack web apps &amp; client portals',
      'Custom REST / GraphQL API middleware',
      'Autonomous multi-agent AI pipelines',
      'Database, ERP &amp; cloud architecture',
      'Security hardening &amp; observability',
      'Direct weekly engineering syncs',
    ],
    cta: 'Request Custom Quote →',
  },
];

export function renderPricingGrid(ctaHref: (pkgId: string) => string): string {
  const cards = packages
    .map(
      (p) => `
      <article class="pricing-card liquid-glass${p.featured ? ' is-featured' : ''}" data-tilt-card>
        ${p.featured ? '<div class="pricing-popular-badge">MOST POPULAR</div>' : ''}
        <div class="pricing-card-glow"></div>
        <div class="pricing-card-body">
          <h3 class="pricing-tier">${p.tier}</h3>
          <p class="pricing-desc">${p.desc}</p>
          <div class="pricing-price-block">
            <div class="pricing-amount-row">
              <span class="pricing-amount">${p.amount}</span>
              <span class="pricing-term">${p.term}</span>
            </div>
            <div class="pricing-subnote">${p.note}</div>
          </div>
          <ul class="pricing-features">
            ${p.features.map((f) => `<li><span class="p-check" aria-hidden="true"></span>${f}</li>`).join('')}
          </ul>
        </div>
        <a href="${ctaHref(p.id)}" class="btn ${p.featured ? 'btn-primary' : 'btn-ghost'} pricing-cta" data-package="${p.id}">${p.cta}</a>
      </article>`
    )
    .join('');
  return `<div class="pricing-grid" id="pricing-grid">${cards}</div>`;
}

/* ---------------- Contact form box ---------------- */
export function renderContactBox(title = 'Ship', accent = 'Faster', tail = 'Without Drag.'): string {
  return `
    <div class="cta-box liquid-glass" data-blur-reveal>
      <div>
        <div class="swiss-tag"><span class="pulse-dot"></span><span>CONTACT US</span></div>
        <h2 class="section-heading">${title} <span class="neo-serif">${accent}</span><br />${tail}</h2>
        <p class="section-sub">
          Choose the services you need and share a short brief. We respond within 24 hours
          with a clear architectural plan and fixed-scope estimate.
        </p>
        <div class="contact-meta-list">
          <div><strong>Email</strong><span>hello@cbcstudio.co</span></div>
          <div><strong>Response</strong><span>Under 24 Hours</span></div>
          <div><strong>Delivery</strong><span>Global Remote Sprints</span></div>
        </div>
      </div>

      <form class="scope-form" id="scope-form">
        <div>
          <div class="bento-label">CAPABILITIES</div>
          <div class="scope-pills">
            <button type="button" class="scope-chip active" data-service="Web Engineering">Web Engineering</button>
            <button type="button" class="scope-chip" data-service="Workflow Automation">Workflow Automation</button>
            <button type="button" class="scope-chip" data-service="API Integration">API Integration</button>
            <button type="button" class="scope-chip" data-service="Web App / Portal">Web App / Portal</button>
          </div>
        </div>
        <input type="text" class="form-input" id="scope-name" placeholder="Your name" />
        <input type="email" class="form-input" id="scope-email" placeholder="Work email" required />
        <textarea class="form-input" id="scope-brief" rows="4" placeholder="What should CBC build or automate?" required></textarea>
        <button type="submit" class="btn btn-primary magnetic">Request Fixed-Scope Plan →</button>
        <div class="form-feedback" id="form-feedback" aria-live="polite"></div>
      </form>
    </div>`;
}

/* ---------------- Pre-footer CTA ---------------- */
export function renderPrefooter(): string {
  return `
    <section class="section prefooter-cta-section">
      <div class="container">
        <div class="prefooter-cta liquid-glass" data-blur-reveal>
          <div class="swiss-tag"><span class="pulse-dot"></span><span>READY TO LAUNCH</span></div>
          <h2 class="section-heading">Turn Your Website Into an<br /><span class="neo-serif">Autonomous Growth Engine.</span></h2>
          <p class="section-sub">
            One accountable engineering team for web architecture, AI workflows, and cloud
            operations — delivered on fixed milestones with 100% ownership.
          </p>
          <div class="hero-cta-row" style="margin-top: 28px; margin-bottom: 0;">
            <a href="/contact.html" class="btn btn-primary magnetic">Book a Discovery Call →</a>
            <a href="/pricing.html" class="btn btn-ghost magnetic">View Pricing</a>
          </div>
          <div class="prefooter-trust">
            <span>Fixed-Scope Pricing</span><span>·</span><span>14-Day Avg Sprint</span><span>·</span><span>24h Response SLA</span>
          </div>
        </div>
      </div>
    </section>`;
}

/* ---------------- Footer ---------------- */
export function renderFooter(): string {
  const link = (s: Service) => `<li><a href="/services.html#svc-${s.id}">${s.name}</a></li>`;
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div class="footer-col-title">About CBC</div>
            <p class="footer-about">
              CBC is a dedicated Web Engineering &amp; Automation Studio helping modern teams
              replace manual friction with sub-second websites, autonomous workflows, and reliable
              cloud infrastructure.
            </p>
            <div class="footer-contact">
              <a href="mailto:hello@cbcstudio.co">hello@cbcstudio.co</a>
              <span>Mon–Fri · Global Remote Delivery</span>
            </div>
          </div>
          <div class="footer-col">
            <div class="footer-col-title">Build &amp; Grow</div>
            <ul class="footer-list">${services.filter((s) => s.group === 'build').map(link).join('')}</ul>
          </div>
          <div class="footer-col">
            <div class="footer-col-title">Run &amp; Protect</div>
            <ul class="footer-list">${services.filter((s) => s.group === 'run').map(link).join('')}</ul>
          </div>
          <div class="footer-col">
            <div class="footer-col-title">Studio</div>
            <ul class="footer-list">
              <li><a href="/">Home</a></li>
              <li><a href="/services.html">Services</a></li>
              <li><a href="/about.html">About Us</a></li>
              <li><a href="/why-us.html">Why Us</a></li>
              <li><a href="/pricing.html">Pricing</a></li>
              <li><a href="/contact.html">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-center-brand">
          <div class="footer-wordmark-static">CBC.</div>
          <p class="footer-tagline">Web Engineering &amp; Autonomous Systems Studio</p>
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} CBC STUDIO. ALL RIGHTS RESERVED.</span>
          <span>FIXED-SCOPE ENGINEERING · 100% CODE OWNERSHIP</span>
        </div>
      </div>
    </footer>`;
}

/* FAQ (native details/summary accordion) */
export function renderFaq(items: Array<{ q: string; a: string }>): string {
  return `
    <div class="faq-stack" data-blur-reveal>
      ${items
        .map(
          (it, i) => `
        <details class="faq-row liquid-glass"${i === 0 ? ' open' : ''}>
          <summary><span>${it.q}</span><i aria-hidden="true">+</i></summary>
          <p>${it.a}</p>
        </details>`
        )
        .join('')}
    </div>`;
}
