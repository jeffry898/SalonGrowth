/**
 * SalonGrowth D1 Worker — Booking Flow Route Handler (v2)
 *
 * Premium WhatsApp appointment booking page.
 * Pure CSS — no external CDN dependencies.
 * Back link goes to /preview/:slug (stays inside app).
 */

import type { Env, RouteHandler, SalonData } from '../types.js';
import { getSalonBySlug } from '../db.js';
import { htmlEscape, buildLogoBlock, cleanPhone, GENIUZLAB_WHATSAPP } from '../themes/base.js';

export const handleBookNow: RouteHandler = async (
  _request: Request,
  env: Env,
  _ctx: ExecutionContext,
  params: Record<string, string>
): Promise<Response> => {
  const slug = params['slug'] ?? '';

  if (!slug) {
    return new Response('Missing slug parameter', { status: 400 });
  }

  try {
    const salon = await getSalonBySlug(env.DB, slug);

    if (!salon) {
      return new Response(bookNotFoundHtml(slug), {
        status: 404,
        headers: { 'Content-Type': 'text/html;charset=UTF-8' },
      });
    }

    const html = renderBookingPage(salon);

    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Cache-Control': 'no-store',
        'X-Salon-Slug': slug,
      },
    });
  } catch (err) {
    console.error('[handleBookNow] Error:', err);
    return new Response('Internal server error', { status: 500 });
  }
};

function renderBookingPage(salon: SalonData): string {
  const primary = salon.primary_color || '#4A90E2';
  const name = salon.business_name;
  const city = salon.city ?? 'Sri Lanka';
  const backUrl = `/preview/${salon.slug}`;

  // Services from featured_services first, then categories
  const servicesRaw = salon.featured_services || '';
  const categoryServices = [salon.service_category_1, salon.service_category_2, salon.service_category_3].filter(Boolean) as string[];
  const services = servicesRaw
    ? servicesRaw.split(',').map(s => s.trim()).filter(Boolean)
    : (categoryServices.length > 0
        ? categoryServices
        : ['Hair Styling & Cut', 'Hair Coloring', 'Facial & Skincare', 'Manicure & Pedicure', 'Bridal Package', 'Makeup & Styling']);

  const serviceOptions = services.map(s => `<option value="${htmlEscape(s)}">${htmlEscape(s)}</option>`).join('\n');
  const telLink = salon.tel_link || (salon.phone_primary ? `tel:${salon.phone_primary}` : '');
  const waTarget = cleanPhone(salon.whatsapp_link || salon.phone_primary) || GENIUZLAB_WHATSAPP;
  const logoHtml = buildLogoBlock(salon, 'lg');

  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>Book an Appointment — ${htmlEscape(name)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --primary: ${htmlEscape(primary)};
      --bg: #070B18;
      --surface: #0F1629;
      --surface2: #161F38;
      --border: rgba(255,255,255,0.08);
      --text: #F0F4FF;
      --muted: #8892B0;
    }
    body {
      font-family: 'Inter', system-ui, sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* ── Top bar ── */
    .book-header {
      background: rgba(15,22,41,0.95);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .back-link {
      display: inline-flex; align-items: center; gap: 6px;
      color: var(--muted); text-decoration: none;
      font-size: 0.88rem; font-weight: 500;
      transition: color 0.2s;
    }
    .back-link:hover { color: var(--text); }
    .salon-badge {
      display: inline-flex; align-items: center; gap: 6px;
      font-size: 0.8rem; color: var(--muted);
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--border);
      padding: 5px 12px; border-radius: 9999px;
    }

    /* ── Main layout ── */
    .book-main {
      flex: 1;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: 32px 16px 48px;
    }
    .book-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 40px 36px;
      max-width: 480px;
      width: 100%;
      box-shadow: 0 24px 80px rgba(0,0,0,0.5);
    }

    /* ── Card header ── */
    .salon-info {
      display: flex; align-items: center; gap: 14px;
      margin-bottom: 28px; padding-bottom: 24px;
      border-bottom: 1px solid var(--border);
    }
    .salon-text h1 { font-size: 1.3rem; font-weight: 800; }
    .salon-text p { font-size: 0.82rem; color: var(--muted); margin-top: 3px; }

    /* ── Form ── */
    .form-group { margin-bottom: 18px; }
    .form-label {
      display: block; font-size: 0.75rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: 0.06em;
      color: var(--muted); margin-bottom: 7px;
    }
    .form-control {
      width: 100%; padding: 12px 14px;
      background: var(--bg); border: 1px solid var(--border);
      color: var(--text); border-radius: 10px;
      font-size: 0.92rem; font-family: 'Inter', sans-serif;
      transition: border-color 0.2s;
      -webkit-appearance: none; appearance: none;
    }
    .form-control:focus { outline: none; border-color: var(--primary); }
    .form-control::placeholder { color: #374151; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    textarea.form-control { min-height: 80px; resize: vertical; }

    /* ── Submit ── */
    .submit-btn {
      width: 100%; padding: 15px;
      background: linear-gradient(135deg, #16A34A, #15803D);
      color: white; font-weight: 700; font-size: 1rem;
      border-radius: 12px; border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 10px;
      box-shadow: 0 4px 20px rgba(22,163,74,0.3);
      transition: all 0.2s;
      margin-top: 4px;
    }
    .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(22,163,74,0.45); }

    /* ── Or divider ── */
    .or-divider {
      display: flex; align-items: center; gap: 12px;
      margin: 18px 0;
    }
    .or-divider::before, .or-divider::after {
      content: ''; flex: 1; height: 1px;
      background: var(--border);
    }
    .or-divider span { font-size: 0.75rem; color: var(--muted); font-weight: 600; white-space: nowrap; }

    /* ── Call btn ── */
    .call-btn {
      display: flex; align-items: center; justify-content: center; gap: 8px;
      width: 100%; padding: 13px;
      background: var(--surface2); border: 1px solid var(--border);
      color: var(--text); border-radius: 12px; text-decoration: none;
      font-weight: 600; font-size: 0.92rem;
      transition: all 0.2s;
    }
    .call-btn:hover { border-color: var(--primary); color: var(--primary); }

    /* ── Success State ── */
    .success-state { text-align: center; padding: 20px 0; }
    .success-icon {
      width: 72px; height: 72px; border-radius: 50%;
      background: rgba(16,185,129,0.12); border: 2px solid #10B981;
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 20px;
    }
    .success-icon svg { color: #10B981; }
    .success-title { font-size: 1.4rem; font-weight: 800; margin-bottom: 8px; }
    .success-sub { color: var(--muted); font-size: 0.9rem; margin-bottom: 20px; line-height: 1.5; }
    .success-retry { color: #10B981; font-size: 0.85rem; text-decoration: underline; }

    /* ── Footer ── */
    .book-footer {
      text-align: center; padding: 20px;
      font-size: 0.78rem; color: #374151;
      border-top: 1px solid var(--border);
    }
    .book-footer a { color: var(--muted); text-decoration: none; }

    @media (max-width: 500px) {
      .book-card { padding: 28px 20px; border-radius: 20px; }
      .form-row { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

<div class="book-header">
  <a href="${htmlEscape(backUrl)}" class="back-link">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
    Back to Site
  </a>
  <div class="salon-badge">📍 ${htmlEscape(city)}</div>
</div>

<main class="book-main">
  <div class="book-card">

    <div class="salon-info">
      ${logoHtml}
      <div class="salon-text">
        <h1>${htmlEscape(name)}</h1>
        <p>Select your service &amp; book via WhatsApp</p>
      </div>
    </div>

    <form id="bookingForm">
      <div class="form-group">
        <label class="form-label" for="service">Select Service</label>
        <select id="service" name="service" required class="form-control">
          <option value="" disabled selected>Choose a service...</option>
          ${serviceOptions}
        </select>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="bdate">Preferred Date</label>
          <input type="date" id="bdate" name="bdate" required class="form-control">
        </div>
        <div class="form-group">
          <label class="form-label" for="btime">Preferred Time</label>
          <input type="time" id="btime" name="btime" required class="form-control">
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="cname">Your Full Name</label>
        <input type="text" id="cname" name="cname" required placeholder="e.g. Priya Fernando" class="form-control">
      </div>

      <div class="form-group">
        <label class="form-label" for="cphone">Contact Number</label>
        <input type="tel" id="cphone" name="cphone" required placeholder="077 123 4567" class="form-control">
      </div>

      <div class="form-group">
        <label class="form-label" for="cnotes">Special Notes (Optional)</label>
        <textarea id="cnotes" name="cnotes" placeholder="Any special requirements or preferences..." class="form-control"></textarea>
      </div>

      <button type="submit" class="submit-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Confirm Booking via WhatsApp
      </button>
    </form>

    ${telLink ? `
    <div class="or-divider"><span>Or Call Directly</span></div>
    <a href="${htmlEscape(telLink)}" class="call-btn">
      📞 Call ${htmlEscape(salon.phone_primary || 'Now')}
    </a>
    ` : ''}

  </div>
</main>

<footer class="book-footer">
  © ${year} ${htmlEscape(name)} · <a href="/preview/${htmlEscape(salon.slug)}">View Website</a> · Powered by <a href="https://www.geniuzlab.com" target="_blank">Geniuzlab</a>
</footer>

<script>
(function() {
  // Set min date to today
  const dateInput = document.getElementById('bdate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const service = document.getElementById('service').value;
    const date = document.getElementById('bdate').value;
    const time = document.getElementById('btime').value;
    const cname = document.getElementById('cname').value;
    const cphone = document.getElementById('cphone').value;
    const notes = document.getElementById('cnotes').value;

    const salonName = ${JSON.stringify(name)};
    let msg = "Hello! I'd like to book an appointment at " + salonName + ":\\n";
    msg += "\\u2022 Service: " + service + "\\n";
    msg += "\\u2022 Date: " + date + "\\n";
    msg += "\\u2022 Time: " + time + "\\n";
    msg += "\\u2022 Name: " + cname + "\\n";
    msg += "\\u2022 My Number: " + cphone;
    if (notes.trim()) {
      msg += "\\n\\u2022 Notes: " + notes;
    }

    const waNumber = ${JSON.stringify(waTarget)};
    const waUrl = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(msg);

    // Open WhatsApp
    window.open(waUrl, '_blank');

    // Show success state
    const form = document.getElementById('bookingForm');
    const successHtml = \`
      <div class="success-state">
        <div class="success-icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <div class="success-title">WhatsApp Opened! 🎉</div>
        <div class="success-sub">Your booking request has been prepared. Please press <strong>Send</strong> in WhatsApp to confirm your appointment with \${salonName}.</div>
        <a href="\${waUrl}" target="_blank" class="success-retry">Didn't open? Click here to try again</a>
      </div>
    \`;
    form.innerHTML = successHtml;
  });
})();
</script>

</body>
</html>`;
}

function bookNotFoundHtml(slug: string): string {
  function esc(s: string) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Not Found</title>
<style>body{font-family:system-ui,sans-serif;background:#070B18;color:#8892B0;display:flex;align-items:center;justify-content:center;min-height:100vh}
.c{background:#0F1629;border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:48px;text-align:center;max-width:400px}
h1{color:#F87171;margin-bottom:12px}a{color:#8B5CF6}</style></head>
<body><div class="c"><h1>Salon Not Found</h1><p>No booking page found for <code>${esc(slug)}</code>.</p>
<p style="margin-top:16px"><a href="/">Browse all salons →</a></p></div></body></html>`;
}
