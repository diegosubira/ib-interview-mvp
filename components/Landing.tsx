'use client';

import { useEffect, useRef, useState } from 'react';


interface LandingProps {
  onEnterTrainer: () => void;
}

// ── Count-up stat ────────────────────────────────────────────────────────────
interface StatConfig {
  target: number;
  prefix: string;
  suffix: string;
  label: string;
  sub: string;
}

const statsConfig: StatConfig[] = [
  { target: 3,   prefix: '+', suffix: 'M', label: 'Visitas totales',       sub: 'across all platforms' },
  { target: 100, prefix: '',  suffix: '%', label: 'Crecimiento orgánico',   sub: 'year over year' },
  { target: 10,  prefix: '+', suffix: 'K', label: 'Universitarios activos', sub: 'en la comunidad' },
];

function StatItem({ stat, delay = 0 }: { stat: StatConfig; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount]   = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf: number;
    const step = (now: number) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * stat.target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    const t = setTimeout(() => { raf = requestAnimationFrame(step); }, delay);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [inView, stat.target, delay]);

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <p className="text-4xl font-bold text-white mb-1 font-mono">
        {stat.prefix}{count}{stat.suffix}
      </p>
      <p className="text-sm font-medium text-slate-300">{stat.label}</p>
      <p className="text-xs text-slate-500 mt-0.5">{stat.sub}</p>
    </div>
  );
}

// ── Scroll-reveal hook ───────────────────────────────────────────────────────
function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref     = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

// ── University scroller ──────────────────────────────────────────────────────
const universities = [
  { src: '/logo-cunef-universidad-1272515f-17b3-4169-8bf6-ef63bfffe920.png', alt: 'CUNEF Universidad',      h: 52 },
  { src: '/Logo-positivo.png',                                                alt: 'IE University',          h: 44 },
  { src: '/UPFt_rgb.png',                                                     alt: 'UPF Barcelona',          h: 48 },
  { src: '/Acrónimo_y_nombre_de_la_UC3M.svg.png',                            alt: 'UC3M',                   h: 54 },
  { src: '/deusto-1.png',                                                     alt: 'Universidad de Deusto',  h: 48 },
];

function UniversityScroller() {
  // 4 sets — animate -25% (one set) so there's always content covering the viewport
  const logos = [...universities, ...universities, ...universities, ...universities];

  return (
    <section className="bg-biz-navy py-12 overflow-hidden">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-10">
        Talento presente en
      </p>

      {/* Fade edges mask */}
      <div
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}
      >
        <div className="flex animate-marquee gap-24 items-center w-max">
          {logos.map((u, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={u.src}
              alt={u.alt}
              style={{ height: u.h, width: 'auto', flexShrink: 0 }}
              className="grayscale opacity-50 hover:grayscale-0 hover:opacity-95 transition-all duration-300 cursor-default object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Main Landing ─────────────────────────────────────────────────────────────
export default function Landing({ onEnterTrainer }: LandingProps) {
  const { ref: modulesRef, visible: modulesVisible } = useReveal();

  const modules = [
    { title: 'Question Bank',   desc: '28 preguntas técnicas en Accounting, Valuation, M&A y LBO',          badge: '4 topics' },
    { title: 'Mock Test',       desc: '12 preguntas de opción múltiple con temporizador y puntuación',       badge: '90s / Q'  },
    { title: 'Concept Library', desc: '28 términos financieros clave con definiciones profesionales',         badge: '28 terms' },
    { title: 'Case Studies',    desc: 'LBO, M&A accretion/dilution y Stock Pitch con soluciones completas', badge: '3 cases'  },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950">

      {/* ── HERO ── dark navy mesh gradient ─────────────────────────── */}
      <section className="hero-bg min-h-[520px]">
        <div className="relative z-10 max-w-5xl mx-auto px-8 pt-24 pb-20">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-biz-yellow mb-6">
            Bizpulse · Finance Talent Network
          </span>

          <h1 className="text-5xl sm:text-6xl font-bold text-white leading-[1.1] mb-6">
            The Pulse of<br />
            <span className="text-biz-yellow">Tomorrow&apos;s</span> Talent
          </h1>

          <p className="text-lg text-slate-400 max-w-lg leading-relaxed mb-10">
            Donde el talento financiero universitario se encuentra con la industria.
            Prepárate, conéctate y entra al mercado.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onEnterTrainer}
              className="bg-biz-yellow text-biz-navy text-sm font-bold uppercase tracking-wider px-7 py-3 rounded-lg hover:brightness-95 cursor-pointer"
            >
              Abrir IB Trainer →
            </button>
            <a
              href="https://www.linkedin.com/company/biz-pulse"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 text-white text-sm font-medium px-7 py-3 rounded-lg hover:border-biz-yellow cursor-pointer"
            >
              Síguenos en LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* ── STATS (count-up) ─────────────────────────────────────────── */}
      <section className="bg-biz-navy py-14">
        <div className="max-w-5xl mx-auto px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-10 text-center">
            Insights de nuestra comunidad
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {statsConfig.map((s, i) => (
              <StatItem key={s.label} stat={s} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* ── UNIVERSITY SCROLLER ──────────────────────────────────────── */}
      <UniversityScroller />

      {/* ── NEWSLETTER CTA ───────────────────────────────────────────── */}
      <section className="bg-slate-900 py-16 px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-biz-yellow mb-4 block">
            Comunidad
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight">
            Únete a nuestra comunidad de<br />
            <span className="text-biz-yellow">+10K universitarios</span> y profesionales
          </h2>
          <p className="text-slate-400 text-sm mt-3 mb-8">
            Accede a recursos exclusivos, eventos con firmas financieras y la red de talento más activa de Latinoamérica.
          </p>

          <div className="flex items-end gap-3 max-w-sm mx-auto">
            <div className="flex-1">
              <label className="block text-xs text-slate-500 mb-1 text-left">Email</label>
              <input
                type="email"
                placeholder="tu@universidad.edu"
                className="w-full bg-transparent border-0 border-b-2 border-blue-500 text-blue-400 placeholder-blue-900 focus:outline-none text-sm py-2 font-medium"
              />
            </div>
            <a href="https://www.linkedin.com/company/biz-pulse" target="_blank" rel="noopener noreferrer">
              <button className="bg-biz-yellow text-biz-navy text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg hover:brightness-95 cursor-pointer whitespace-nowrap mb-0.5">
                Únete →
              </button>
            </a>
          </div>
          <p className="text-xs text-slate-600 mt-4">Al hacer clic serás redirigido a nuestra página de LinkedIn.</p>
        </div>
      </section>

      {/* ── MODULES PREVIEW (scroll-reveal) ──────────────────────────── */}
      <section ref={modulesRef} className="max-w-5xl mx-auto px-8 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-2">IB Trainer</p>
        <h3 className="text-2xl font-bold text-biz-navy dark:text-white mb-10">
          Todo lo que necesitas para entrar a la industria
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((m, i) => (
            <button
              key={m.title}
              onClick={onEnterTrainer}
              className={`
                reveal ${modulesVisible ? 'in-view' : ''} reveal-d${i + 1}
                group text-left bg-white dark:bg-white/5 dark:backdrop-blur-sm
                border border-slate-200 dark:border-white/10 rounded-xl p-6
                hover:border-biz-yellow cursor-pointer
              `}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-semibold text-biz-navy dark:text-white">{m.title}</h4>
                <span className="text-xs font-semibold text-biz-yellow bg-biz-yellow/10 px-2 py-0.5 rounded-full">
                  {m.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
              <span className="text-xs text-slate-300 group-hover:text-biz-yellow mt-3 block">Abrir →</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 px-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">© 2025 Bizpulse. All rights reserved.</p>
          <a
            href="https://www.linkedin.com/company/biz-pulse"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-400 hover:text-biz-yellow"
          >
            linkedin.com/company/biz-pulse
          </a>
        </div>
      </footer>

    </div>
  );
}
