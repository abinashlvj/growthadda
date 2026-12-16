import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cashfreeConfigHandler from './api/payments/config';
import createCashfreeOrderHandler from './api/payments/create-order';
import cashfreeDownloadHandler from './api/payments/download';
import verifyCashfreeOrderHandler from './api/payments/verify-order';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const SUPPORT_RECIPIENT_EMAIL = 'support@growthadda.in';

const TOPIC_LABELS: Record<string, string> = {
  opt1: 'PDF Workbook Download Issue',
  opt2: 'Payment Verification / Receipt',
  opt3: 'Harmonium or Keyboard Question',
  opt4: 'Duplicate Payment Issue',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.all('/api/payments/config', (req, res) => {
    void cashfreeConfigHandler(req, res);
  });
  app.all('/api/payments/create-order', (req, res) => {
    void createCashfreeOrderHandler(req, res);
  });
  app.all('/api/payments/verify-order', (req, res) => {
    void verifyCashfreeOrderHandler(req, res);
  });
  app.all('/api/payments/download', (req, res) => {
    void cashfreeDownloadHandler(req, res);
  });

  app.post('/api/support', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many support requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const rawName = typeof body?.name === 'string' ? stripLineBreaks(body.name) : '';
    const rawEmail = typeof body?.email === 'string' ? stripLineBreaks(body.email) : '';
    const rawTopic = typeof body?.topic === 'string' ? body.topic.trim() : '';
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!rawName || rawName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please provide a valid name.' });
      return;
    }

    if (!rawEmail || rawEmail.length > 254 || !EMAIL_PATTERN.test(rawEmail)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }

    const topicLabel = TOPIC_LABELS[rawTopic];
    if (!topicLabel) {
      res.status(400).json({ ok: false, error: 'Please select a valid support topic.' });
      return;
    }

    if (!rawMessage || rawMessage.length > 4000) {
      res.status(400).json({ ok: false, error: 'Please enter your support message.' });
      return;
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser;

    if (!smtpHost || !smtpUser || !smtpPass || !smtpFrom) {
      res.status(200).json({
        ok: true,
        delivery: 'mailto_fallback',
        recipient: SUPPORT_RECIPIENT_EMAIL,
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: smtpFrom,
        to: SUPPORT_RECIPIENT_EMAIL,
        replyTo: rawEmail,
        subject: `[Growth Adda Support] ${topicLabel} — ${rawName}`,
        text: [
          'New Support Request from Growth Adda Website',
          '',
          `Name: ${rawName}`,
          `Email: ${rawEmail}`,
          `Topic: ${topicLabel}`,
          '',
          'Message:',
          rawMessage,
        ].join('\n'),
      });

      res.status(200).json({
        ok: true,
        delivery: 'smtp',
        recipient: SUPPORT_RECIPIENT_EMAIL,
      });
    } catch (error) {
      console.error('Support email dispatch failed:', error);
      res.status(502).json({
        ok: false,
        error: 'Unable to send email right now. Please try your email app or retry shortly.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
