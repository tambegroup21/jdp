import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import {
  buildQuotationReference,
  type SanitizedQuotation,
  validateQuotationInput,
} from './src/shared/quotation';
import { createRateLimiter, isSafeWebhookUrl, securityHeaders } from './server/security';

dotenv.config();

interface StoredQuotation extends SanitizedQuotation {
  referenceId: string;
  createdAt: string;
}

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const appRoot = process.cwd();
const dataDir = path.resolve(appRoot, 'data');
const storePath = path.resolve(dataDir, 'quotations.json');

if (!storePath.startsWith(dataDir + path.sep)) {
  throw new Error('Invalid storage path configuration.');
}

function readStoredQuotations(): StoredQuotation[] {
  if (!fs.existsSync(storePath)) return [];
  const raw = fs.readFileSync(storePath, 'utf-8');
  if (!raw.trim()) return [];
  const parsed: unknown = JSON.parse(raw);
  return Array.isArray(parsed) ? (parsed as StoredQuotation[]) : [];
}

function persistQuotation(entry: StoredQuotation): void {
  fs.mkdirSync(dataDir, { recursive: true });
  const existing = readStoredQuotations();
  existing.push(entry);
  const tempPath = path.resolve(dataDir, `.quotations.${crypto.randomBytes(6).toString('hex')}.tmp`);
  if (!tempPath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid temp file path.');
  }
  fs.writeFileSync(tempPath, JSON.stringify(existing, null, 2), { encoding: 'utf-8', mode: 0o600 });
  fs.renameSync(tempPath, storePath);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveCanonicalBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  const safeHost = host.replace(/[^a-zA-Z0-9.\-:]/g, '');
  const safeProto = proto === 'https' ? 'https' : 'http';
  return `${safeProto}://${safeHost}`;
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(securityHeaders);
  app.use(express.json({ limit: '16kb' }));

  const quotationLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 5,
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/quotations', quotationLimiter, async (req, res) => {
    try {
      const body = req.body;
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        res.status(400).json({
          ok: false,
          error: 'invalid_payload',
          message: 'अवैध माहिती पाठवली गेली आहे. कृपया फॉर्म तपासून पुन्हा प्रयत्न करा.',
        });
        return;
      }

      const validation = validateQuotationInput(body);
      if (!validation.ok) {
        res.status(400).json({
          ok: false,
          error: 'validation_failed',
          errors: validation.errors,
        });
        return;
      }

      if (validation.isSpam) {
        res.status(400).json({
          ok: false,
          error: 'submission_rejected',
          message: 'विनंती स्वीकारता आली नाही. कृपया पुन्हा प्रयत्न करा.',
        });
        return;
      }

      const now = Date.now();
      const referenceId = buildQuotationReference(now, crypto.randomBytes(3).toString('hex'));
      const entry: StoredQuotation = {
        ...validation.data,
        referenceId,
        createdAt: new Date(now).toISOString(),
      };

      persistQuotation(entry);

      let forwardedToWebhook = false;
      const webhookUrl = process.env.QUOTATION_WEBHOOK_URL?.trim() || '';
      if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 5000);
          const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry),
            signal: controller.signal,
          });
          clearTimeout(timer);
          forwardedToWebhook = response.ok;
        } catch {
          forwardedToWebhook = false;
        }
      }

      res.status(201).json({
        ok: true,
        referenceId: entry.referenceId,
        createdAt: entry.createdAt,
        forwardedToWebhook,
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: 'server_error',
        message: 'तुमची विनंती जतन करताना तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा.',
      });
    }
  });

  app.get('/robots.txt', (_req, res) => {
    const filePath = path.resolve(appRoot, isProduction ? 'dist' : 'public', 'robots.txt');
    res.type('text/plain').sendFile(filePath);
  });

  app.get('/sitemap.xml', (_req, res) => {
    const filePath = path.resolve(appRoot, isProduction ? 'dist' : 'public', 'sitemap.xml');
    res.type('application/xml').sendFile(filePath);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(appRoot, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'not_found' });
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Jadhav Decor & Painting server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
