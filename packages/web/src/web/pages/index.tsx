import { useState, useEffect, useRef } from 'react';
import { Globe, Menu, X, ChevronDown, Monitor, Palette, Share2, Check, Star, ArrowRight, Phone, Mail, MapPin, Instagram, Facebook, ChevronLeft, ChevronRight, Zap, Award, Users, TrendingUp, MessageCircle } from 'lucide-react';
import { translations, Lang } from '../lib/i18n';

// ─── Scroll Reveal Hook ────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  });
}

// ─── Particles ─────────────────────────────────────────────────────────────────
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 6,
    size: 2 + Math.random() * 4,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: '-10px',
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? '#FF6B00' : p.id % 3 === 1 ? '#FFB830' : '#FF8C3A',
            animation: `particle ${p.duration}s ${p.delay}s infinite linear`,
            '--dx': `${(Math.random() - 0.5) * 100}px`,
          } as any}
        />
      ))}
    </div>
  );
}

// ─── Navbar ─────────────────────────────────────────────────────────────────────
function Navbar({ lang, setLang, openQuote }: { lang: Lang; setLang: (l: Lang) => void; openQuote: () => void }) {
  const t = translations[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#services', label: t.services },
    { href: '#about', label: t.about },
    { href: '#portfolio', label: t.portfolio },
    { href: '#testimonials', label: t.testimonials },
    { href: '#contact', label: t.contact },
  ];

  const langs: { code: Lang; label: string }[] = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'navbar-blur' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FF6B00, #FFB830)' }}>
            <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.1rem', color: 'white' }}>DD</span>
          </div>
          <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '0.05em' }} className="text-white group-hover:text-orange-500 transition-colors">
            David Duarte <span style={{ color: '#FF6B00' }}>Creatives</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors px-3 py-2 rounded-lg border border-gray-700 hover:border-orange-500"
            >
              <Globe size={14} />
              {lang.toUpperCase()}
              <ChevronDown size={12} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-12 bg-gray-900 border border-gray-700 rounded-xl overflow-hidden animate-slide-down shadow-2xl">
                {langs.map(l => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                    className={`w-full px-5 py-2.5 text-sm font-medium text-left transition-colors hover:bg-orange-500 hover:text-white ${lang === l.code ? 'text-orange-400 bg-orange-500/10' : 'text-gray-300'}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button onClick={openQuote} className="btn-primary text-sm py-2.5 px-6">
            {t.cta}
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white p-2">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden navbar-blur border-t border-gray-800 py-4 animate-slide-down">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-3">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-base font-medium text-gray-300 hover:text-orange-400 py-2 transition-colors">
                {l.label}
              </a>
            ))}
            <div className="flex gap-2 mt-2">
              {langs.map(l => (
                <button key={l.code} onClick={() => { setLang(l.code); setMobileOpen(false); }}
                  className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors ${lang === l.code ? 'bg-orange-500 border-orange-500 text-white' : 'border-gray-600 text-gray-400 hover:border-orange-400 hover:text-orange-400'}`}>
                  {l.label}
                </button>
              ))}
            </div>
            <button onClick={() => { openQuote(); setMobileOpen(false); }} className="btn-primary text-sm py-3 mt-2">
              {t.cta}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────────
function Hero({ lang, openQuote }: { lang: Lang; openQuote: () => void }) {
  const t = translations[lang].hero;

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grid-overlay" style={{ background: '#0A0A0A' }}>
      <Particles />

      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,184,48,0.08) 0%, transparent 70%)', filter: 'blur(60px)' }} />

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — text */}
          <div className="order-2 lg:order-1">
            <div className="tag-badge animate-fade-in-up mb-6">{t.badge}</div>
            <h1 className="section-title text-white animate-fade-in-up" style={{ animationDelay: '0.1s', fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}>
              {t.headline1}<br />
              <span className="text-gradient">{t.headline2}</span><br />
              {t.headline3}
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mt-6 mb-10 animate-fade-in-up max-w-lg" style={{ animationDelay: '0.2s' }}>
              {t.sub}
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <button onClick={openQuote} className="btn-primary flex items-center gap-2">
                {t.cta1} <ArrowRight size={16} />
              </button>
              <a href="#portfolio" className="btn-outline">
                {t.cta2}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mt-14 pt-10 border-t border-gray-800 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {[
                { val: t.stat1, label: t.stat1l },
                { val: t.stat2, label: t.stat2l },
                { val: t.stat3, label: t.stat3l },
                { val: t.stat4, label: t.stat4l },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-gradient font-bold" style={{ fontFamily: 'Bebas Neue', fontSize: '2.2rem' }}>{s.val}</div>
                  <div className="text-xs text-gray-500 font-medium tracking-widest uppercase mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div className="order-1 lg:order-2 flex justify-center relative animate-fade-in-right" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(135deg, #FF6B00, #FFB830)', padding: '2px', borderRadius: '20px' }}>
                <div className="w-full h-full rounded-2xl" style={{ background: '#0A0A0A' }} />
              </div>
              <img
                src="/david-hero.png"
                alt="David Duarte"
                className="relative rounded-2xl w-full max-w-lg animate-float"
                style={{ boxShadow: '0 30px 80px rgba(255,107,0,0.3)' }}
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-gray-900 border border-gray-700 rounded-2xl px-5 py-3 shadow-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-semibold text-white">Disponible</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="text-xs text-gray-500 tracking-widest uppercase">Scroll</div>
        <ChevronDown size={16} className="text-orange-500" />
      </div>
    </section>
  );
}

// ─── Services ────────────────────────────────────────────────────────────────────
function Services({ lang, openQuote }: { lang: Lang; openQuote: () => void }) {
  const t = translations[lang].services;
  useReveal();

  const cards = [
    { icon: Monitor, data: t.web, color: '#FF6B00', gradient: 'from-orange-500/20 to-transparent' },
    { icon: Palette, data: t.logo, color: '#FFB830', gradient: 'from-yellow-500/20 to-transparent' },
    { icon: Share2, data: t.social, color: '#FF6B00', gradient: 'from-orange-500/20 to-transparent' },
  ];

  return (
    <section id="services" className="py-28 relative" style={{ background: '#0D0D0D' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 reveal">
          <div className="tag-badge mb-5">{t.badge}</div>
          <h2 className="section-title text-white">
            {t.title1} <span className="text-gradient">{t.title2}</span>
          </h2>
          <p className="text-gray-400 mt-4 text-lg max-w-xl mx-auto">{t.sub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className="card-hover reveal group relative rounded-2xl p-8 border"
                style={{
                  background: '#111111',
                  borderColor: '#1E1E1E',
                  animationDelay: `${i * 0.1}s`,
                  transitionDelay: `${i * 0.1}s`,
                }}
              >
                {/* Top accent */}
                <div className="absolute top-0 left-8 right-8 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${card.color}, transparent)` }} />

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:scale-110"
                  style={{ background: `${card.color}15`, border: `1px solid ${card.color}30` }}>
                  <Icon size={28} style={{ color: card.color }} />
                </div>

                <h3 className="text-white text-2xl mb-3" style={{ fontFamily: 'Bebas Neue', letterSpacing: '0.05em' }}>{card.data.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{card.data.desc}</p>

                <ul className="space-y-2 mb-8">
                  {card.data.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check size={14} style={{ color: card.color }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={openQuote}
                  className="w-full py-3 rounded-xl font-semibold text-sm transition-all border group-hover:scale-100"
                  style={{
                    background: 'transparent',
                    borderColor: card.color,
                    color: card.color,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = card.color;
                    (e.currentTarget as HTMLButtonElement).style.color = 'white';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    (e.currentTarget as HTMLButtonElement).style.color = card.color;
                  }}
                >
                  {t.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────────
function About({ lang, openQuote }: { lang: Lang; openQuote: () => void }) {
  const t = translations[lang].about;
  useReveal();

  const skills = [
    { label: t.skill1, icon: Monitor, pct: 95 },
    { label: t.skill2, icon: Palette, pct: 90 },
    { label: t.skill3, icon: Share2, pct: 88 },
    { label: t.skill4, icon: Zap, pct: 98 },
  ];

  return (
    <section id="about" className="py-28 relative overflow-hidden" style={{ background: '#0A0A0A' }}>
      {/* BG decor */}
      <div className="absolute right-0 top-0 w-1/2 h-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at right center, rgba(255,107,0,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — image */}
          <div className="reveal relative flex justify-center">
            <div className="relative">
              <img
                src="/david-hero.png"
                alt="David Duarte"
                className="rounded-2xl w-full max-w-md"
                style={{ boxShadow: '0 30px 80px rgba(255,107,0,0.2)', objectFit: 'cover' }}
              />
              {/* Decorative border */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-orange-500/30 pointer-events-none" />

              {/* Stats card */}
              <div className="absolute -top-6 -right-6 bg-gray-900 border border-orange-500/20 rounded-2xl p-5 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                    <Award size={20} style={{ color: '#FF6B00' }} />
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg" style={{ fontFamily: 'Bebas Neue' }}>3+</div>
                    <div className="text-gray-400 text-xs">{t.skill3}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — text */}
          <div className="reveal">
            <div className="tag-badge mb-5">{t.badge}</div>
            <h2 className="section-title text-white mb-6">
              {t.title1} <span className="text-gradient">{t.title2}</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-5">{t.bio1}</p>
            <p className="text-gray-400 leading-relaxed mb-10">{t.bio2}</p>

            {/* Skills bars */}
            <div className="space-y-5 mb-10">
              {skills.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <Icon size={14} style={{ color: '#FF6B00' }} />
                        {s.label}
                      </div>
                      <span className="text-xs text-orange-400 font-bold">{s.pct}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${s.pct}%`,
                          background: 'linear-gradient(90deg, #FF6B00, #FFB830)',
                          boxShadow: '0 0 10px rgba(255,107,0,0.5)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={openQuote} className="btn-primary flex items-center gap-2">
              {t.cta} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Portfolio ────────────────────────────────────────────────────────────────────
function Portfolio({ lang }: { lang: Lang }) {
  const t = translations[lang].portfolio;
  useReveal();
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<null | typeof t.items[0]>(null);

  const filtered = active === 0
    ? t.items
    : t.items.filter(item => item.cat === t.cat[active]);

  return (
    <section id="portfolio" className="py-28" style={{ background: '#0D0D0D' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="tag-badge mb-5">{t.badge}</div>
          <h2 className="section-title text-white">
            {t.title1} <span className="text-gradient">{t.title2}</span>
          </h2>
          <p className="text-gray-400 mt-4">{t.sub}</p>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 mb-12 reveal flex-wrap">
          {t.cat.map((c, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${active === i ? 'text-white shadow-lg' : 'text-gray-400 border border-gray-700 hover:border-orange-500 hover:text-orange-400'}`}
              style={active === i ? { background: 'linear-gradient(135deg, #FF6B00, #FF8C3A)', boxShadow: '0 4px 20px rgba(255,107,0,0.4)' } : {}}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <div
              key={i}
              className="card-hover reveal group rounded-2xl overflow-hidden border border-gray-800 cursor-pointer"
              style={{ animationDelay: `${i * 0.1}s` }}
              onClick={() => setSelected(item)}
            >
              {/* Thumbnail */}
              <div className="h-52 relative overflow-hidden bg-gray-900">
                <img
                  src={(item as any).img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-3">
                  <span className="text-white font-bold text-sm px-5 py-2.5 rounded-full border border-white/50 hover:bg-white hover:text-black transition-all">
                    {t.cta} →
                  </span>
                  <span className="text-orange-400 font-bold text-sm">{(item as any).result}</span>
                </div>
              </div>

              <div className="p-5" style={{ background: '#111111' }}>
                <span className="text-xs font-semibold text-orange-400 tracking-widest uppercase">{item.tag}</span>
                <h3 className="text-white font-bold text-lg mt-1 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-2">{(item as any).desc}</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-green-400 text-xs font-semibold">{(item as any).result}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-box max-w-2xl" onClick={e => e.stopPropagation()} style={{ padding: 0, overflow: 'hidden' }}>
            <img src={(selected as any).img} alt={selected.title} className="w-full h-64 object-cover" />
            <div className="p-8">
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black transition-colors">
                <X size={16} />
              </button>
              <span className="tag-badge mb-4 block">{selected.tag}</span>
              <h3 className="text-white mb-2" style={{ fontFamily: 'Bebas Neue', fontSize: '2.2rem' }}>{selected.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{(selected as any).desc}</p>
              <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)' }}>
                <TrendingUp size={20} style={{ color: '#FF6B00' }} />
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Resultado</div>
                  <div className="text-orange-400 font-bold">{(selected as any).result}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────────────────
function Testimonials({ lang }: { lang: Lang }) {
  const t = translations[lang].testimonials;
  useReveal();
  const [current, setCurrent] = useState(0);
  const total = t.items.length;

  const prev = () => setCurrent(c => (c - 1 + total) % total);
  const next = () => setCurrent(c => (c + 1) % total);

  return (
    <section id="testimonials" className="py-28 overflow-hidden" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="tag-badge mb-5">{t.badge}</div>
          <h2 className="section-title text-white">
            {t.title1} <span className="text-gradient">{t.title2}</span>
          </h2>
        </div>

        <div className="relative max-w-3xl mx-auto reveal">
          {/* Card */}
          <div className="rounded-2xl p-10 border text-center" style={{ background: '#111111', borderColor: '#1E1E1E', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="#FF6B00" style={{ color: '#FF6B00' }} />
              ))}
            </div>

            {/* Quote */}
            <div className="text-4xl text-orange-500 mb-4" style={{ fontFamily: 'Georgia, serif' }}>"</div>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 italic">
              {t.items[current].text}
            </p>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{ background: 'linear-gradient(135deg, #FF6B00, #FFB830)' }}>
                {t.items[current].name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-white font-bold">{t.items[current].name}</div>
                <div className="text-gray-500 text-sm">{t.items[current].role}</div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:border-orange-500 hover:text-orange-500 transition-all">
              <ChevronLeft size={18} />
            </button>
            {t.items.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className="w-2.5 h-2.5 rounded-full transition-all"
                style={{ background: i === current ? '#FF6B00' : '#333' }}
              />
            ))}
            <button onClick={next} className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:border-orange-500 hover:text-orange-500 transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ──────────────────────────────────────────────────────────────────
function CTABanner({ lang, openQuote }: { lang: Lang; openQuote: () => void }) {
  const t = translations[lang].ctaBanner;
  useReveal();

  return (
    <section className="py-24 relative overflow-hidden reveal">
      {/* Animated gradient background */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(270deg, #FF6B00, #FF8C3A, #FFB830, #FF6B00)',
        backgroundSize: '400% 400%',
        animation: 'bgMove 8s ease infinite',
      }} />
      <div className="absolute inset-0 grid-overlay opacity-10" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="section-title text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
          {t.title1} <br /> {t.title2} <br /> {t.title3}
        </h2>
        <p className="text-orange-100 text-lg mb-10 max-w-xl mx-auto">{t.sub}</p>
        <button
          onClick={openQuote}
          className="flex items-center gap-3 mx-auto bg-black text-white font-bold px-10 py-4 rounded-full text-lg transition-all hover:bg-gray-900 hover:scale-105"
          style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}
        >
          <ArrowRight size={20} />
          {t.cta}
        </button>
        <p className="text-orange-200/70 text-sm mt-5">{t.small}</p>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────────
function Contact({ lang, onSuccess }: { lang: Lang; onSuccess: () => void }) {
  const t = translations[lang].contact;
  useReveal();
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {}
    setSending(false);
    onSuccess();
    setForm({ name: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-28 relative" style={{ background: '#0D0D0D' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="tag-badge mb-5">{t.badge}</div>
          <h2 className="section-title text-white">
            {t.title1} <span className="text-gradient">{t.title2}</span>
          </h2>
          <p className="text-gray-400 mt-4">{t.sub}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Form */}
          <div className="reveal">
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                placeholder={t.name}
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder={t.email}
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
              <select
                value={form.service}
                onChange={e => setForm({ ...form, service: e.target.value })}
                required
                style={{
                  background: '#111111',
                  border: '1px solid #1E1E1E',
                  color: form.service ? 'white' : '#555',
                  borderRadius: '8px',
                  padding: '14px 18px',
                  width: '100%',
                  fontFamily: 'Poppins, sans-serif',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
                <option value="" disabled style={{ color: '#555' }}>{t.service}</option>
                {t.serviceOpts.map((o, i) => <option key={i} value={o} style={{ color: 'white' }}>{o}</option>)}
              </select>
              <textarea
                rows={5}
                placeholder={t.message}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
              />
              <button type="submit" disabled={sending} className="btn-primary w-full flex items-center justify-center gap-2 text-base" style={{ opacity: sending ? 0.7 : 1 }}>
                {sending ? '...' : <>{t.send} <ArrowRight size={18} /></>}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="reveal space-y-8">
            <div>
              <p className="text-gray-500 text-sm font-semibold uppercase tracking-widest mb-6">{t.or}</p>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: t.emailLabel, val: 'davidduartecreatives.com', href: 'mailto:davidduartecreatives.com' },
                  { icon: Phone, label: t.phoneLabel, val: '514-616-5186', href: 'tel:5146165186' },
                  { icon: MapPin, label: t.locationLabel, val: t.location, href: '#' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <a key={i} href={item.href} className="flex items-center gap-5 group p-4 rounded-xl border border-gray-800 hover:border-orange-500/40 transition-all">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-orange-500/10 group-hover:bg-orange-500/20 transition-colors">
                        <Icon size={20} style={{ color: '#FF6B00' }} />
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs uppercase tracking-wider font-semibold">{item.label}</div>
                        <div className="text-white font-medium mt-0.5">{item.val}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Social */}
            <div>
              <div className="flex gap-3 mt-4">
                {[
                  { Icon: Instagram, href: 'https://instagram.com' },
                  { Icon: Facebook, href: 'https://facebook.com' },
                ].map(({ Icon, href }, i) => (
                  <a key={i} href={href} className="w-11 h-11 rounded-xl border border-gray-700 flex items-center justify-center text-gray-400 hover:border-orange-500 hover:text-orange-500 transition-all hover:scale-110">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { Icon: Users, val: '40+', label: lang === 'es' ? 'Clientes Felices' : lang === 'en' ? 'Happy Clients' : 'Clients Heureux' },
                { Icon: TrendingUp, val: '50+', label: lang === 'es' ? 'Proyectos' : lang === 'en' ? 'Projects' : 'Projets' },
              ].map(({ Icon, val, label }, i) => (
                <div key={i} className="p-4 rounded-xl border border-gray-800 text-center">
                  <Icon size={20} style={{ color: '#FF6B00' }} className="mx-auto mb-2" />
                  <div className="text-gradient font-bold text-xl" style={{ fontFamily: 'Bebas Neue' }}>{val}</div>
                  <div className="text-gray-500 text-xs">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────────
function Footer({ lang }: { lang: Lang }) {
  const t = translations[lang].footer;
  const navT = translations[lang].nav;

  return (
    <footer style={{ background: '#060606', borderTop: '1px solid #1E1E1E' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FF6B00, #FFB830)' }}>
                <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.1rem', color: 'white' }}>DD</span>
              </div>
              <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem' }} className="text-white">
                David Duarte <span style={{ color: '#FF6B00' }}>Creatives</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{t.desc}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">{t.links}</h4>
            <div className="space-y-3">
              {[navT.services, navT.about, navT.portfolio, navT.testimonials].map((l, i) => (
                <a key={i} href={`#${['services','about','portfolio','testimonials'][i]}`}
                  className="block text-gray-500 text-sm hover:text-orange-400 transition-colors">{l}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">{t.contact}</h4>
            <div className="space-y-3 text-gray-500 text-sm">
              <div className="flex items-center gap-2"><Mail size={14} style={{ color: '#FF6B00' }} /> davidduartecreatives.com</div>
              <div className="flex items-center gap-2"><Phone size={14} style={{ color: '#FF6B00' }} /> 514-616-5186</div>
              <div className="flex items-center gap-2"><MapPin size={14} style={{ color: '#FF6B00' }} /> Montreal, Canada</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">{t.rights}</p>
          <div className="flex gap-3">
            {[Instagram, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-lg border border-gray-800 flex items-center justify-center text-gray-500 hover:border-orange-500 hover:text-orange-500 transition-all">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Popups ──────────────────────────────────────────────────────────────────────
function WelcomePopup({ lang, onClose, onQuote }: { lang: Lang; onClose: () => void; onQuote: () => void }) {
  const t = translations[lang].popup.welcome;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box max-w-md" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"><X size={20} /></button>
        <div className="text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
            style={{ background: 'linear-gradient(135deg, #FF6B00, #FFB830)' }}>
            <Zap size={28} className="text-white" />
          </div>
          <h3 className="text-white text-2xl mb-1" style={{ fontFamily: 'Bebas Neue', fontSize: '2rem' }}>{t.title}</h3>
          <p className="text-orange-400 font-semibold text-sm mb-4">{t.sub}</p>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">{t.desc}</p>
          <button onClick={() => { onClose(); onQuote(); }} className="btn-primary w-full mb-3">{t.cta}</button>
          <button onClick={onClose} className="text-gray-500 text-sm hover:text-gray-300 transition-colors">{t.close}</button>
        </div>
      </div>
    </div>
  );
}

function QuotePopup({ lang, onClose, onSuccess }: { lang: Lang; onClose: () => void; onSuccess: () => void }) {
  const t = translations[lang].popup.quote;
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {}
    setSending(false);
    onClose();
    onSuccess();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"><X size={20} /></button>
        <h3 className="text-white mb-1" style={{ fontFamily: 'Bebas Neue', fontSize: '2rem' }}>{t.title}</h3>
        <p className="text-gray-400 text-sm mb-6">{t.sub}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder={t.name} value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input type="email" placeholder={t.email} value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} required
            style={{ background: '#111111', border: '1px solid #1E1E1E', color: form.service ? 'white' : '#555', borderRadius: '8px', padding: '14px 18px', width: '100%', fontFamily: 'Poppins', outline: 'none' }}>
            <option value="" disabled style={{ color: '#555' }}>{t.service}</option>
            {t.serviceOpts.map((o, i) => <option key={i} value={o} style={{ color: 'white' }}>{o}</option>)}
          </select>
          <textarea rows={4} placeholder={t.message} value={form.message} onChange={e => setForm({...form, message: e.target.value})} required />
          <div className="flex gap-3">
            <button type="submit" disabled={sending} className="btn-primary flex-1" style={{ opacity: sending ? 0.7 : 1 }}>{sending ? '...' : t.send}</button>
            <button type="button" onClick={onClose} className="btn-outline flex-1">{t.cancel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function SuccessPopup({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const t = translations[lang].popup.success;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box max-w-sm text-center" onClick={e => e.stopPropagation()}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: 'linear-gradient(135deg, #FF6B00, #FFB830)', boxShadow: '0 0 40px rgba(255,107,0,0.4)' }}>
          <Check size={36} className="text-white" />
        </div>
        <h3 className="text-white mb-3" style={{ fontFamily: 'Bebas Neue', fontSize: '2rem' }}>{t.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-8">{t.desc}</p>
        <button onClick={onClose} className="btn-primary w-full">{t.close}</button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────────
export default function IndexPage() {
  const [lang, setLang] = useState<Lang>('es');
  const [showWelcome, setShowWelcome] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Welcome popup after 3s
  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const openQuote = () => { setShowWelcome(false); setShowQuote(true); };
  const handleSuccess = () => { setShowQuote(false); setShowSuccess(true); };

  return (
    <div style={{ background: '#0A0A0A', minHeight: '100vh' }}>
      <Navbar lang={lang} setLang={setLang} openQuote={openQuote} />
      <Hero lang={lang} openQuote={openQuote} />
      <Services lang={lang} openQuote={openQuote} />
      <About lang={lang} openQuote={openQuote} />
      <Portfolio lang={lang} />
      <Testimonials lang={lang} />
      <CTABanner lang={lang} openQuote={openQuote} />
      <Contact lang={lang} onSuccess={handleSuccess} />
      <Footer lang={lang} />

      {showWelcome && <WelcomePopup lang={lang} onClose={() => setShowWelcome(false)} onQuote={openQuote} />}
      {showQuote && <QuotePopup lang={lang} onClose={() => setShowQuote(false)} onSuccess={handleSuccess} />}
      {showSuccess && <SuccessPopup lang={lang} onClose={() => setShowSuccess(false)} />}

      {/* WhatsApp flotante */}
      <a
        href="https://wa.me/15146165186"
        target="_blank"
        rel="noopener noreferrer"
        className="group"
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '28px',
          zIndex: 9999,
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 24px rgba(37,211,102,0.5)',
          transition: 'transform 0.2s, box-shadow 0.2s',
          textDecoration: 'none',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.1)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 32px rgba(37,211,102,0.7)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 24px rgba(37,211,102,0.5)'; }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.478.675 4.797 1.85 6.784L2 30l7.42-1.82A13.94 13.94 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2z" fill="white"/>
          <path d="M23.5 19.8c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" fill="#25D366"/>
        </svg>
      </a>
    </div>
  );
}
