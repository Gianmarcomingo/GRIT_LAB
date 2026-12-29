import React, { useMemo, useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import MeasurementCanvas from './MeasurementCanvas';
import {
  DetectedObject,
  Point,
  RefinedMaskCache,
  SharedPixelBuffer,
  buildCalibrator,
  buildRefinedMaskCache,
  buildSharedPixelBuffer,
  formatItNumber,
  integrateMaskAreaCm2,
} from '../lib/geometry';

const PRICE_PER_SQM = 100;
const RELIEF_3D_FACTOR = 1.15;
const MAX_IMAGE_SIDE = 1024;
const CONTACT_EMAIL = 'info@gritlab.it';
const ANALYZE_ENDPOINT = import.meta.env.VITE_ANALYZE_URL || '/api/analyze';

interface PreparedImage {
  dataUrl: string;
  width: number;
  height: number;
  pixelBuffer: SharedPixelBuffer | null;
}

interface RawObject {
  id: string;
  label: string;
  points: Point[];
  selected: boolean;
  maskCache: RefinedMaskCache | null;
}

async function prepareImage(file: File): Promise<PreparedImage> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = objectUrl;
    if (typeof img.decode === 'function') {
      await img.decode();
    } else {
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Formato immagine non leggibile.'));
      });
    }

    let width = img.naturalWidth;
    let height = img.naturalHeight;
    const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(width, height));
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas non disponibile.');
    ctx.drawImage(img, 0, 0, width, height);

    const pixelBuffer = buildSharedPixelBuffer(canvas);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);

    canvas.width = 0;
    canvas.height = 0;

    return { dataUrl, width, height, pixelBuffer };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export default function QuoteEstimator() {
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [selectedImage, setSelectedImage] = useState<PreparedImage | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState<'' | 'error' | 'success'>('');

  const [a4Corners, setA4Corners] = useState<Point[]>([]);
  const [rawObjects, setRawObjects] = useState<RawObject[]>([]);
  const [useRefinedMask, setUseRefinedMask] = useState(true);
  const [editingA4, setEditingA4] = useState(false);
  const [activeObjectId, setActiveObjectId] = useState<string | null>(null);

  const calibrator = useMemo(() => {
    if (!selectedImage || a4Corners.length < 3) return null;
    return buildCalibrator(a4Corners, selectedImage.width, selectedImage.height);
  }, [selectedImage, a4Corners]);

  const detectedObjects: DetectedObject[] = useMemo(() => {
    if (!calibrator) return [];
    return rawObjects
      .map((item) => {
        const polyAreaCm2 = calibrator.measurePolygonCm2(item.points);
        const refinedAreaCm2 = item.maskCache
          ? integrateMaskAreaCm2(item.maskCache, calibrator)
          : null;
        return {
          id: item.id,
          label: item.label,
          points: item.points,
          selected: item.selected,
          maskCache: item.maskCache,
          areaCm2: polyAreaCm2,
          refinedAreaCm2,
        };
      })
      .filter((item) => {
        const area =
          useRefinedMask && item.refinedAreaCm2 !== null ? item.refinedAreaCm2 : item.areaCm2;
        return Number.isFinite(area) && area > 0.5;
      });
  }, [rawObjects, calibrator, useRefinedMask]);

  const getObjectAreaCm2 = (item: DetectedObject) => {
    const base =
      useRefinedMask && item.refinedAreaCm2 !== null ? item.refinedAreaCm2 : item.areaCm2;
    return base * RELIEF_3D_FACTOR;
  };

  const selectedObjects = detectedObjects.filter((item) => item.selected);
  const totalCm2 = selectedObjects.reduce((sum, item) => sum + getObjectAreaCm2(item), 0);
  const totalM2 = totalCm2 / 10000;
  const totalPrice = totalM2 * PRICE_PER_SQM;

  const showStatus = (message: string, type: '' | 'error' | 'success' = '') => {
    setStatusMessage(message);
    setStatusType(type);
  };

  const hideStatus = () => {
    setStatusMessage('');
    setStatusType('');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showStatus('Seleziona un file immagine valido.', 'error');
      return;
    }

    abortRef.current?.abort();
    abortRef.current = null;
    showStatus('Ottimizzazione foto...', '');

    try {
      const prepared = await prepareImage(file);
      setSelectedImage(prepared);
      setA4Corners([]);
      setRawObjects([]);
      setEditingA4(false);
      setActiveObjectId(null);
      hideStatus();
    } catch {
      showStatus('Non riesco ad aprire questa fotografia.', 'error');
    }
  };

  const analyzePhoto = async () => {
    if (!selectedImage) {
      showStatus('Prima devi caricare una fotografia.', 'error');
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setAnalyzing(true);
    setEditingA4(false);
    setActiveObjectId(null);
    showStatus('Analisi della fotografia in corso. Attendi qualche istante...', '');

    try {
      const base64 = selectedImage.dataUrl.split(',')[1];
      const response = await fetch(ANALYZE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: base64,
          mimeType: 'image/jpeg',
        }),
        signal: controller.signal,
      });

      let data: any;
      try {
        data = await response.json();
      } catch {
        throw new Error('Il servizio di analisi ha restituito una risposta non valida.');
      }

      if (!response.ok) {
        throw new Error(data?.error || "Errore durante l'analisi.");
      }

      const corners: Point[] = Array.isArray(data?.a4Corners) ? data.a4Corners : [];
      const buf = selectedImage.pixelBuffer;
      const objs: RawObject[] = (Array.isArray(data?.objects) ? data.objects : [])
        .map((item: { label?: string; polygon?: Point[] }, idx: number) => {
          const points = Array.isArray(item?.polygon) ? item.polygon : [];
          return {
            id: `obj-${idx}`,
            label: String(item?.label || `Oggetto ${idx + 1}`),
            points,
            selected: true,
            maskCache:
              buf && points.length >= 3 ? buildRefinedMaskCache(buf, points) : null,
          };
        })
        .filter((item: RawObject) => item.points.length >= 3);

      setA4Corners(corners);
      setRawObjects(objs);

      if (!data?.a4Found || corners.length < 3) {
        setEditingA4(true);
        throw new Error(
          data?.a4Note ||
            "Non riesco a riconoscere il foglio A4. Clicca i 4 angoli del foglio A4 sulla foto o scatta una nuova foto dall'alto."
        );
      }

      if (objs.length === 0) {
        throw new Error('Non sono stati riconosciuti oggetti misurabili accanto al foglio A4.');
      }

      showStatus(
        'Analisi completata. Controlla il contorno verde A4 e le superfici evidenziate.',
        'success'
      );
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      showStatus(err?.message || 'Errore di collegamento al servizio di analisi.', 'error');
    } finally {
      if (abortRef.current === controller) {
        setAnalyzing(false);
        abortRef.current = null;
      }
    }
  };

  const resetApp = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (photoInputRef.current) photoInputRef.current.value = '';
    setSelectedImage(null);
    setA4Corners([]);
    setRawObjects([]);
    setEditingA4(false);
    setActiveObjectId(null);
    setAnalyzing(false);
    hideStatus();
  };

  const rebuildSingleMask = (objectId: string) => {
    const buf = selectedImage?.pixelBuffer;
    if (!buf) return;
    setRawObjects((prev) =>
      prev.map((obj) =>
        obj.id === objectId
          ? { ...obj, maskCache: buildRefinedMaskCache(buf, obj.points) }
          : obj
      )
    );
  };

  const buildMailtoQuote = () => {
    const lines = [
      'Ciao GRIT_LAB,',
      '',
      'vorrei confermare il seguente preventivo stimato dal vostro strumento online:',
      '',
      ...selectedObjects.map((item, idx) => {
        const cm2 = getObjectAreaCm2(item);
        return `${idx + 1}. ${item.label}: ${formatItNumber(cm2 / 10000, 4)} m² (${formatItNumber(cm2, 1)} cm²)`;
      }),
      '',
      `Superficie stimata totale: ${formatItNumber(totalM2, 4)} m²`,
      `Totale stimato: ${formatItNumber(totalPrice, 2)} €`,
      '',
      '(Allegherò la fotografia del lotto se necessario.)',
    ];
    const subject = encodeURIComponent('Richiesta preventivo rigenerazione prese – GRIT_LAB');
    const body = encodeURIComponent(lines.join('\n'));
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="w-full max-w-[780px] mx-auto flex flex-col gap-4">
      <div className="bg-[#1c1f24] border border-[#2e333c] rounded-[13px] p-[17px]">
        <h3
          className="font-bold tracking-[0.5px] m-0 mb-3 text-[#f3f4f6]"
          style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: 25 }}
        >
          01. Fotografia del lotto
        </h3>

        <div className="border border-dashed border-[#5a616d] rounded-[10px] py-[25px] px-[14px] text-center bg-[#16181c]">
          <strong className="text-sm text-[#f3f4f6]">Carica una fotografia dall’alto</strong>
          <p className="text-[#a1a7b3] text-xs leading-[1.5] my-2">
            Disponi le prese su un piano accanto a un foglio A4 interamente visibile.
          </p>

          <div className="flex gap-[9px] flex-wrap justify-center mt-[13px]">
            <label
              htmlFor="photoInput"
              className="inline-flex justify-center items-center gap-2 border-0 rounded-lg py-[13px] px-[20px] text-[13px] font-bold bg-[#ff7626] text-[#141619] hover:brightness-110 transition cursor-pointer whitespace-nowrap"
            >
              SCATTA / SCEGLI FOTO
            </label>
          </div>

          <input
            ref={photoInputRef}
            id="photoInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {selectedImage && (
          <MeasurementCanvas
            imageUrl={selectedImage.dataUrl}
            imageWidth={selectedImage.width}
            imageHeight={selectedImage.height}
            maskBufWidth={selectedImage.pixelBuffer?.width ?? 1}
            maskBufHeight={selectedImage.pixelBuffer?.height ?? 1}
            a4Corners={a4Corners}
            objects={detectedObjects}
            useRefinedMask={useRefinedMask}
            editingA4={editingA4}
            activeObjectId={activeObjectId}
            onSelectObject={setActiveObjectId}
            onUpdateA4Corner={(index, point) =>
              setA4Corners((prev) => prev.map((p, i) => (i === index ? point : p)))
            }
            onAddA4Point={(point) => {
              if (a4Corners.length < 4) {
                setA4Corners((prev) => [...prev, point]);
              }
            }}
            onUpdateObjectVertex={(objectId, vertexIndex, point) =>
              setRawObjects((prev) =>
                prev.map((obj) =>
                  obj.id === objectId
                    ? {
                        ...obj,
                        points: obj.points.map((p, i) => (i === vertexIndex ? point : p)),
                      }
                    : obj
                )
              )
            }
            onFinishObjectVertexDrag={rebuildSingleMask}
          />
        )}

        <div className="flex gap-[9px] flex-wrap justify-center mt-[13px]">
          <button
            type="button"
            onClick={analyzePhoto}
            disabled={!selectedImage || analyzing}
            className="inline-flex justify-center items-center gap-2 border-0 rounded-lg py-[13px] px-[18px] text-[13px] font-bold bg-[#ff7626] text-[#141619] hover:brightness-110 disabled:opacity-45 disabled:cursor-not-allowed transition whitespace-nowrap"
          >
            {analyzing ? 'ANALISI IN CORSO...' : 'ANALIZZA SUPERFICI'}
          </button>

          <button
            type="button"
            onClick={resetApp}
            className="inline-flex justify-center items-center gap-2 rounded-lg py-[13px] px-[18px] text-[13px] font-bold bg-[#24282f] border border-[#383e48] text-[#f3f4f6] hover:bg-[#2d323b] transition whitespace-nowrap"
          >
            NUOVA FOTO
          </button>

          {selectedImage && detectedObjects.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setEditingA4((v) => !v)}
                className={`inline-flex justify-center items-center gap-2 rounded-lg py-[13px] px-[18px] text-[13px] font-bold border transition whitespace-nowrap ${
                  editingA4
                    ? 'bg-[#1d2e24] border-[#63c58a] text-[#63c58a]'
                    : 'bg-[#24282f] border-[#383e48] text-[#f3f4f6]'
                }`}
              >
                {editingA4 ? 'FINE A4' : 'REGOLA A4'}
              </button>

              <button
                type="button"
                onClick={() => setUseRefinedMask((v) => !v)}
                className={`inline-flex justify-center items-center gap-2 rounded-lg py-[13px] px-[18px] text-[13px] font-bold border transition whitespace-nowrap ${
                  useRefinedMask
                    ? 'bg-[#2d241e] border-[#ff7626] text-[#ff7626]'
                    : 'bg-[#24282f] border-[#383e48] text-[#a1a7b3]'
                }`}
              >
                {useRefinedMask ? 'BORDI AFFINATI: ON' : 'BORDI AFFINATI: OFF'}
              </button>
            </>
          )}
        </div>

        {statusMessage && (
          <div
            className={`p-[13px] rounded-lg text-xs leading-[1.5] mt-[14px] text-center ${
              statusType === 'error'
                ? 'text-[#ff9a87] bg-[#392522]'
                : statusType === 'success'
                ? 'text-[#63c58a] bg-[#232a27]'
                : 'text-[#a1a7b3] bg-[#24282f]'
            }`}
          >
            {statusMessage}
          </div>
        )}
      </div>

      {detectedObjects.length > 0 && (
        <div className="bg-[#1c1f24] border border-[#2e333c] rounded-[13px] p-[17px]">
          <h3
            className="font-bold tracking-[0.5px] m-0 mb-3 text-[#f3f4f6]"
            style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: 25 }}
          >
            02. Superfici riconosciute
          </h3>

          {calibrator && (
            <div className="text-[11px] text-[#a1a7b3] pb-3 border-b border-[#2e333c]">
              Calibrazione A4 (623,7 cm²){' · '}
              {calibrator.info.method === 'homography'
                ? `Correzione prospettica attiva (inclinazione ~${calibrator.info.tiltEstimatePct}%)`
                : 'Stima planare'}
              {' · '}
              {useRefinedMask ? 'Maschera pixel anti-ombra' : 'Area poligonale AI'}
            </div>
          )}

          <div>
            {detectedObjects.map((item, idx) => {
              const areaCm2 = getObjectAreaCm2(item);
              return (
                <div
                  key={item.id}
                  className="flex justify-between items-center gap-3 py-[13px] border-b border-[#2e333c] last:border-b-0 text-[13px]"
                >
                  <label className="flex items-center gap-[9px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() =>
                        setRawObjects((prev) =>
                          prev.map((obj) =>
                            obj.id === item.id ? { ...obj, selected: !obj.selected } : obj
                          )
                        )
                      }
                      className="accent-[#ff7626] w-[17px] h-[17px]"
                    />
                    <span className="font-bold text-[#ff7626] font-mono tabular-nums">
                      {idx + 1}.
                    </span>
                    <span
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveObjectId(activeObjectId === item.id ? null : item.id);
                      }}
                    >
                      {item.label}
                    </span>
                  </label>

                  <span className="font-mono font-semibold whitespace-nowrap tabular-nums text-[#f3f4f6]">
                    {formatItNumber(areaCm2 / 10000, 4)} m² ({formatItNumber(areaCm2, 1)} cm²)
                  </span>
                </div>
              );
            })}
          </div>

          <div className="bg-[#2a221c] border border-[#6e4025] rounded-[10px] p-[17px] mt-[17px]">
            <div className="flex justify-between gap-[10px] my-[7px] text-[13px] text-[#dedede]">
              <span>Superficie stimata</span>
              <strong className="font-mono tabular-nums">{formatItNumber(totalM2, 4)} m²</strong>
            </div>

            <div
              className="text-[#ff7626] font-extrabold text-right mt-2 tabular-nums"
              style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: 38 }}
            >
              {formatItNumber(totalPrice, 2)} €
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <a
              href={buildMailtoQuote()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#3a404a] bg-[#24282f] hover:bg-[#2d323b] text-xs font-semibold text-[#f3f4f6] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#ff7626]" />
              <span>Invia stima via email</span>
            </a>
          </div>

          <div className="text-[#d2d5da] text-[12px] leading-[1.6] mt-[14px] pt-[12px] border-t border-[#2e333c] text-center italic">
            Questo preventivo, per quanto attendibile, dovrà sempre essere convalidato in fase di ricezione del materiale presso il nostro stabilimento.
          </div>

          <div className="text-[#a1a7b3] text-[11px] leading-[1.6] mt-[10px]">
            Puoi escludere un oggetto dal totale togliendo la spunta.
            Clicca "REGOLA A4" per trascinare i 4 angoli verdi del foglio A4 oppure tocca il numero di una presa per affinarne i vertici.
          </div>
        </div>
      )}
    </div>
  );
}
