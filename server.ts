import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const DIST_DIR = path.resolve(process.cwd(), 'dist');

const ALLOWED_COLLAB_TYPES = new Set([
  'Formation',
  'Conférence',
  'Recherche',
  'Partenariat',
  'Projet Wikimedia',
  'Consultation',
  'Autre',
]);

// Sliding-window rate limiter for contact submissions (in-memory)
const contactRateLimit = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function readJsonSafe<T>(filename: string): T | null {
  const safeName = path.basename(filename);
  const fullPath = path.resolve(DATA_DIR, safeName);
  if (!fullPath.startsWith(DATA_DIR + path.sep)) {
    return null;
  }
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as T;
  } catch {
    return null;
  }
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function cleanInput(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host === '169.254.169.254'
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function createApp() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  // Serve cached Wikimedia Commons images and public assets
  if (fs.existsSync(PUBLIC_DIR)) {
    app.use(
      express.static(PUBLIC_DIR, {
        setHeaders: (res, filePath) => {
          if (filePath.toLowerCase().endsWith('.jfif')) {
            res.setHeader('Content-Type', 'image/jpeg');
          }
        },
      })
    );
  }

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/api/wikimedia/profile', (_req, res) => {
    const report = readJsonSafe<Record<string, unknown>>('profile-report.json');
    const analysis = readJsonSafe<Record<string, unknown>>('contributions-analysis.json');
    const commons = readJsonSafe<Record<string, unknown>>('commons-files.json');

    if (!report || !analysis) {
      res.status(503).json({
        ok: false,
        error: 'Les données Wikimedia en cache ne sont pas disponibles.',
      });
      return;
    }

    res.json({
      ok: true,
      report,
      analysis: {
        analyzedAt: analysis.analyzedAt,
        sourceSyncedAt: analysis.sourceSyncedAt,
        totalGlobalEdits: analysis.totalGlobalEdits,
        activeWikisCount: analysis.activeWikisCount,
        yearlyDistributionFromSample: analysis.yearlyDistributionFromSample,
        campaignHashtags: analysis.campaignHashtags,
        createdArticlesFrCount: analysis.createdArticlesFrCount,
        createdArticlesFr: Array.isArray(analysis.createdArticlesFr)
          ? analysis.createdArticlesFr.slice(0, 36)
          : [],
        createdArticlesFonCount: analysis.createdArticlesFonCount,
        createdArticlesFon: Array.isArray(analysis.createdArticlesFon)
          ? analysis.createdArticlesFon.slice(0, 20)
          : [],
      },
      commons: commons
        ? {
            syncedAt: commons.syncedAt,
            totalFetchedFiles: commons.totalFetchedFiles,
            mimeBreakdown: commons.mimeBreakdown,
            pdfs: Array.isArray(commons.files)
              ? commons.files.filter((f: any) => f.mime === 'application/pdf')
              : [],
            featuredPhotos: Array.isArray(commons.files)
              ? commons.files.filter((f: any) => f.localPath).slice(0, 12)
              : [],
          }
        : null,
    });
  });

  app.get('/api/contact/status', (_req, res) => {
    const hasResend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_RECIPIENT_EMAIL);
    const hasWebhook = Boolean(
      process.env.CONTACT_WEBHOOK_URL && isSafeHttpsUrl(process.env.CONTACT_WEBHOOK_URL)
    );
    res.json({
      configured: hasResend || hasWebhook,
      directEmail: 'krachadabdel@gmail.com',
    });
  });

  app.post('/api/contact', async (req, res) => {
    const ip = req.ip || 'unknown';
    const now = Date.now();
    const recent = (contactRateLimit.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
    if (recent.length >= RATE_MAX_REQUESTS) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Trop de tentatives récentes. Veuillez patienter quelques minutes avant de réessayer.',
      });
      return;
    }
    recent.push(now);
    contactRateLimit.set(ip, recent);

    const body = req.body ?? {};
    // Honeypot anti-spam trap
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({
        ok: false,
        code: 'SPAM_DETECTED',
        message: 'Requête rejetée par le filtre antispam.',
      });
      return;
    }

    // Minimum human dwell check
    const elapsedMs = Number(body.elapsedMs ?? 0);
    if (!Number.isFinite(elapsedMs) || elapsedMs < 1500) {
      res.status(400).json({
        ok: false,
        code: 'TOO_FAST',
        message: 'Soumission trop rapide. Veuillez vérifier votre message puis réessayer.',
      });
      return;
    }

    const name = cleanInput(body.name, 120);
    const email = cleanInput(body.email, 160);
    const organization = cleanInput(body.organization, 160);
    const subject = cleanInput(body.subject, 180);
    const collaborationType = cleanInput(body.collaborationType, 60);
    const message = cleanInput(body.message, 4000);

    if (name.length < 2) {
      res.status(400).json({ ok: false, message: 'Veuillez indiquer votre nom complet.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, message: 'Veuillez fournir une adresse courriel valide.' });
      return;
    }
    if (subject.length < 3) {
      res.status(400).json({ ok: false, message: 'Veuillez préciser l’objet de votre demande.' });
      return;
    }
    if (!ALLOWED_COLLAB_TYPES.has(collaborationType)) {
      res.status(400).json({ ok: false, message: 'Type de collaboration invalide.' });
      return;
    }
    if (message.length < 20) {
      res.status(400).json({
        ok: false,
        message: 'Votre message doit contenir au moins 20 caractères afin de contextualiser votre demande.',
      });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'portfolio@abdelkarim.org';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendKey && recipientEmail && isValidEmail(recipientEmail)) {
      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [recipientEmail],
            reply_to: email,
            subject: `[Portfolio Abdel KARIM] ${collaborationType} — ${subject}`,
            text: [
              `Nom : ${name}`,
              `Courriel : ${email}`,
              `Organisation : ${organization || 'Non précisée'}`,
              `Type de collaboration : ${collaborationType}`,
              '',
              message,
            ].join('\n'),
          }),
          signal: AbortSignal.timeout(10000),
        });

        if (!resendResponse.ok) {
          throw new Error(`Resend HTTP ${resendResponse.status}`);
        }

        res.json({
          ok: true,
          message: 'Votre message a bien été transmis. Abdel KARIM vous répondra dans les meilleurs délais.',
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          code: 'DELIVERY_ERROR',
          message:
            'Le service de messagerie a rencontré une erreur temporaire. Vous pouvez écrire directement à krachadabdel@gmail.com.',
        });
        return;
      }
    }

    if (webhookUrl && isSafeHttpsUrl(webhookUrl)) {
      try {
        const hookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            organization,
            subject,
            collaborationType,
            message,
            receivedAt: new Date().toISOString(),
          }),
          signal: AbortSignal.timeout(10000),
        });
        if (!hookRes.ok) {
          throw new Error(`Webhook HTTP ${hookRes.status}`);
        }
        res.json({
          ok: true,
          message: 'Votre demande a bien été transmise au secrétariat de collaboration.',
        });
        return;
      } catch {
        res.status(502).json({
          ok: false,
          code: 'DELIVERY_ERROR',
          message:
            'Le relais de transmission est momentanément indisponible. Merci de contacter directement krachadabdel@gmail.com.',
        });
        return;
      }
    }

    // Never simulate a fake email delivery when no mail transport is configured
    res.status(503).json({
      ok: false,
      code: 'DELIVERY_NOT_CONFIGURED',
      message:
        'Le relais serveur d’envoi d’e-mails n’est pas configuré sur cette instance (RESEND_API_KEY ou CONTACT_WEBHOOK_URL requis). Utilisez le bouton d’envoi direct vers krachadabdel@gmail.com ci-dessous.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur portfolio Abdel KARIM actif sur http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Erreur critique au démarrage du serveur :', err);
  process.exit(1);
});
