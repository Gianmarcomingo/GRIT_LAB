import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    a4_found: {
      type: 'boolean',
      description: 'True if a flat rectangular A4 paper sheet reference is visible in the photo.',
    },
    a4_note: {
      type: 'string',
      description: 'Short Italian note about A4 visibility or framing issues (empty string if clearly visible).',
    },
    a4_corners: {
      type: 'array',
      description:
        'Exactly 4 corners of the flat A4 sheet in clockwise order (top-left, top-right, bottom-right, bottom-left) in normalized 0..1000 image coordinates. Empty array if not found.',
      items: {
        type: 'object',
        properties: {
          x: { type: 'number', description: 'Horizontal coordinate from 0 (left) to 1000 (right).' },
          y: { type: 'number', description: 'Vertical coordinate from 0 (top) to 1000 (bottom).' },
        },
        required: ['x', 'y'],
      },
    },
    objects: {
      type: 'array',
      description: 'Every distinct climbing hold, volume, or object placed on the floor beside the A4 sheet (do NOT include the A4 sheet itself).',
      items: {
        type: 'object',
        properties: {
          label: {
            type: 'string',
            description: 'Short descriptive Italian label, e.g. "Presa arancione grande", "Volume triangolare grigio", "Tacca rossa".',
          },
          polygon: {
            type: 'array',
            description:
              'Ordered vertices tracing the tight outer silhouette of the object (exclude cast shadows on the floor). Use 8 to 24 points for curved shapes, 4 to 8 for angular volumes. Coordinates normalized 0..1000.',
            items: {
              type: 'object',
              properties: {
                x: { type: 'number', description: 'Horizontal coordinate from 0 (left) to 1000 (right).' },
                y: { type: 'number', description: 'Vertical coordinate from 0 (top) to 1000 (bottom).' },
              },
              required: ['x', 'y'],
            },
          },
        },
        required: ['label', 'polygon'],
      },
    },
  },
  required: ['a4_found', 'a4_note', 'a4_corners', 'objects'],
} as const;

const SYSTEM_INSTRUCTION = `Sei un assistente tecnico esperto di misurazione fotogrammetrica per il restauro e la rigeneratura di prese d'arrampicata (GRIT_LAB).

Analizza attentamente la fotografia dall'alto di oggetti/prese d'arrampicata disposti su un pavimento accanto a un foglio A4 di riferimento (21,0 × 29,7 cm).

REGOLE CRITICHE DI PRECISIONE:
1. Sistema di coordinate: ogni punto è un oggetto { "x", "y" } dove:
   - x va da 0 (bordo sinistro) a 1000 (bordo destro).
   - y va da 0 (bordo superiore) a 1000 (bordo inferiore).
   NON invertire mai x e y.
2. Foglio A4: individua i 4 vertici esatti degli angoli del foglio A4 bianco/rettangolare in senso orario (alto-sinistra, alto-destra, basso-destra, basso-sinistra). Segui esattamente il bordo reale del foglio di carta, ignorando eventuali ombre. Se il foglio è tagliato o non visibile, imposta a4_found=false e spiega brevemente il motivo in italiano in a4_note.
3. Oggetti / prese da misurare: trova OGNI presa, volume o oggetto separato poggiato sul pavimento. NON includere il foglio A4 nell'elenco objects. NON includere oggetti di sfondo estranei al lotto da misurare se chiaramente fuori dall'area (es. piedi, bordi della stanza).
4. Contorni poligonali: traccia il contorno esterno stretto e preciso della superficie superiore/visibile dell'oggetto, ESCLUDENDO l'ombra proiettata sul pavimento. Usa abbastanza vertici (8-24 per forme curve/irregolari, 4-8 per volumi poligonali) in ordine sequenziale lungo il perimetro.
5. Etichette: scrivi in italiano etichette concise e distinguibili (colore e forma/dimensione, es. "Presa rossa curva", "Volume legno triangolare", "Blocco blu grande").`;

function clampPoint(p: { x?: unknown; y?: unknown }): { x: number; y: number } | null {
  const x = Number(p?.x);
  const y = Number(p?.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return {
    x: Math.max(0, Math.min(1000, x)),
    y: Math.max(0, Math.min(1000, y)),
  };
}

function createApp() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.post('/api/analyze', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error: 'Chiave API Gemini non configurata sul server. Verifica il pannello Secrets.',
      });
      return;
    }

    const { image, mimeType } = req.body ?? {};
    if (typeof image !== 'string' || image.length < 32) {
      res.status(400).json({ error: 'Immagine mancante o non valida.' });
      return;
    }

    const safeMime =
      typeof mimeType === 'string' && /^image\/(jpeg|jpg|png|webp)$/i.test(mimeType)
        ? mimeType === 'image/jpg'
          ? 'image/jpeg'
          : mimeType
        : 'image/jpeg';

    const MODEL_FALLBACKS = [
      { model: 'gemini-helium', thinkingLevel: 'medium' as const },
      { model: 'gemini-4-hydrogen', thinkingLevel: 'medium' as const },
      { model: 'gemini-3.5-flash-lite', thinkingLevel: 'medium' as const },
    ];

    const isTransientDemandError = (err: any) => {
      const status = Number(err?.status);
      const msg = String(err?.message || '').toLowerCase();
      return (
        status === 429 ||
        status === 503 ||
        status === 504 ||
        msg.includes('high demand') ||
        msg.includes('unavailable') ||
        msg.includes('overloaded') ||
        msg.includes('temporarily')
      );
    };

    try {
      let interaction: any = null;
      let lastError: any = null;

      for (const candidate of MODEL_FALLBACKS) {
        try {
          interaction = await ai.interactions.create({
            model: candidate.model,
            system_instruction: SYSTEM_INSTRUCTION,
            input: [
              {
                type: 'image',
                mime_type: safeMime,
                data: image,
              },
              {
                type: 'text',
                text: 'Individua i 4 angoli del foglio A4 e i contorni poligonali precisi di tutte le prese o oggetti da misurare poggiati vicino ad esso.',
              },
            ],
            generation_config: {
              thinking_level: candidate.thinkingLevel,
            },
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema: ANALYSIS_SCHEMA,
            },
            store: false,
          });
          break;
        } catch (err: any) {
          lastError = err;
          if (!isTransientDemandError(err)) {
            throw err;
          }
          console.warn(
            `Modello ${candidate.model} occupato (${err?.status || 'transient'}), provo fallback...`
          );
          await new Promise((resolve) => setTimeout(resolve, 600));
        }
      }

      if (!interaction) {
        throw lastError || new Error('Servizio temporaneamente sovraccarico.');
      }

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'Il modello non ha restituito risultati per questa fotografia.',
        });
        return;
      }

      let parsed: any;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        res.status(502).json({
          error: 'La risposta del modello non è un JSON valido. Riprova con una foto più nitida.',
        });
        return;
      }

      const rawCorners = Array.isArray(parsed?.a4_corners) ? parsed.a4_corners : [];
      const a4Corners = rawCorners
        .map(clampPoint)
        .filter((p: { x: number; y: number } | null): p is { x: number; y: number } => p !== null);

      const rawObjects = Array.isArray(parsed?.objects) ? parsed.objects : [];
      const objects = rawObjects
        .map((item: any, idx: number) => {
          const polygon = (Array.isArray(item?.polygon) ? item.polygon : [])
            .map(clampPoint)
            .filter((p: { x: number; y: number } | null): p is { x: number; y: number } => p !== null);
          return {
            label:
              typeof item?.label === 'string' && item.label.trim().length > 0
                ? item.label.trim()
                : `Oggetto ${idx + 1}`,
            polygon,
          };
        })
        .filter((item: { label: string; polygon: { x: number; y: number }[] }) => item.polygon.length >= 3);

      res.json({
        a4Found: Boolean(parsed?.a4_found) && a4Corners.length >= 3,
        a4Note: typeof parsed?.a4_note === 'string' ? parsed.a4_note.trim() : '',
        a4Corners,
        objects,
      });
    } catch (err: any) {
      const status = Number(err?.status) || 500;
      const msg = String(err?.message || '');
      console.error('Errore /api/analyze:', status, msg);

      if (status === 403 || status === 400 && msg.toLowerCase().includes('api_key')) {
        res.status(status).json({
          error: 'Chiave API Gemini non valida o non autorizzata. Verifica Settings > Secrets.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: 'Limite di richieste Gemini raggiunto momentaneamente. Attendi qualche secondo e riprova.',
        });
        return;
      }

      res.status(500).json({
        error: msg || 'Errore durante l’analisi dell’immagine.',
      });
    }
  });

  return app;
}

async function start() {
  const app = createApp();

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('/{*splat}', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GRIT_LAB server in ascolto su http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Impossibile avviare il server GRIT_LAB:', err);
  process.exit(1);
});
