import 'dotenv/config';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const SUBMISSIONS_FILE = path.resolve(DATA_DIR, 'submissions.jsonl');
const ALLOWED_TYPES = new Set([
  'contact',
  'speaking',
  'consultation',
  'foundation-apply',
  'foundation-partner',
  'talent-network',
  'newsletter',
  'rsvp',
  'testimonial',
]);

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

async function persistSubmission(record: Record<string, unknown>) {
  if (!SUBMISSIONS_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(SUBMISSIONS_FILE, `${JSON.stringify(record)}\n`, 'utf8');
}

async function sendNotificationEmail(record: {
  id: string;
  type: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  details: Record<string, string>;
  createdAt: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.NOTIFICATION_EMAIL?.trim() || 'davidwaihenya254@gmail.com';
  if (!apiKey || apiKey.startsWith('MY_')) {
    return false;
  }

  const detailRows = Object.entries(record.details)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;border:1px solid #1e293b;color:#94a3b8;font-weight:bold;">${escapeHtml(k)}</td><td style="padding:6px 12px;border:1px solid #1e293b;color:#f8fafc;">${escapeHtml(v)}</td></tr>`
    )
    .join('');

  const html = `
    <div style="font-family:system-ui,sans-serif;background:#060813;color:#e2e8f0;padding:24px;border-radius:12px;">
      <h2 style="color:#00a8ff;margin:0 0 12px;">New Website Submission (${escapeHtml(record.type)})</h2>
      <p style="margin:0 0 16px;color:#94a3b8;">Received at ${escapeHtml(record.createdAt)} · ID ${escapeHtml(record.id)}</p>
      <table style="border-collapse:collapse;width:100%;max-width:640px;">
        <tr><td style="padding:6px 12px;border:1px solid #1e293b;color:#94a3b8;font-weight:bold;">Name</td><td style="padding:6px 12px;border:1px solid #1e293b;color:#f8fafc;">${escapeHtml(record.name || 'Not provided')}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #1e293b;color:#94a3b8;font-weight:bold;">Email</td><td style="padding:6px 12px;border:1px solid #1e293b;color:#f8fafc;">${escapeHtml(record.email)}</td></tr>
        <tr><td style="padding:6px 12px;border:1px solid #1e293b;color:#94a3b8;font-weight:bold;">Subject</td><td style="padding:6px 12px;border:1px solid #1e293b;color:#f8fafc;">${escapeHtml(record.subject || 'None')}</td></tr>
        ${detailRows}
      </table>
      ${
        record.message
          ? `<div style="margin-top:16px;padding:12px;background:#0e1424;border-left:3px solid #00a8ff;"><strong style="color:#fff;">Message:</strong><p style="margin:8px 0 0;white-space:pre-wrap;color:#cbd5e1;">${escapeHtml(record.message)}</p></div>`
          : ''
      }
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL?.trim() || 'Website Inquiries <onboarding@resend.dev>',
        to: [recipient],
        reply_to: record.email,
        subject: `[David Waihenya] ${record.type}: ${record.subject || record.name || record.email}`,
        html,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/inquiries', async (req, res) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const type = cleanString(body.type, 40);
      const email = cleanString(body.email, 254).toLowerCase();
      const name = cleanString(body.name, 140);
      const subject = cleanString(body.subject, 240);
      const message = cleanString(body.message, 4000);

      if (!ALLOWED_TYPES.has(type)) {
        return res.status(400).json({ ok: false, error: 'Unsupported submission type.' });
      }
      if (!isValidEmail(email)) {
        return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      }

      const rawDetails =
        body.details && typeof body.details === 'object' && !Array.isArray(body.details)
          ? (body.details as Record<string, unknown>)
          : {};
      const details: Record<string, string> = {};
      for (const [key, val] of Object.entries(rawDetails).slice(0, 15)) {
        const cleanKey = cleanString(key, 60);
        const cleanVal = cleanString(typeof val === 'number' ? String(val) : val, 1000);
        if (cleanKey && cleanVal) {
          details[cleanKey] = cleanVal;
        }
      }

      const record = {
        id: `inq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        type,
        name,
        email,
        subject,
        message,
        details,
        createdAt: new Date().toISOString(),
      };

      await persistSubmission(record);
      const emailSent = await sendNotificationEmail(record);

      return res.status(201).json({
        ok: true,
        id: record.id,
        emailSent,
        message: emailSent
          ? 'Your inquiry was delivered to David Waihenya.'
          : 'Your inquiry has been recorded. For an instant reply, you can also tap Send via WhatsApp below.',
      });
    } catch {
      return res.status(500).json({ ok: false, error: 'Could not process your request right now.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
