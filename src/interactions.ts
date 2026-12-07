import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { PageKey } from './shared.ts';
import { initPageBackground, notifyBackgroundTheme } from './backgrounds.ts';

gsap.registerPlugin(ScrollTrigger);

export function initInteractions(page: PageKey = 'home'): void {
  const lenis = initLenisAndGsap();
  initThemeToggle();
  initPageBackground(page);
  initCustomCursor();
  initMagneticButtons();
  initSpotlightCards();
  initWhyUsShowcase();
  initGsapScrollAnimations();
  initCounters();
  initPricingInteractions();
  initServicesFilter();
  initScopeForm();
  initMobileNav(lenis);
}

/* 1. Lenis Inertial Smooth Scroll Synced with GSAP ScrollTrigger */
function initLenisAndGsap(): Lenis {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  const navbar = document.getElementById('navbar');
  const syncNavbarState = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  lenis.on('scroll', () => {
    ScrollTrigger.update();
    syncNavbarState();
  });
  window.addEventListener('scroll', syncNavbarState, { passive: true });
  syncNavbarState();

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const el = document.querySelector(targetId);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -64 });
      }
    });
  });

  // Scroll smoothly to hash target on multi-page navigation (e.g. /services.html#svc-ai-automation)
  if (window.location.hash) {
    const hashEl = document.querySelector(window.location.hash);
    if (hashEl) {
      window.setTimeout(() => {
        lenis.scrollTo(hashEl as HTMLElement, { offset: -88 });
      }, 150);
    }
  }

  return lenis;
}

/* 2. Draggable Top-Right Hanging Lamp Pull-Cord Theme Switch (Persisted Across Pages) */
function initThemeToggle(): void {
  const widget = document.getElementById('lamp-widget');
  const wire = document.getElementById('lamp-wire');
  const knob = document.getElementById('lamp-knob');
  if (!widget || !wire || !knob) return;

  const baseWireHeight = 52;
  const triggerThreshold = 30;
  const maxPull = 68;

  const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('cbc-theme', next);
    } catch {
      /* ignore storage restrictions */
    }
    notifyBackgroundTheme(next === 'light');
  };

  let dragging = false;
  let startY = 0;
  let startX = 0;
  let currentPull = 0;
  let hasTriggered = false;
  let moved = false;

  const setCord = (pullY: number, swayX = 0) => {
    wire.style.height = `${baseWireHeight + pullY}px`;
    wire.style.transform = `rotate(${(-swayX * 0.35).toFixed(2)}deg)`;
    knob.style.transform = `translate3d(${swayX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0)`;
  };

  const snapBack = () => {
    const state = { y: currentPull, x: 0 };
    gsap.to(state, {
      y: 0,
      x: 0,
      duration: 0.72,
      ease: 'elastic.out(1.25, 0.38)',
      onUpdate: () => setCord(state.y, state.x),
    });
    currentPull = 0;
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return;
    const dy = e.clientY - startY;
    const dx = e.clientX - startX;
    if (Math.abs(dy) > 4 || Math.abs(dx) > 4) moved = true;

    currentPull = Math.max(0, Math.min(maxPull, dy));
    const clampedSway = Math.max(-18, Math.min(18, dx * 0.4));
    setCord(currentPull, clampedSway);

    if (currentPull >= triggerThreshold && !hasTriggered) {
      hasTriggered = true;
      toggleTheme();
      widget.classList.add('is-triggered');
      window.setTimeout(() => widget.classList.remove('is-triggered'), 450);
    }
  };

  const onPointerUp = () => {
    if (!dragging) return;
    dragging = false;
    widget.classList.remove('is-dragging');
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);

    if (!moved && !hasTriggered) {
      const tug = { y: 0 };
      gsap.to(tug, {
        y: triggerThreshold + 6,
        duration: 0.16,
        ease: 'power2.out',
        onUpdate: () => setCord(tug.y, 0),
        onComplete: () => {
          toggleTheme();
          currentPull = tug.y;
          snapBack();
        },
      });
    } else {
      snapBack();
    }
  };

  knob.addEventListener('pointerdown', (e: PointerEvent) => {
    e.preventDefault();
    dragging = true;
    hasTriggered = false;
    moved = false;
    startY = e.clientY;
    startX = e.clientX;
    widget.classList.add('is-dragging');
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  });

  widget.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleTheme();
    }
  });
}

/* 3. GSAP ScrollTrigger: Scroll Progress & Blur Reveals */
function initGsapScrollAnimations(): void {
  const progress = document.getElementById('scroll-progress');
  if (progress) {
    gsap.to(progress, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.15,
      },
    });
  }

  Array.from(document.querySelectorAll<HTMLElement>('[data-blur-reveal]')).forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 36, filter: 'blur(10px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.88,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });
}

/* 4. Custom Kinetic Cursor */
function initCustomCursor(): void {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mx = -100;
  let my = -100;
  let rx = -100;
  let ry = -100;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.opacity = '1';
    ring.style.opacity = '1';
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
  });

  const loop = () => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  };
  loop();

  document.addEventListener('mouseover', (e) => {
    const t = e.target as HTMLElement | null;
    if (t?.closest('a, button, summary, input, textarea, .lamp-knob')) {
      ring.classList.add('is-hovering');
    }
  });
  document.addEventListener('mouseout', (e) => {
    const t = e.target as HTMLElement | null;
    if (t?.closest('a, button, summary, input, textarea, .lamp-knob')) {
      ring.classList.remove('is-hovering');
    }
  });
}

/* 5. Magnetic Buttons */
function initMagneticButtons(): void {
  Array.from(document.querySelectorAll<HTMLElement>('.magnetic')).forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${
        (e.clientY - r.top - r.height / 2) * 0.22
      }px, 0)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/* 6. Spotlight Hover Glow */
function initSpotlightCards(): void {
  Array.from(document.querySelectorAll<HTMLElement>('.spotlight-card')).forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* 7. Interactive Split Spotlight Showcase (Why Us) + 3D Card Tilt (Pricing) */
function initWhyUsShowcase(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.why-tab'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('.why-panel'));
  const stage = document.getElementById('why-stage');

  if (tabs.length > 0 && panels.length > 0) {
    let activeIdx = 0;
    let timerId: number | null = null;

    const activate = (idx: number) => {
      activeIdx = idx;
      tabs.forEach((t, i) => {
        const isOn = i === idx;
        t.classList.toggle('is-active', isOn);
        t.setAttribute('aria-selected', String(isOn));
      });

      panels.forEach((p, i) => {
        const isOn = i === idx;
        if (isOn) {
          p.classList.add('is-active');
          gsap.fromTo(
            p,
            { opacity: 0, y: 18, filter: 'blur(8px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.48, ease: 'power3.out', overwrite: 'auto' }
          );
        } else {
          p.classList.remove('is-active');
        }
      });
    };

    const startAuto = () => {
      if (timerId !== null) window.clearInterval(timerId);
      timerId = window.setInterval(() => {
        activate((activeIdx + 1) % tabs.length);
      }, 5200);
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        activate(idx);
        startAuto();
      });
    });

    stage?.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      stage.style.setProperty('--mx', `${e.clientX - r.left}px`);
      stage.style.setProperty('--my', `${e.clientY - r.top}px`);
    });

    startAuto();
  }

  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt-card]'));
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      const rx = (y / r.height - 0.5) * -6;
      const ry = (x / r.width - 0.5) * 6;
      gsap.to(card, {
        rotateX: rx,
        rotateY: ry,
        y: -5,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.6)',
        overwrite: 'auto',
      });
    });
  });
}

/* 8. Metric Count-Up */
function initCounters(): void {
  Array.from(document.querySelectorAll<HTMLElement>('[data-count]')).forEach((el) => {
    const target = Number(el.dataset.count || 0);
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / 1100, 1);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* 9. Pricing Package Selection & Stagger Reveal */
function initPricingInteractions(): void {
  const pricingCards = Array.from(document.querySelectorAll<HTMLElement>('.pricing-card'));
  if (pricingCards.length > 0) {
    gsap.fromTo(
      pricingCards,
      { opacity: 0, y: 44, filter: 'blur(10px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#pricing-grid',
          start: 'top 85%',
          once: true,
        },
      }
    );
  }

  const ctas = Array.from(document.querySelectorAll<HTMLAnchorElement>('.pricing-cta'));
  const brief = document.getElementById('scope-brief') as HTMLTextAreaElement | null;
  ctas.forEach((cta) => {
    cta.addEventListener('click', () => {
      const pkg = cta.dataset.package;
      if (pkg && brief && !brief.value.includes(pkg)) {
        brief.value = `Package: ${pkg} — ${brief.value}`.trim();
      }
    });
  });
}

/* 10. Services Page Category Filter */
function initServicesFilter(): void {
  const btns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-svc-filter]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.svc-detail-card'));
  if (btns.length === 0 || cards.length === 0) return;

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.svcFilter || 'all';
      btns.forEach((b) => b.classList.toggle('is-active', b === btn));

      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.group === filter;
        card.style.display = show ? '' : 'none';
      });
      ScrollTrigger.refresh();
    });
  });
}

/* 11. Scope / Contact Request Form (with URL query prefill) */
function initScopeForm(): void {
  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('.scope-chip'));
  const form = document.getElementById('scope-form') as HTMLFormElement | null;
  const feedback = document.getElementById('form-feedback');
  const brief = document.getElementById('scope-brief') as HTMLTextAreaElement | null;

  chips.forEach((chip) => chip.addEventListener('click', () => chip.classList.toggle('active')));

  // Prefill from ?package=... or ?service=... when arriving from Pricing or Services page
  if (brief) {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get('package');
    const svc = params.get('service');
    if (pkg && !brief.value) {
      brief.value = `Selected Package: ${pkg} — `;
    } else if (svc && !brief.value) {
      brief.value = `Interested in: ${svc} — `;
    }
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const selected = chips
      .filter((c) => c.classList.contains('active'))
      .map((c) => c.dataset.service || c.textContent?.trim());
    const email = (document.getElementById('scope-email') as HTMLInputElement | null)?.value;
    if (feedback) {
      feedback.textContent = `✓ Scope queued for ${selected.join(' + ') || 'Custom Sprint'}. Plan will be sent to ${email} within 24h.`;
    }
    form.reset();
  });
}

/* 12. Mobile Nav */
function initMobileNav(lenis: Lenis): void {
  const navbar = document.getElementById('navbar');
  const btn = document.getElementById('mobile-menu-btn');
  if (!navbar || !btn) return;
  btn.addEventListener('click', () => {
    const open = navbar.classList.toggle('menu-open');
    if (open) lenis.stop();
    else lenis.start();
  });
  Array.from(navbar.querySelectorAll('.nav-links a')).forEach((a) =>
    a.addEventListener('click', () => {
      navbar.classList.remove('menu-open');
      lenis.start();
    })
  );
}
