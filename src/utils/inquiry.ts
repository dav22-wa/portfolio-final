export type InquiryType =
  | 'contact'
  | 'speaking'
  | 'consultation'
  | 'foundation-apply'
  | 'foundation-partner'
  | 'talent-network'
  | 'newsletter'
  | 'rsvp'
  | 'testimonial';

export interface InquiryPayload {
  type: InquiryType;
  email: string;
  name?: string;
  subject?: string;
  message?: string;
  details?: Record<string, string>;
}

export interface InquiryResult {
  ok: boolean;
  id?: string;
  emailSent?: boolean;
  message?: string;
  error?: string;
}

export const WHATSAPP_NUMBER = '254792477722';
export const CONTACT_EMAIL = 'davidwaihenya254@gmail.com';

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as InquiryResult;
    if (!response.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || 'Unable to send your submission right now.',
      };
    }
    return data;
  } catch {
    return {
      ok: false,
      error: 'Connection issue while sending. You can also reach Dave directly via WhatsApp or email.',
    };
  }
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function downloadSpeakerMediaKit(): void {
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>David Waihenya — Speaker Media Kit</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
    .header { border-bottom: 3px solid #00a8ff; padding-bottom: 18px; margin-bottom: 28px; }
    .kicker { color: #0284c7; font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; }
    h1 { margin: 6px 0 4px; font-size: 32px; letter-spacing: -0.02em; }
    h2 { margin-top: 28px; font-size: 18px; color: #0284c7; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
    .meta { color: #475569; font-size: 14px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 8px; }
    .box { background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #00a8ff; padding: 14px 18px; border-radius: 8px; margin: 16px 0; }
    @media print { body { margin: 20px; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="kicker">Official Speaker Media Kit · 2026</div>
    <h1>David Waihenya</h1>
    <div class="meta">AI Developer &amp; Systems Builder · Mozilla Responsible Computing Challenge Winner · BSc Computer Science (First Class Honours)</div>
  </div>

  <h2>Short Event Bio (For MC &amp; Programs)</h2>
  <div class="box">
    David Waihenya is an AI developer, author, and founder of Davamos Tech and AI Solution Studio. Graduating with First Class Honours in Computer Science from the University of Embu after starting with zero prior coding experience, he won the Mozilla Responsible Computing Challenge 2024 for building offline-capable crop disease detection tools serving Kenyan smallholder farmers. Today he builds practical AI systems for African businesses and speaks on applied technology, deliberate execution, and youth empowerment.
  </div>

  <h2>Signature Keynote Topics</h2>
  <ul>
    <li><strong>Real Stories. Real Tactics: Building Applied AI from Kenya</strong> — Moving beyond hype to practical AI tools that save time and revenue for local organizations.</li>
    <li><strong>From Zero Experience to First Class Impact</strong> — How deliberate practice, ownership, and relentless execution bridge the gap from campus to global recognition.</li>
    <li><strong>Practical AI Leverage on a Lean Budget</strong> — Designing dependable software and automation for low-bandwidth, emerging-market environments.</li>
    <li><strong>Responsible Computing in Emerging Markets</strong> — Lessons from the Mozilla Challenge on privacy, trust, and human-centered AI.</li>
  </ul>

  <h2>Audience &amp; Formats</h2>
  <ul>
    <li>In-Person Mainstage Keynotes (Conferences, Summits, Corporate Events)</li>
    <li>Half-Day Practical Masterclasses &amp; Workshops</li>
    <li>University &amp; Youth Tech Assemblies</li>
    <li>Virtual Keynotes &amp; Executive Briefings</li>
  </ul>

  <h2>Booking &amp; Direct Coordination</h2>
  <p>
    <strong>Email:</strong> davidwaihenya254@gmail.com<br />
    <strong>Phone / WhatsApp:</strong> +254 792 477 722<br />
    <strong>Base:</strong> Embu &amp; Nairobi, Kenya (Available Worldwide)
  </p>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'David-Waihenya-Speaker-Media-Kit.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
