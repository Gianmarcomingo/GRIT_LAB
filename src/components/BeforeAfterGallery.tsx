import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import ClimbingWallBackground from './ClimbingWallBackground';

import beforeImg from '../assets/images/hold_before_worn_1798565862884.jpg';
import afterImg from '../assets/images/hold_after_restored_1798565863085.jpg';
import volumesImg from '../assets/images/volume_restored_detail_1798565863490.jpg';

const BEFORE_IMG = beforeImg;
const AFTER_IMG = afterImg;
const VOLUMES_IMG = volumesImg;

export default function BeforeAfterGallery() {
  const [viewMode, setViewMode] = useState<'side-by-side' | 'slider'>('side-by-side');
  const [sliderPct, setSliderPct] = useState(50);

  return (
    <section
      id="risultati"
      className="relative overflow-hidden border-t border-slate-200/90 bg-[#f4f8fc]"
    >
      <ClimbingWallBackground variant="bands-b" />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-2 max-w-xl">
            <p className="text-xs font-semibold text-[#0b5fa5]">Galleria risultati</p>
            <h2
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-wide text-slate-900 leading-[1.05]"
              style={{ textWrap: 'balance' }}
            >
              Prima e dopo il trattamento
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rimuoviamo gomma, magnesite stratificata e superfici lucidate, ripristinando una micro-grana uniforme e grippante su prese e volumi.
            </p>
          </div>

          {/* Interactive segmented control */}
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start shrink-0 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'side-by-side'
                  ? 'bg-[#0b5fa5] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Affiancate
            </button>
            <button
              type="button"
              onClick={() => setViewMode('slider')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'slider'
                  ? 'bg-[#0b5fa5] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Confronto diretto
            </button>
          </div>
        </div>

        {/* Main Before / After Showcase */}
        {viewMode === 'side-by-side' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="flex flex-col gap-3 m-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white border border-slate-200 shadow-sm">
                <img
                  src={BEFORE_IMG}
                  alt="Presa da arrampicata usurata prima del trattamento"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-900/35 to-transparent p-4">
                  <span className="text-xs font-semibold text-white">Prima del trattamento</span>
                </div>
              </div>
              <figcaption className="text-xs text-slate-600 leading-relaxed">
                <span>Superficie lucidata</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>Residui di gomma delle scarpette e magnesite compatta</span>
              </figcaption>
            </figure>

            <figure className="flex flex-col gap-3 m-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white border border-slate-200 shadow-sm">
                <img
                  src={AFTER_IMG}
                  alt="Presa da arrampicata rigenerata dopo il trattamento"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-900/35 to-transparent p-4">
                  <span className="text-xs font-semibold text-[#7dd3fc]">Dopo il trattamento</span>
                </div>
              </div>
              <figcaption className="text-xs text-slate-600 leading-relaxed">
                <span>Texture opaca ripristinata</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>Superficie pulita e uniforme ad alto attrito</span>
              </figcaption>
            </figure>
          </div>
        ) : (
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white border border-slate-200 shadow-sm select-none">
              <img
                src={AFTER_IMG}
                alt="Presa rigenerata dopo il trattamento"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
              >
                <img
                  src={BEFORE_IMG}
                  alt="Presa usurata prima del trattamento"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Divider line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#0b5fa5] pointer-events-none"
                style={{ left: `${sliderPct}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border-2 border-[#0b5fa5] flex items-center justify-center text-[#0b5fa5] shadow-md">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom labels */}
              <div className="absolute bottom-3 left-3 bg-slate-900/75 px-2.5 py-1 rounded text-[11px] font-medium text-white pointer-events-none">
                Prima
              </div>
              <div className="absolute bottom-3 right-3 bg-[#0b5fa5]/90 px-2.5 py-1 rounded text-[11px] font-medium text-white pointer-events-none">
                Dopo
              </div>

              {/* Native accessible range slider overlay */}
              <input
                type="range"
                min={0}
                max={100}
                value={sliderPct}
                onChange={(e) => setSliderPct(Number(e.target.value))}
                aria-label="Confronta foto prima e dopo"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>
            <p className="text-center text-xs text-slate-600">
              Trascina il cursore orizzontalmente per confrontare la grana prima e dopo il restauro.
            </p>
          </div>
        )}

        {/* Secondary Volume Showcase */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 items-stretch">
          <div className="overflow-hidden rounded-xl bg-white border border-slate-200 shadow-sm">
            <img
              src={VOLUMES_IMG}
              alt="Volumi geometrici in legno da arrampicata rigenerati con finitura opaca antiscivolo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
            />
          </div>
          <div className="bg-white/95 border border-slate-200 rounded-xl p-7 flex flex-col justify-center gap-4 shadow-sm">
            <p className="text-xs font-semibold text-[#0f766e]">Volumi e macro-prese</p>
            <h3 className="font-display text-3xl font-bold text-slate-900 leading-tight">
              Anche i volumi in legno tornano ruvidi e uniformi
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Il trattamento di rigenerazione viene calibrato sul materiale — resina poliuretanica, poliestere o legno verniciato — per preservare bordi, spigoli e sedi delle viti.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 pt-2 border-t border-slate-200">
              <span>Resina e poliuretano</span>
              <span aria-hidden="true">·</span>
              <span>Volumi in legno</span>
              <span aria-hidden="true">·</span>
              <span>Lotti per palestre</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
