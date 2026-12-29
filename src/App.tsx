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

import heroImg from './assets/images/gritlab_header_holds_1798564735180.jpg';
import missionImg from './assets/images/mission_workshop_1798565863461.jpg';

const HERO_IMG = heroImg;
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

  // Contact form state
  const [name, setName] = useState('');
  const [gym, setGym] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);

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

  return (
    <div className="min-h-screen flex flex-col bg-[#141619] text-[#f3f4f6]">
      {/* Sticky Top Bar Contract: 3 clean zones */}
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

          {view === 'quote' ? (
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
          ) : (
            <>
              <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#a1a7b3]">
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('home');
                  }}
                  className="hover:text-[#f3f4f6] transition-colors whitespace-nowrap shrink-0"
                >
                  Chi siamo
                </a>
                <a
                  href="#risultati"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('risultati');
                  }}
                  className="hover:text-[#f3f4f6] transition-colors whitespace-nowrap shrink-0"
                >
                  Prima / Dopo
                </a>
                <a
                  href="#missione"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('missione');
                  }}
                  className="hover:text-[#f3f4f6] transition-colors whitespace-nowrap shrink-0"
                >
                  Missione
                </a>
                <a
                  href="#contatti"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('contatti');
                  }}
                  className="hover:text-[#f3f4f6] transition-colors whitespace-nowrap shrink-0"
                >
                  Contatti
                </a>
              </nav>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href="#preventivo"
                  onClick={openQuotePage}
                  className="px-4 py-2 rounded-lg bg-[#ff7626] hover:bg-[#ff853d] text-[#141619] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="hidden sm:inline">Genera un preventivo spesa</span>
                  <span className="sm:hidden">Preventivo</span>
                </a>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
                  className="md:hidden p-2 rounded-lg border border-[#2e333c] text-[#f3f4f6] bg-[#1c1f24]"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile navigation drawer */}
        {view === 'home' && mobileMenuOpen && (
          <nav className="md:hidden border-t border-[#262a31] bg-[#181b20] px-5 py-4 flex flex-col gap-3 text-sm font-medium text-[#d1d5db]">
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
              className="py-1.5 text-[#ff9a5c]"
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

      {view === 'quote' ? (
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
      ) : (
        <main className="flex-1">
        {/* HERO SECTION */}
        <section id="home" className="relative overflow-hidden border-b border-[#262a31]">
          <img
            src={HERO_IMG}
            alt="Prese e volumi da arrampicata indoor"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#141619]/75 via-[#141619]/65 to-[#141619] pointer-events-none"
          />

          <div className="relative z-10 max-w-[1160px] mx-auto px-5 py-24 sm:py-32 flex flex-col items-center text-center gap-5">
            <div
              className="font-display font-extrabold tracking-[4px] leading-none text-[#f3f4f6]"
              style={{
                fontSize: 'clamp(3.25rem, 8vw, 5.25rem)',
                textShadow: '0 4px 24px rgba(0, 0, 0, 0.85)',
              }}
            >
              GRIT<span className="text-[#ff7626]">_</span>LAB
            </div>

            <h1
              className="font-display text-3xl sm:text-5xl font-bold tracking-wide text-[#f3f4f6] max-w-2xl leading-[1.08]"
              style={{
                textWrap: 'balance',
                textShadow: '0 2px 16px rgba(0, 0, 0, 0.85)',
              }}
            >
              Rigeneriamo le tue prese d’arrampicata per riportare il grip al massimo.
            </h1>

            <p className="text-sm sm:text-base text-[#d2d6de] max-w-xl leading-relaxed">
              Puliamo, ripristiniamo la texture e rimettiamo in parete prese e volumi usati delle palestre indoor, evitando sostituzioni inutili e riducendo i rifiuti plastici.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#preventivo"
                onClick={openQuotePage}
                className="px-6 py-3.5 rounded-lg bg-[#ff7626] hover:bg-[#ff853d] text-[#141619] text-sm font-bold flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Genera un preventivo spesa</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#risultati"
                className="px-5 py-3.5 rounded-lg border border-[#4a515d] bg-[#141619]/75 hover:bg-[#1f232a] text-[#f3f4f6] text-sm font-medium transition-colors whitespace-nowrap"
              >
                Guarda prima e dopo
              </a>
            </div>
          </div>
        </section>

        {/* Quiet 3-step overview row */}
        <section className="max-w-[1160px] mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-[#ff9a5c]">01</span>
            <h2 className="font-display text-2xl font-bold text-[#f3f4f6]">Stima fotografica online</h2>
            <p className="text-sm text-[#a1a7b3] leading-relaxed">
              Carica una foto dall’alto con un foglio A4 per ottenere subito la superficie stimata e il preventivo indicativo.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-[#ff9a5c]">02</span>
            <h2 className="font-display text-2xl font-bold text-[#f3f4f6]">Pulizia e rigenerazione</h2>
            <p className="text-sm text-[#a1a7b3] leading-relaxed">
              Eliminiamo residui di scarpette e magnesite e ricostruiamo una grana opaca uniforme su resina e volumi in legno.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-[#ff9a5c]">03</span>
            <h2 className="font-display text-2xl font-bold text-[#f3f4f6]">Convalida e consegna</h2>
            <p className="text-sm text-[#a1a7b3] leading-relaxed">
              Verifichiamo i pezzi in laboratorio all’arrivo del materiale e te li restituiamo pronti per la tracciatura.
            </p>
          </div>
        </section>

        {/* PRIMA E DOPO GALLERY */}
        <BeforeAfterGallery />

        {/* MISSIONE – ECONOMIA CIRCOLARE */}
        <section id="missione" className="max-w-[1160px] mx-auto px-5 py-20 border-t border-[#262a31]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 items-stretch">
            <div className="flex flex-col justify-center gap-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#63c58a]">
                <Recycle className="w-4 h-4" />
                <span>La nostra missione</span>
              </div>

              <h2
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-[#f3f4f6] leading-[1.05]"
                style={{ textWrap: 'balance' }}
              >
                Rigenerare invece di ricomprare
              </h2>

              <p className="text-sm sm:text-base text-[#b8bec9] leading-relaxed">
                Ogni anno decine di casse di prese ancora strutturalmente sane vengono messe da parte solo perché lisce e prive di attrito. Crediamo in un’arrampicata indoor legata all’economia circolare, non al consumismo usa e getta.
              </p>

              <div className="flex flex-col divide-y divide-[#262a31] pt-2">
                <div className="py-3.5 flex flex-col gap-1">
                  <span className="text-sm font-semibold text-[#f3f4f6]">
                    01. Meno resina e plastica in discarica
                  </span>
                  <p className="text-xs text-[#a1a7b3] leading-relaxed">
                    Allungare la vita utile di prese e volumi riduce drasticamente la produzione di nuovi stampi e il trasporto di lotti sostitutivi.
                  </p>
                </div>
                <div className="py-3.5 flex flex-col gap-1">
                  <span className="text-sm font-semibold text-[#f3f4f6]">
                    02. Investimento più sostenibile per le palestre
                  </span>
                  <p className="text-xs text-[#a1a7b3] leading-relaxed">
                    Restaurare il parco prese esistente permette di rinnovare il feeling delle pareti con una frazione della spesa rispetto all’acquisto del nuovo.
                  </p>
                </div>
                <div className="py-3.5 flex flex-col gap-1">
                  <span className="text-sm font-semibold text-[#f3f4f6]">
                    03. Qualità pensata per chi traccia e scala
                  </span>
                  <p className="text-xs text-[#a1a7b3] leading-relaxed">
                    Ogni presa viene trattata con cura per restituire un attrito naturale, asciutto e duraturo sotto il piede e le dita.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-[#1c1f24] border border-[#2e333c]">
              <img
                src={MISSION_IMG}
                alt="Laboratorio GRIT_LAB con casse di prese rigenerate divise per colore"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
              />
            </div>
          </div>
        </section>

        {/* PREVENTIVI – LINK ALLA PAGINA DEDICATA */}
        <section id="preventivi" className="max-w-[1160px] mx-auto px-5 py-20 border-t border-[#262a31]">
          <div className="bg-[#1c1f24] border border-[#2e333c] rounded-2xl px-6 py-12 sm:px-12 sm:py-16 text-center flex flex-col items-center gap-5 max-w-3xl mx-auto">
            <p className="text-xs font-medium text-[#ff9a5c]">Preventivo online</p>
            <h2
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-[#f3f4f6] leading-[1.05]"
              style={{ textWrap: 'balance' }}
            >
              Vuoi sapere quanto costa rigenerare le tue prese?
            </h2>
            <p className="text-sm sm:text-base text-[#a1a7b3] leading-relaxed max-w-xl">
              Apri la pagina dedicata ai preventivi: scatta una foto dall’alto con un foglio A4 di riferimento accanto alle prese e ottieni in pochi secondi la stima della spesa.
            </p>
            <a
              href="#preventivo"
              onClick={openQuotePage}
              className="mt-2 px-7 py-4 rounded-lg bg-[#ff7626] hover:bg-[#ff853d] text-[#141619] text-sm font-bold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
            >
              <span>Genera un preventivo spesa</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* CONTATTI E SOCIAL */}
        <section id="contatti" className="max-w-[1160px] mx-auto px-5 py-20 border-t border-[#262a31]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 items-start">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <p className="text-xs font-medium text-[#ff9a5c]">Contatti e social</p>
                <h2
                  className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-[#f3f4f6] leading-[1.05]"
                  style={{ textWrap: 'balance' }}
                >
                  Parla con il laboratorio
                </h2>
                <p className="text-sm text-[#a1a7b3] leading-relaxed max-w-md">
                  Gestisci una palestra indoor o hai un lotto di prese e volumi da rigenerare? Scrivici via email o sui nostri canali social per organizzare il ritiro o la spedizione.
                </p>
              </div>

              <div className="flex flex-col divide-y divide-[#262a31] border-t border-b border-[#262a31]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="py-4 flex items-center justify-between gap-4 hover:text-[#ff9a5c] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#ff7626] shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-xs text-[#a1a7b3]">Email diretta</span>
                      <span className="text-sm font-medium">{CONTACT_EMAIL}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6d7480] shrink-0" />
                </a>

                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-4 flex items-center justify-between gap-4 hover:text-[#ff9a5c] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-[#ff7626] shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-xs text-[#a1a7b3]">{social.name}</span>
                          <span className="text-sm font-medium">{social.handle}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#6d7480] shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Email contact form */}
            <form
              onSubmit={handleContactSubmit}
              className="bg-[#1c1f24] border border-[#2e333c] rounded-xl p-6 sm:p-7 flex flex-col gap-4"
            >
              <h3 className="font-display text-2xl font-bold text-[#f3f4f6]">
                Inviaci un messaggio via email
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contactName" className="text-xs font-medium text-[#b8bec9]">
                    Nome e cognome *
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Es. Marco Rossi"
                    className="bg-[#141619] border border-[#343a44] rounded-lg px-3.5 py-2.5 text-sm text-[#f3f4f6] placeholder:text-[#666d78] focus:outline-none focus:border-[#ff7626]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contactGym" className="text-xs font-medium text-[#b8bec9]">
                    Palestra / Città
                  </label>
                  <input
                    id="contactGym"
                    type="text"
                    value={gym}
                    onChange={(e) => setGym(e.target.value)}
                    placeholder="Es. Boulder Club Milano"
                    className="bg-[#141619] border border-[#343a44] rounded-lg px-3.5 py-2.5 text-sm text-[#f3f4f6] placeholder:text-[#666d78] focus:outline-none focus:border-[#ff7626]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contactEmail" className="text-xs font-medium text-[#b8bec9]">
                  La tua email *
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nome@palestra.it"
                  className="bg-[#141619] border border-[#343a44] rounded-lg px-3.5 py-2.5 text-sm text-[#f3f4f6] placeholder:text-[#666d78] focus:outline-none focus:border-[#ff7626]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contactMessage" className="text-xs font-medium text-[#b8bec9]">
                  Messaggio *
                </label>
                <textarea
                  id="contactMessage"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Descrivi quante prese o volumi vuoi rigenerare, o allega la stima ottenuta dalla pagina preventivi."
                  className="bg-[#141619] border border-[#343a44] rounded-lg px-3.5 py-2.5 text-sm text-[#f3f4f6] placeholder:text-[#666d78] focus:outline-none focus:border-[#ff7626] resize-y"
                />
              </div>

              {formError && (
                <p className="text-xs text-[#ff9a87] bg-[#392522] px-3 py-2 rounded-lg">
                  {formError}
                </p>
              )}

              {formSent && (
                <div className="flex items-center gap-2 text-xs text-[#63c58a] bg-[#1e2d25] px-3 py-2 rounded-lg">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    Si è aperta la bozza nella tua app email pronta per l’invio a {CONTACT_EMAIL}.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#ff7626] hover:bg-[#ff853d] text-[#141619] text-sm font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Apri email precompilata</span>
              </button>
            </form>
          </div>
        </section>
      </main>
      )}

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
              href="#preventivo"
              onClick={openQuotePage}
              className="hover:text-[#f3f4f6] transition-colors"
            >
              Genera un preventivo spesa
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
