import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Recycle,
  Share2,
  X,
} from 'lucide-react';
import BeforeAfterGallery from './components/BeforeAfterGallery';
import QuoteEstimator from './components/QuoteEstimator';
import ClimbingWallBackground from './components/ClimbingWallBackground';

import heroWhiteWallImg from './assets/images/gritlab_hero_white_wall_1798569562340.jpg';
import missionImg from './assets/images/mission_workshop_1798565863461.jpg';

const HERO_IMG = heroWhiteWallImg;
const MISSION_IMG = missionImg;

// Personalizza questi riferimenti quando hai gli account ufficiali definitivi
const CONTACT_EMAIL = 'info@gritlab.it';
const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@grit_lab',
    href: 'https://instagram.com/',
    icon: Instagram,
  },
  {
    name: 'WhatsApp',
    handle: 'Scrivici in chat',
    href: 'https://wa.me/',
    icon: MessageCircle,
  },
  {
    name: 'Facebook',
    handle: 'GRIT_LAB Restauro Prese',
    href: 'https://facebook.com/',
    icon: Share2,
  },
];

const getViewFromHash = (): 'home' | 'quote' =>
  window.location.hash === '#preventivo' || window.location.hash === '#/preventivo'
    ? 'quote'
    : 'home';

export default function App() {
  const [view, setView] = useState<'home' | 'quote'>(getViewFromHash);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Contact form state
  const [name, setName] = useState('');
  const [gym, setGym] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const bg = view === 'quote' ? '#141619' : '#f8fafc';
    document.documentElement.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;
  }, [view]);

  useEffect(() => {
    const syncHash = () => {
      const nextView = getViewFromHash();
      const targetId = window.location.hash.replace(/^#\/?/, '');
      setView(nextView);
      setMobileMenuOpen(false);

      if (nextView === 'quote') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (targetId && targetId !== 'home') {
        requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const navigateToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (view !== 'home') {
      window.location.hash = sectionId;
    } else {
      window.location.hash = sectionId;
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openQuotePage = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    if (window.location.hash !== '#preventivo') {
      window.location.hash = '#preventivo';
    } else {
      setView('quote');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSent(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Compila nome, email e messaggio per inviare la richiesta.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Inserisci un indirizzo email valido.');
      return;
    }

    const subject = encodeURIComponent(
      `Richiesta informazioni GRIT_LAB${gym.trim() ? ` – ${gym.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      `Nome: ${name.trim()}\nPalestra / Città: ${gym.trim() || 'Non specificata'}\nEmail: ${email.trim()}\n\nMessaggio:\n${message.trim()}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  // Dedicated quote page keeps its original dark industrial look completely unchanged
  if (view === 'quote') {
    return (
      <div className="min-h-screen flex flex-col bg-[#141619] text-[#f3f4f6]">
        <header className="sticky top-0 z-40 border-b border-[#262a31] bg-[#141619]/95 backdrop-blur-sm">
          <div className="max-w-[1160px] mx-auto px-5 h-16 flex items-center justify-between gap-8">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('home');
              }}
              className="font-display text-3xl font-extrabold tracking-[2px] text-[#f3f4f6] whitespace-nowrap shrink-0"
            >
              GRIT<span className="text-[#ff7626]">_</span>LAB
            </a>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('home');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#2e333c] bg-[#1c1f24] hover:bg-[#262a31] text-xs font-semibold text-[#f3f4f6] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-[#ff7626]" />
              <span>Torna al sito</span>
            </a>
          </div>
        </header>

        <main className="flex-1">
          <section className="max-w-[1160px] mx-auto px-5 py-10 sm:py-14">
            <div className="mb-6 flex justify-start">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('home');
                }}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#a1a7b3] hover:text-[#f3f4f6] transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#ff7626]" />
                <span>Torna alla pagina principale</span>
              </a>
            </div>

            <div className="text-center max-w-2xl mx-auto flex flex-col gap-2 mb-9">
              <p className="text-xs font-medium text-[#ff9a5c]">Strumento preventivi GRIT_LAB</p>
              <h1
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-[#f3f4f6] leading-[1.05]"
                style={{ textWrap: 'balance' }}
              >
                Calcola la superficie delle tue prese
              </h1>
              <p className="text-sm text-[#a1a7b3] leading-relaxed">
                Scatta o carica una foto dall’alto con un foglio A4 di riferimento accanto alle prese per ottenere subito una stima indicativa della spesa.
              </p>
            </div>

            <QuoteEstimator />
          </section>
        </main>

        <footer className="border-t border-[#262a31] py-8 px-5">
          <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7c838f]">
            <div className="font-display text-xl font-extrabold tracking-[2px] text-[#f3f4f6]">
              GRIT<span className="text-[#ff7626]">_</span>LAB
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#risultati"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('risultati');
                }}
                className="hover:text-[#f3f4f6] transition-colors"
              >
                Prima / Dopo
              </a>
              <a
                href="#missione"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('missione');
                }}
                className="hover:text-[#f3f4f6] transition-colors"
              >
                Missione
              </a>
              <a
                href="#contatti"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection('contatti');
                }}
                className="hover:text-[#f3f4f6] transition-colors"
              >
                Contatti
              </a>
            </div>
            <span>Rigenerazione prese · Economia circolare</span>
          </div>
        </footer>
      </div>
    );
  }

  // Main site: crisp white & cool tones with faceted triangular climbing-wall backgrounds
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      {/* Sticky Top Bar Contract: 3 clean zones */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/92 backdrop-blur-md">
        <div className="max-w-[1160px] mx-auto px-5 h-16 flex items-center justify-between gap-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection('home');
            }}
            className="font-display text-3xl font-extrabold tracking-[2px] text-slate-900 whitespace-nowrap shrink-0"
          >
            GRIT<span className="text-[#0b5fa5]">_</span>LAB
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('home');
              }}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Chi siamo
            </a>
            <a
              href="#risultati"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('risultati');
              }}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Prima / Dopo
            </a>
            <a
              href="#missione"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('missione');
              }}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Missione
            </a>
            <a
              href="#contatti"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('contatti');
              }}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Contatti
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#preventivo"
              onClick={openQuotePage}
              className="px-4 py-2 rounded-lg bg-[#0b5fa5] hover:bg-[#094c86] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Genera un preventivo spesa</span>
              <span className="sm:hidden">Preventivo</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
              className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-800 bg-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-slate-200 bg-white px-5 py-4 flex flex-col gap-3 text-sm font-medium text-slate-700">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('home');
              }}
              className="py-1.5"
            >
              Chi siamo
            </a>
            <a
              href="#risultati"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('risultati');
              }}
              className="py-1.5"
            >
              Prima / Dopo
            </a>
            <a
              href="#missione"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('missione');
              }}
              className="py-1.5"
            >
              Missione
            </a>
            <a
              href="#preventivo"
              onClick={openQuotePage}
              className="py-1.5 font-semibold text-[#0b5fa5]"
            >
              Genera un preventivo spesa
            </a>
            <a
              href="#contatti"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('contatti');
              }}
              className="py-1.5"
            >
              Contatti e social
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION — White & cool faceted climbing wall with holds framing edges; no CTA buttons */}
        <section id="home" className="relative overflow-hidden border-b border-slate-200 bg-[#edf3f9]">
          <img
            src={HERO_IMG}
            alt="Parete da arrampicata indoor bianca e ghiaccio a pannelli triangolari con prese laterali"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
          <ClimbingWallBackground variant="hero" />
          {/* Soft centered cool-white veil so typography stays razor-sharp without hiding side holds */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 58% 64% at 50% 50%, rgba(248, 250, 252, 0.88) 0%, rgba(241, 246, 251, 0.45) 65%, rgba(226, 236, 246, 0.16) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1160px] mx-auto px-5 py-28 sm:py-36 flex flex-col items-center text-center gap-5">
            <div
              className="font-display font-extrabold tracking-[4px] leading-none text-slate-900"
              style={{
                fontSize: 'clamp(3.4rem, 8.5vw, 5.5rem)',
                textShadow: '0 2px 18px rgba(255, 255, 255, 0.9)',
              }}
            >
              GRIT<span className="text-[#0b5fa5]">_</span>LAB
            </div>

            <h1
              className="font-display text-3xl sm:text-5xl font-bold tracking-wide text-slate-900 max-w-2xl leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Rigeneriamo le tue prese d’arrampicata per riportare il grip al massimo.
            </h1>

            <p className="text-sm sm:text-base text-slate-700 max-w-xl leading-relaxed font-medium">
              Puliamo, ripristiniamo la texture e rimettiamo in parete prese e volumi usati delle palestre indoor, evitando sostituzioni inutili e riducendo i rifiuti plastici.
            </p>
          </div>
        </section>

        {/* 3-step overview row on crisp white faceted wall band */}
        <section className="relative overflow-hidden bg-white">
          <ClimbingWallBackground variant="bands-a" className="opacity-70" />
          <div className="relative z-10 max-w-[1160px] mx-auto px-5 py-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-semibold text-[#0b5fa5]">01</span>
              <h2 className="font-display text-2xl font-bold text-slate-900">Stima fotografica online</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Carica una foto dall’alto con un foglio A4 per ottenere subito la superficie stimata e il preventivo indicativo.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-semibold text-[#0b5fa5]">02</span>
              <h2 className="font-display text-2xl font-bold text-slate-900">Pulizia e rigenerazione</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Eliminiamo residui di scarpette e magnesite e ricostruiamo una grana opaca uniforme su resina e volumi in legno.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-semibold text-[#0b5fa5]">03</span>
              <h2 className="font-display text-2xl font-bold text-slate-900">Convalida e consegna</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Verifichiamo i pezzi in laboratorio all’arrivo del materiale e te li restituiamo pronti per la tracciatura.
              </p>
            </div>
          </div>
        </section>

        {/* PRIMA E DOPO GALLERY */}
        <BeforeAfterGallery />

        {/* MISSIONE – ECONOMIA CIRCOLARE */}
        <section
          id="missione"
          className="relative overflow-hidden border-t border-slate-200/90 bg-white"
        >
          <ClimbingWallBackground variant="bands-a" className="opacity-75" />
          <div className="relative z-10 max-w-[1160px] mx-auto px-5 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 items-stretch">
              <div className="flex flex-col justify-center gap-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0f766e]">
                  <Recycle className="w-4 h-4" />
                  <span>La nostra missione</span>
                </div>

                <h2
                  className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-slate-900 leading-[1.05]"
                  style={{ textWrap: 'balance' }}
                >
                  Rigenerare invece di ricomprare
                </h2>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Ogni anno decine di casse di prese ancora strutturalmente sane vengono messe da parte solo perché lisce e prive di attrito. Crediamo in un’arrampicata indoor legata all’economia circolare, non al consumismo usa e getta.
                </p>

                <div className="flex flex-col divide-y divide-slate-200 pt-2">
                  <div className="py-3.5 flex flex-col gap-1">
                    <span className="text-sm font-semibold text-slate-900">
                      01. Meno resina e plastica in discarica
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Allungare la vita utile di prese e volumi riduce drasticamente la produzione di nuovi stampi e il trasporto di lotti sostitutivi.
                    </p>
                  </div>
                  <div className="py-3.5 flex flex-col gap-1">
                    <span className="text-sm font-semibold text-slate-900">
                      02. Investimento più sostenibile per le palestre
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Restaurare il parco prese esistente permette di rinnovare il feeling delle pareti con una frazione della spesa rispetto all’acquisto del nuovo.
                    </p>
                  </div>
                  <div className="py-3.5 flex flex-col gap-1">
                    <span className="text-sm font-semibold text-slate-900">
                      03. Qualità pensata per chi traccia e scala
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Ogni presa viene trattata con cura per restituire un attrito naturale, asciutto e duraturo sotto il piede e le dita.
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl bg-white border border-slate-200 shadow-sm">
                <img
                  src={MISSION_IMG}
                  alt="Laboratorio GRIT_LAB con casse di prese rigenerate divise per colore"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* PREVENTIVI – LINK ALLA PAGINA DEDICATA */}
        <section
          id="preventivi"
          className="relative overflow-hidden border-t border-slate-200/90 bg-[#edf3fa]"
        >
          <ClimbingWallBackground variant="bands-b" />
          <div className="relative z-10 max-w-[1160px] mx-auto px-5 py-20">
            <div className="relative overflow-hidden bg-white border border-slate-200 rounded-2xl px-6 py-12 sm:px-12 sm:py-16 text-center flex flex-col items-center gap-5 max-w-3xl mx-auto shadow-sm">
              <ClimbingWallBackground variant="cta" className="opacity-65" />
              <div className="relative z-10 flex flex-col items-center gap-5">
                <p className="text-xs font-semibold text-[#0b5fa5]">Preventivo online</p>
                <h2
                  className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-slate-900 leading-[1.05]"
                  style={{ textWrap: 'balance' }}
                >
                  Vuoi sapere quanto costa rigenerare le tue prese?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  Apri la pagina dedicata ai preventivi: scatta una foto dall’alto con un foglio A4 di riferimento accanto alle prese e ottieni in pochi secondi la stima della spesa.
                </p>
                <a
                  href="#preventivo"
                  onClick={openQuotePage}
                  className="mt-2 px-7 py-4 rounded-lg bg-[#0b5fa5] hover:bg-[#094c86] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap shadow-sm"
                >
                  <span>Genera un preventivo spesa</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CONTATTI E SOCIAL */}
        <section
          id="contatti"
          className="relative overflow-hidden border-t border-slate-200/90 bg-white"
        >
          <ClimbingWallBackground variant="bands-a" className="opacity-65" />
          <div className="relative z-10 max-w-[1160px] mx-auto px-5 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 items-start">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-semibold text-[#0b5fa5]">Contatti e social</p>
                  <h2
                    className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-slate-900 leading-[1.05]"
                    style={{ textWrap: 'balance' }}
                  >
                    Parla con il laboratorio
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                    Gestisci una palestra indoor o hai un lotto di prese e volumi da rigenerare? Scrivici via email o sui nostri canali social per organizzare il ritiro o la spedizione.
                  </p>
                </div>

                <div className="flex flex-col divide-y divide-slate-200 border-t border-b border-slate-200">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="py-4 flex items-center justify-between gap-4 hover:text-[#0b5fa5] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#0b5fa5] shrink-0" />
                      <div className="flex flex-col">
                        <span className="text-xs text-slate-500">Email diretta</span>
                        <span className="text-sm font-semibold text-slate-900">{CONTACT_EMAIL}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </a>

                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-4 flex items-center justify-between gap-4 hover:text-[#0b5fa5] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-4 h-4 text-[#0b5fa5] shrink-0" />
                          <div className="flex flex-col">
                            <span className="text-xs text-slate-500">{social.name}</span>
                            <span className="text-sm font-semibold text-slate-900">{social.handle}</span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Email contact form */}
              <form
                onSubmit={handleContactSubmit}
                className="bg-white/95 border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col gap-4 shadow-sm"
              >
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  Inviaci un messaggio via email
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contactName" className="text-xs font-medium text-slate-700">
                      Nome e cognome *
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Es. Marco Rossi"
                      className="bg-[#f8fafc] border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0b5fa5] focus:ring-2 focus:ring-[#0b5fa5]/15"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contactGym" className="text-xs font-medium text-slate-700">
                      Palestra / Città
                    </label>
                    <input
                      id="contactGym"
                      type="text"
                      value={gym}
                      onChange={(e) => setGym(e.target.value)}
                      placeholder="Es. Boulder Club Milano"
                      className="bg-[#f8fafc] border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0b5fa5] focus:ring-2 focus:ring-[#0b5fa5]/15"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contactEmail" className="text-xs font-medium text-slate-700">
                    La tua email *
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nome@palestra.it"
                    className="bg-[#f8fafc] border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0b5fa5] focus:ring-2 focus:ring-[#0b5fa5]/15"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contactMessage" className="text-xs font-medium text-slate-700">
                    Messaggio *
                  </label>
                  <textarea
                    id="contactMessage"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Descrivi quante prese o volumi vuoi rigenerare, o allega la stima ottenuta dalla pagina preventivi."
                    className="bg-[#f8fafc] border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0b5fa5] focus:ring-2 focus:ring-[#0b5fa5]/15 resize-y"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                    {formError}
                  </p>
                )}

                {formSent && (
                  <div className="flex items-center gap-2 text-xs text-teal-800 bg-teal-50 border border-teal-200 px-3 py-2 rounded-lg">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>
                      Si è aperta la bozza nella tua app email pronta per l’invio a {CONTACT_EMAIL}.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#0b5fa5] hover:bg-[#094c86] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Apri email precompilata</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-[#edf3f9] py-8 px-5">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="font-display text-xl font-extrabold tracking-[2px] text-slate-900">
            GRIT<span className="text-[#0b5fa5]">_</span>LAB
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#risultati"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('risultati');
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Prima / Dopo
            </a>
            <a
              href="#missione"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('missione');
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Missione
            </a>
            <a
              href="#preventivo"
              onClick={openQuotePage}
              className="hover:text-slate-900 transition-colors"
            >
              Genera un preventivo spesa
            </a>
            <a
              href="#contatti"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('contatti');
              }}
              className="hover:text-slate-900 transition-colors"
            >
              Contatti
            </a>
          </div>
          <span>Rigenerazione prese · Economia circolare</span>
        </div>
      </footer>
    </div>
  );
}
