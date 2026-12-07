import type { PageKey } from './shared.ts';

/* ==========================================================================
   CBC — Distinct Living Atmospheric Canvas Backgrounds Per Page
   Each page shares the same calm horizon + atmospheric sky DNA as the homepage,
   while having its own unique sky palette and moving natural/celestial elements.
   ========================================================================== */

let themeHook: ((isLight: boolean) => void) | null = null;

export function notifyBackgroundTheme(isLight: boolean): void {
  themeHook?.(isLight);
}

export function initPageBackground(page: PageKey): void {
  const container = document.getElementById('three-stage');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  container.innerHTML = '';
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let isLight = document.documentElement.getAttribute('data-theme') === 'light';
  let mouseX = 0;
  let mouseY = 0;
  let sx = 0;
  let sy = 0;

  themeHook = (light: boolean) => {
    isLight = light;
  };

  interface Particle {
    x: number;
    y: number;
    r: number;
    vy: number;
    vx: number;
    amp: number;
    freq: number;
    phase: number;
    alpha: number;
    depth: number;
    cIdx: number;
  }

  interface Cloud {
    x: number;
    y: number;
    scale: number;
    speed: number;
    alpha: number;
    puffs: Array<{ ox: number; oy: number; r: number }>;
  }

  interface Glider {
    x: number;
    y: number;
    speed: number;
    amp: number;
    phase: number;
    size: number;
  }

  interface Streak {
    x: number;
    y: number;
    len: number;
    speed: number;
    alpha: number;
    cooldown: number;
  }

  interface Ripple {
    x: number;
    y: number;
    r: number;
    maxR: number;
    alpha: number;
  }

  let particles: Particle[] = [];
  let clouds: Cloud[] = [];
  let gliders: Glider[] = [];
  let streaks: Streak[] = [];
  let ripples: Ripple[] = [];

  const seedScene = () => {
    const pCount =
      page === 'contact'
        ? Math.min(170, Math.max(100, Math.floor((w * h) / 7000)))
        : Math.min(180, Math.max(95, Math.floor((w * h) / 7200)));

    particles = Array.from({ length: pCount }, (_, i) => {
      const depth = Math.random();
      // Services lanterns & About fireflies float UP; others drift/fall or twinkle
      const upward = page === 'services' || page === 'about';
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: page === 'services' ? 2.2 + depth * 4.2 : 1.2 + depth * 2.6,
        vy: upward ? -(0.28 + depth * 0.72) : page === 'contact' ? 4.2 + depth * 4.8 : 0.35 + depth * 0.95,
        vx: page === 'contact' ? -1.1 - depth * 0.8 : -0.2 + Math.random() * 0.45,
        amp: 0.35 + depth * 0.8,
        freq: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + depth * 0.55,
        depth,
        cIdx: i % 5,
      };
    });

    clouds = Array.from({ length: 5 }, (_, i) => ({
      x: (w / 4) * i - 100,
      y: h * (0.13 + (i % 3) * 0.17),
      scale: 0.85 + (i % 3) * 0.35,
      speed: 0.15 + (i % 3) * 0.1,
      alpha: 0.22 + (i % 2) * 0.1,
      puffs: [
        { ox: -56, oy: 12, r: 42 },
        { ox: -18, oy: -12, r: 56 },
        { ox: 34, oy: -4, r: 48 },
        { ox: 72, oy: 14, r: 36 },
        { ox: 6, oy: 16, r: 44 },
      ],
    }));

    gliders = Array.from({ length: 3 }, (_, i) => ({
      x: Math.random() * w,
      y: h * (0.18 + i * 0.16),
      speed: 0.65 + i * 0.25,
      amp: 14 + i * 7,
      phase: i * 2.1,
      size: 8 + i * 2,
    }));

    streaks = Array.from({ length: page === 'why-us' ? 3 : 2 }, (_, i) => ({
      x: w * (0.5 + i * 0.22),
      y: h * (0.06 + i * 0.1),
      len: 80 + i * 30,
      speed: 5.5 + i * 1.8,
      alpha: 0,
      cooldown: 40 + i * 130,
    }));

    ripples = Array.from({ length: 5 }, (_, i) => ({
      x: w * (0.15 + i * 0.18),
      y: h * (0.82 + (i % 2) * 0.08),
      r: i * 18,
      maxR: 75 + (i % 3) * 25,
      alpha: 0.4,
    }));
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = Math.max(window.innerHeight, 1);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedScene();
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const drawWave = (
    baseY: number,
    a1: number,
    a2: number,
    f1: number,
    f2: number,
    spd: number,
    par: number,
    fill: string,
    tick: number
  ) => {
    ctx.beginPath();
    ctx.moveTo(0, h);
    const scrollShift = window.scrollY * (par * 0.014);
    const shiftX = sx * par + scrollShift;
    const shiftY = sy * (par * 0.3);
    for (let x = 0; x <= w + 24; x += 24) {
      const y =
        baseY +
        shiftY +
        Math.sin((x + shiftX) * f1 + tick * spd) * a1 +
        Math.cos((x - shiftX) * f2 - tick * spd * 0.7) * a2;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };

  const drawClouds = (rgbDark: string, rgbLight: string) => {
    const rgb = isLight ? rgbLight : rgbDark;
    for (const c of clouds) {
      c.x += c.speed;
      if (c.x - 160 * c.scale > w) c.x = -170 * c.scale;
      const cx = c.x - sx * (15 * c.scale);
      const cy = c.y - sy * (7 * c.scale);
      ctx.fillStyle = `rgba(${rgb}, ${isLight ? c.alpha * 0.35 : c.alpha})`;
      ctx.beginPath();
      for (const p of c.puffs) {
        const px = cx + p.ox * c.scale;
        const py = cy + p.oy * c.scale;
        ctx.moveTo(px + p.r * c.scale, py);
        ctx.arc(px, py, p.r * c.scale, 0, Math.PI * 2);
      }
      ctx.fill();
    }
  };

  const drawMeteors = (rgb: string) => {
    for (const m of streaks) {
      if (m.cooldown > 0) {
        m.cooldown -= 1;
        continue;
      }
      if (m.alpha <= 0) {
        m.x = w * (0.4 + Math.random() * 0.55);
        m.y = h * (0.04 + Math.random() * 0.24);
        m.alpha = 0.85;
      }
      m.x -= m.speed;
      m.y += m.speed * 0.52;
      m.alpha -= 0.015;
      if (m.alpha <= 0) {
        m.cooldown = 120 + Math.random() * 190;
        continue;
      }
      const g = ctx.createLinearGradient(m.x, m.y, m.x + m.len, m.y - m.len * 0.52);
      g.addColorStop(0, `rgba(${rgb}, ${m.alpha})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x + m.len, m.y - m.len * 0.52);
      ctx.stroke();
    }
  };

  const drawSwallows = (rgb: string, tick: number) => {
    for (const g of gliders) {
      g.x += g.speed;
      if (g.x > w + 40) {
        g.x = -40;
        g.y = h * (0.14 + Math.random() * 0.36);
      }
      const gy = g.y + Math.sin(tick * 1.6 + g.phase) * g.amp;
      const flap = Math.sin(tick * 5.2 + g.phase) * 3.4;
      ctx.save();
      ctx.translate(g.x, gy);
      ctx.strokeStyle = `rgba(${rgb}, ${isLight ? 0.65 : 0.8})`;
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-g.size, -flap);
      ctx.quadraticCurveTo(-g.size * 0.35, -g.size * 0.45, 0, 0);
      ctx.quadraticCurveTo(g.size * 0.35, -g.size * 0.45, g.size, -flap);
      ctx.stroke();
      ctx.restore();
    }
  };

  let tick = 0;

  const render = () => {
    tick += 0.016;
    sx += (mouseX - sx) * 0.04;
    sy += (mouseY - sy) * 0.04;
    ctx.clearRect(0, 0, w, h);

    // Shared Nordic Pine-Teal Twilight horizon wave colors across all pages
    const w1 = isLight ? 'rgba(15,118,110,0.13)' : 'rgba(24,58,53,0.55)';
    const w2 = isLight ? 'rgba(217,119,6,0.12)' : 'rgba(34,76,68,0.65)';
    const w3 = isLight ? 'rgba(16,185,129,0.14)' : 'rgba(48,96,84,0.72)';

    if (page === 'home') {
      // HOME: Nordic Pine-Teal Twilight + Sun Orb + Shooting Stars + Snow + Swallows
      const ox = w * 0.68 - sx * 18;
      const oy = h * 0.25 - sy * 12;
      const pulse = 1 + Math.sin(tick * 1.1) * 0.06;
      const halo = ctx.createRadialGradient(ox, oy, 14, ox, oy, 180 * pulse);
      halo.addColorStop(0, `rgba(253, 230, 138, ${isLight ? 0.34 : 0.42})`);
      halo.addColorStop(0.4, `rgba(245, 158, 11, ${isLight ? 0.14 : 0.18})`);
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(ox, oy, 180 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(254, 243, 199, ${isLight ? 0.68 : 0.86})`;
      ctx.beginPath();
      ctx.arc(ox, oy, 32, 0, Math.PI * 2);
      ctx.fill();

      drawMeteors('253, 230, 138');
      drawClouds('45, 92, 86', '15, 118, 110');
      drawSwallows(isLight ? '15, 118, 110' : '253, 230, 138', tick);

      drawWave(h * 0.79, 26, 14, 0.0032, 0.0068, 0.38, 14, w1, tick);
      drawWave(h * 0.85, 22, 11, 0.0044, 0.0085, 0.52, 24, w2, tick);
      drawWave(h * 0.91, 16, 9, 0.0056, 0.0105, 0.68, 36, w3, tick);

      const pal = isLight
        ? ['15,118,110', '217,119,6', '225,29,72', '16,185,129', '51,65,85']
        : ['255,255,255', '253,230,138', '110,231,183', '251,146,60', '255,255,255'];
      for (const f of particles) {
        f.y += f.vy;
        f.x += f.vx + sx * 0.5 * (0.35 + f.depth) + Math.sin(tick * 60 * f.freq + f.phase) * f.amp;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 10) f.x = -10;
        if (f.x < -10) f.x = w + 10;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal[f.cIdx]}, ${f.alpha})`;
        ctx.fill();
      }
    } else if (page === 'services') {
      // SERVICES: Same Pine-Teal Theme + Rising Glowing Sky Lanterns + Ringed Sun
      const ox = w * 0.76 - sx * 16;
      const oy = h * 0.24 - sy * 10;
      const halo = ctx.createRadialGradient(ox, oy, 10, ox, oy, 185);
      halo.addColorStop(0, `rgba(253, 230, 138, ${isLight ? 0.3 : 0.38})`);
      halo.addColorStop(0.5, `rgba(245, 158, 11, ${isLight ? 0.12 : 0.16})`);
      halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(ox, oy, 185, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(253, 230, 138, ${isLight ? 0.55 : 0.72})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ox, oy, 36 + Math.sin(tick) * 2, 0, Math.PI * 2);
      ctx.stroke();

      drawClouds('45, 92, 86', '15, 118, 110');

      for (const f of particles) {
        f.y += f.vy;
        f.x += Math.sin(tick * 1.1 + f.phase) * f.amp * 0.7 + sx * 0.35;
        if (f.y < -16) { f.y = h + 16; f.x = Math.random() * w; }
        const flicker = 0.78 + Math.sin(tick * 5 + f.phase) * 0.22;
        const glow = ctx.createRadialGradient(f.x, f.y, 0.5, f.x, f.y, f.r * 3.1);
        glow.addColorStop(0, `rgba(254, 243, 199, ${f.alpha * flicker})`);
        glow.addColorStop(0.45, `rgba(110, 231, 183, ${f.alpha * 0.42 * flicker})`);
        glow.addColorStop(1, 'rgba(110, 231, 183, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 3.1, 0, Math.PI * 2);
        ctx.fill();
      }

      drawWave(h * 0.78, 30, 12, 0.0028, 0.006, 0.3, 14, w1, tick);
      drawWave(h * 0.85, 24, 10, 0.004, 0.0075, 0.45, 24, w2, tick);
      drawWave(h * 0.91, 16, 8, 0.0052, 0.009, 0.6, 36, w3, tick);
    } else if (page === 'about') {
      // ABOUT US: Same Pine-Teal Theme + Boreal Aurora Ribbons + Floating Fireflies
      for (let b = 0; b < 3; b++) {
        ctx.save();
        ctx.beginPath();
        const base = h * (0.18 + b * 0.09);
        ctx.moveTo(0, base);
        for (let x = 0; x <= w + 30; x += 30) {
          const y =
            base +
            Math.sin(x * 0.0035 + tick * (0.55 + b * 0.15) + b) * 34 +
            Math.cos(x * 0.007 - tick * 0.4) * 16;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, base + 95);
        ctx.lineTo(0, base + 95);
        ctx.closePath();
        const ag = ctx.createLinearGradient(0, base - 40, 0, base + 95);
        const col = b === 0 ? '52, 211, 153' : b === 1 ? '253, 230, 138' : '45, 212, 191';
        ag.addColorStop(0, 'rgba(52, 211, 153, 0)');
        ag.addColorStop(0.45, `rgba(${col}, ${isLight ? 0.12 : 0.16})`);
        ag.addColorStop(1, `rgba(${col}, 0)`);
        ctx.fillStyle = ag;
        ctx.fill();
        ctx.restore();
      }

      drawClouds('45, 92, 86', '15, 118, 110');
      drawSwallows(isLight ? '15, 118, 110' : '167, 243, 208', tick);

      for (const f of particles) {
        f.y += f.vy * 0.65;
        f.x += Math.cos(tick * 1.4 + f.phase) * f.amp + sx * 0.4;
        if (f.y < -10) { f.y = h + 10; f.x = Math.random() * w; }
        const pulse = 0.4 + (Math.sin(tick * 3.2 + f.phase) + 1) * 0.3;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.95, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(15, 118, 110, ${pulse * 0.65})` : `rgba(253, 230, 138, ${pulse})`;
        ctx.fill();
      }

      drawWave(h * 0.8, 28, 15, 0.0034, 0.007, 0.34, 15, w1, tick);
      drawWave(h * 0.86, 20, 11, 0.0046, 0.0085, 0.48, 26, w2, tick);
      drawWave(h * 0.92, 14, 8, 0.0058, 0.01, 0.62, 36, w3, tick);
    } else if (page === 'why-us') {
      // WHY US: Same Pine-Teal Theme + Solar Eclipse Corona + Connected Star Constellations
      const ox = w * 0.75 - sx * 16;
      const oy = h * 0.24 - sy * 12;
      const corona = ctx.createRadialGradient(ox, oy, 26, ox, oy, 165);
      corona.addColorStop(0, `rgba(253, 230, 138, ${isLight ? 0.38 : 0.5})`);
      corona.addColorStop(0.35, `rgba(245, 158, 11, ${isLight ? 0.14 : 0.18})`);
      corona.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(ox, oy, 165, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isLight ? '#e4f0ec' : '#0f201f';
      ctx.beginPath();
      ctx.arc(ox, oy, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(tick * 0.22);
      ctx.strokeStyle = `rgba(253, 230, 138, ${isLight ? 0.45 : 0.52})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 58, 20, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      drawMeteors('253, 230, 138');
      drawClouds('45, 92, 86', '15, 118, 110');

      const sub = particles.slice(0, 65);
      for (let i = 0; i < sub.length; i++) {
        const a = sub[i];
        a.x += a.vx * 0.5;
        a.y += Math.sin(tick + a.phase) * 0.22;
        if (a.x > w + 10) a.x = -10;
        if (a.x < -10) a.x = w + 10;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(15,118,110,${a.alpha * 0.65})` : `rgba(254,243,199,${a.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < sub.length; j++) {
          const b = sub[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = dx * dx + dy * dy;
          if (d < 9500) {
            ctx.strokeStyle = isLight ? 'rgba(15,118,110,0.09)' : 'rgba(110,231,183,0.11)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      drawWave(h * 0.8, 24, 12, 0.003, 0.0065, 0.34, 14, w1, tick);
      drawWave(h * 0.86, 19, 10, 0.0044, 0.0082, 0.48, 24, w2, tick);
      drawWave(h * 0.92, 14, 8, 0.0056, 0.0098, 0.64, 34, w3, tick);
    } else if (page === 'pricing') {
      // PRICING: Same Pine-Teal Theme + Horizon Glow + 4-Point Diamond Twinkling Shimmers
      const sunGrad = ctx.createRadialGradient(w * 0.5, h * 0.88, 20, w * 0.5, h * 0.88, w * 0.55);
      sunGrad.addColorStop(0, `rgba(253, 230, 138, ${isLight ? 0.22 : 0.24})`);
      sunGrad.addColorStop(0.5, `rgba(52, 211, 153, ${isLight ? 0.09 : 0.11})`);
      sunGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h);

      drawClouds('45, 92, 86', '15, 118, 110');
      drawSwallows(isLight ? '15, 118, 110' : '253, 230, 138', tick);

      for (const f of particles.slice(0, 85)) {
        f.y += f.vy * 0.45;
        f.x += Math.sin(tick + f.phase) * 0.35;
        if (f.y > h + 10) { f.y = -10; f.x = Math.random() * w; }
        const tw = 0.45 + (Math.sin(tick * 3.5 + f.phase) + 1) * 0.27;
        const s = f.r * 1.45;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.fillStyle = isLight ? `rgba(15, 118, 110, ${tw * 0.65})` : `rgba(253, 230, 138, ${tw})`;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.quadraticCurveTo(0, 0, s, 0);
        ctx.quadraticCurveTo(0, 0, 0, s);
        ctx.quadraticCurveTo(0, 0, -s, 0);
        ctx.quadraticCurveTo(0, 0, 0, -s);
        ctx.fill();
        ctx.restore();
      }

      drawWave(h * 0.8, 24, 12, 0.003, 0.0064, 0.35, 14, w1, tick);
      drawWave(h * 0.86, 18, 10, 0.0042, 0.008, 0.5, 24, w2, tick);
      drawWave(h * 0.92, 14, 7, 0.0055, 0.0096, 0.65, 34, w3, tick);
    } else {
      // CONTACT US: Same Pine-Teal Theme + Gentle Diagonal Rain Streaks + Water Ripples
      drawClouds('45, 92, 86', '15, 118, 110');

      ctx.lineWidth = 1.15;
      for (const f of particles) {
        f.y += f.vy;
        f.x += f.vx + sx * 0.4;
        if (f.y > h + 18) {
          f.y = -18;
          f.x = Math.random() * (w + 120);
        }
        if (f.x < -30) f.x = w + 30;
        const len = 10 + f.depth * 14;
        ctx.strokeStyle = isLight
          ? `rgba(15, 118, 110, ${f.alpha * 0.42})`
          : `rgba(167, 243, 208, ${f.alpha * 0.46})`;
        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.lineTo(f.x - len * 0.22, f.y + len);
        ctx.stroke();
      }

      drawWave(h * 0.79, 24, 12, 0.0034, 0.007, 0.42, 14, w1, tick);
      drawWave(h * 0.85, 20, 10, 0.0046, 0.0086, 0.58, 24, w2, tick);
      drawWave(h * 0.91, 15, 8, 0.0058, 0.0102, 0.74, 34, w3, tick);

      for (const rp of ripples) {
        rp.r += 0.45;
        if (rp.r > rp.maxR) {
          rp.r = 2;
          rp.x = w * (0.1 + Math.random() * 0.8);
          rp.y = h * (0.82 + Math.random() * 0.14);
        }
        const a = (1 - rp.r / rp.maxR) * (isLight ? 0.32 : 0.42);
        ctx.strokeStyle = isLight ? `rgba(15, 118, 110, ${a})` : `rgba(167, 243, 208, ${a})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    requestAnimationFrame(render);
  };

  render();
}
