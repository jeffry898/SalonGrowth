/**
 * SalonGrowth — Client Onboarding & Self-Serve Dashboard
 *
 * Routes:
 *   GET  /onboard/:slug      — Welcome page after proposal acceptance
 *   GET  /client/:slug       — Client self-serve dashboard (edit own profile)
 *   POST /client/:slug/save  — Save client edits
 *   GET  /client/:slug/preview — Live preview for client
 */

import type { Env, RouteHandler, SalonData } from '../types.js';
import { getSalonBySlug, updateSalon, getAssetsByLeadId, addAsset, deleteAsset } from '../db.js';

// ── Auth helper ──────────────────────────────────────────────────────────────

function getClientSession(request: Request, slug: string): boolean {
  const cookie = request.headers.get('Cookie') || '';
  // Client session cookie: client_session_{slug}=authenticated
  const cookieName = `client_${slug.replace(/-/g, '_')}`;
  return cookie.includes(`${cookieName}=client_ok_2026`) ||
         cookie.includes('salon_admin_session=authenticated_secure_2026'); // Admin can access all
}

function setClientCookie(slug: string): string {
  const cookieName = `client_${slug.replace(/-/g, '_')}`;
  const expiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toUTCString(); // 30 days
  return `${cookieName}=client_ok_2026; Path=/; HttpOnly; SameSite=Lax; Expires=${expiry}`;
}

function esc(s: string | null | undefined): string {
  if (!s) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ── Onboarding Welcome Handler ───────────────────────────────────────────────

export async function handleOnboard(
  request: Request,
  env: Env,
  _ctx: ExecutionContext,
  params: Record<string, string>
): Promise<Response> {
  const slug = params['slug'] ?? '';

  try {
    const salon = await getSalonBySlug(env.DB, slug);
    if (!salon) {
      return new Response('Salon not found', { status: 404 });
    }

    const cookie = setClientCookie(slug);
    const html = renderOnboardingWelcome(salon);

    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Cache-Control': 'no-store',
        'Set-Cookie': cookie,
      },
    });
  } catch (err) {
    console.error('[handleOnboard] Error:', err);
    return new Response('Server error', { status: 500 });
  }
}

// ── Client Dashboard Handler ─────────────────────────────────────────────────

export async function handleClientDashboard(
  request: Request,
  env: Env,
  _ctx: ExecutionContext,
  params: Record<string, string>
): Promise<Response> {
  const slug = params['slug'] ?? '';
  const action = params['action'] ?? 'dashboard';

  // Require client session
  if (!getClientSession(request, slug)) {
    return new Response(null, {
      status: 302,
      headers: { Location: `/onboard/${slug}` },
    });
  }

  try {
    const salon = await getSalonBySlug(env.DB, slug);
    if (!salon) {
      return new Response('Salon not found', { status: 404 });
    }

    if (action === 'save' && request.method === 'POST') {
      return handleClientSave(request, env, salon, slug);
    }

    if (action === 'add_asset' && request.method === 'POST') {
      return handleClientAddAsset(request, env, salon, slug);
    }

    if (action === 'delete_asset' && request.method === 'POST') {
      return handleClientDeleteAsset(request, env, salon, slug);
    }

    const url = new URL(request.url);
    const msg = url.searchParams.get('msg') || '';
    const assets = salon.assets || [];
    const html = renderClientDashboard(salon, assets, msg);

    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html;charset=UTF-8', 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    console.error('[handleClientDashboard] Error:', err);
    return new Response('Server error', { status: 500 });
  }
}

async function handleClientSave(
  request: Request,
  env: Env,
  salon: SalonData,
  slug: string
): Promise<Response> {
  const form = await request.formData();

  const updates: Partial<SalonData> = {
    business_name: form.get('business_name')?.toString() || salon.business_name,
    phone_primary: form.get('phone_primary')?.toString() || salon.phone_primary,
    phone_secondary: form.get('phone_secondary')?.toString() || '',
    email: form.get('email')?.toString() || salon.email,
    address: form.get('address')?.toString() || salon.address,
    hours: form.get('hours')?.toString() || salon.hours,
    instagram_url: form.get('instagram_url')?.toString() || salon.instagram_url,
    facebook_url: form.get('facebook_url')?.toString() || salon.facebook_url,
    google_maps_url: form.get('google_maps_url')?.toString() || salon.google_maps_url,
    hero_headline: form.get('hero_headline')?.toString() || salon.hero_headline,
    hero_subheadline: form.get('hero_subheadline')?.toString() || salon.hero_subheadline,
    about_summary: form.get('about_summary')?.toString() || salon.about_summary,
    featured_services: form.get('featured_services')?.toString() || salon.featured_services,
    service_category_1: form.get('service_category_1')?.toString() || salon.service_category_1,
    service_category_2: form.get('service_category_2')?.toString() || salon.service_category_2,
    service_category_3: form.get('service_category_3')?.toString() || salon.service_category_3,
    testimonial_1: form.get('testimonial_1')?.toString() || salon.testimonial_1,
    testimonial_2: form.get('testimonial_2')?.toString() || salon.testimonial_2,
    testimonial_3: form.get('testimonial_3')?.toString() || salon.testimonial_3,
    whatsapp_link: form.get('whatsapp_link')?.toString() || salon.whatsapp_link,
    tel_link: form.get('tel_link')?.toString() || salon.tel_link,
  };

  await updateSalon(env.DB, salon.lead_id, updates);

  return new Response(null, {
    status: 302,
    headers: { Location: `/client/${slug}?msg=Changes+saved+successfully!` },
  });
}

async function handleClientAddAsset(
  request: Request,
  env: Env,
  salon: SalonData,
  slug: string
): Promise<Response> {
  const form = await request.formData();
  const url = form.get('asset_url')?.toString() || '';
  const type = form.get('asset_type')?.toString() || 'gallery';
  const description = form.get('description')?.toString() || '';

  if (url.trim()) {
    await addAsset(env.DB, salon.lead_id, type, url, description);
  }

  return new Response(null, {
    status: 302,
    headers: { Location: `/client/${slug}?msg=Photo+added!` },
  });
}

async function handleClientDeleteAsset(
  request: Request,
  env: Env,
  salon: SalonData,
  slug: string
): Promise<Response> {
  const form = await request.formData();
  const assetId = parseInt(form.get('asset_id')?.toString() || '0');
  if (assetId > 0) {
    await deleteAsset(env.DB, assetId);
  }
  return new Response(null, {
    status: 302,
    headers: { Location: `/client/${slug}?msg=Photo+removed!` },
  });
}

// ── Onboarding Welcome Page ───────────────────────────────────────────────────

function renderOnboardingWelcome(salon: SalonData): string {
  const name = salon.business_name;
  const initials = name.split(' ').filter(Boolean).map(w => w[0]).join('').substring(0, 2).toUpperCase();
  const logoAsset = salon.assets?.find(a => a.asset_type === 'logo');
  const logoUrl = logoAsset?.asset_url;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>Welcome — ${esc(name)} Dashboard</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', system-ui, sans-serif;
      background: #070B18;
      color: #F0F4FF;
      min-height: 100vh;
      display: flex; align-items: center; justify-content: center;
      padding: 24px;
    }
    .card {
      background: #0F1629;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 24px;
      padding: 48px 40px;
      max-width: 560px;
      width: 100%;
      text-align: center;
      box-shadow: 0 24px 80px rgba(0,0,0,0.5);
    }
    .logo-circle {
      width: 72px; height: 72px; border-radius: 18px;
      background: linear-gradient(135deg, #8B5CF6, #06B6D4);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.8rem; font-weight: 900; color: white;
      margin: 0 auto 24px;
    }
    .confetti { font-size: 3rem; margin-bottom: 16px; }
    h1 { font-size: 2rem; font-weight: 800; margin-bottom: 8px; }
    h1 span { background: linear-gradient(135deg, #8B5CF6, #06B6D4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .subtitle { color: #8892B0; margin-bottom: 32px; line-height: 1.6; }
    .steps { display: grid; gap: 12px; text-align: left; margin-bottom: 32px; }
    .step {
      display: flex; align-items: center; gap: 16px;
      background: #161F38;
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px; padding: 16px;
    }
    .step-num {
      width: 36px; height: 36px; border-radius: 10px;
      background: linear-gradient(135deg, #8B5CF6, #06B6D4);
      display: flex; align-items: center; justify-content: center;
      font-weight: 800; color: white; flex-shrink: 0;
    }
    .step-text { font-size: 0.9rem; color: #C9D1E0; line-height: 1.4; }
    .step-text strong { color: #F0F4FF; display: block; margin-bottom: 2px; }
    .cta-btn {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 16px 40px;
      background: linear-gradient(135deg, #8B5CF6, #06B6D4);
      color: white; font-weight: 800; font-size: 1.05rem;
      border-radius: 14px; text-decoration: none;
      box-shadow: 0 8px 32px rgba(139,92,246,0.35);
      transition: all 0.25s;
      width: 100%;
      justify-content: center;
    }
    .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(139,92,246,0.5); }
    .footer-note { font-size: 0.78rem; color: #4A5568; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="card">
    ${logoUrl
      ? `<img src="${esc(logoUrl)}" alt="${esc(name)}" style="height:60px;object-fit:contain;margin:0 auto 20px;display:block">`
      : `<div class="logo-circle">${esc(initials)}</div>`
    }
    <div class="confetti">🎉</div>
    <h1>Welcome to <span>Geniuzlab</span>!</h1>
    <p class="subtitle">Your proposal has been accepted. Your website for <strong>${esc(name)}</strong> is being set up. You now have access to your client dashboard.</p>

    <div class="steps">
      <div class="step">
        <div class="step-num">1</div>
        <div class="step-text">
          <strong>Access Your Dashboard</strong>
          Log in to your private dashboard to manage your website content.
        </div>
      </div>
      <div class="step">
        <div class="step-num">2</div>
        <div class="step-text">
          <strong>Customise Your Site</strong>
          Update your services, photos, contact details, and social links.
        </div>
      </div>
      <div class="step">
        <div class="step-num">3</div>
        <div class="step-text">
          <strong>Go Live When Ready</strong>
          Our team reviews your changes and enables your live site once everything looks great.
        </div>
      </div>
    </div>

    <a href="/client/${esc(salon.slug)}" class="cta-btn">
      🚀 Open My Dashboard
    </a>

    <p class="footer-note">Your dashboard link: salon.geniuzlab.com/client/${esc(salon.slug)}<br>Save this link to access your dashboard anytime.</p>
  </div>
</body>
</html>`;
}

// ── Client Dashboard Page ─────────────────────────────────────────────────────

function renderClientDashboard(salon: SalonData, assets: any[], msg: string): string {
  const name = salon.business_name;
  const primary = salon.primary_color || '#8B5CF6';
  const initials = name.split(' ').filter(Boolean).map(w => w[0]).join('').substring(0, 2).toUpperCase();
  const logoAsset = assets.find((a: any) => a.asset_type === 'logo');
  const galleryAssets = assets.filter((a: any) => a.asset_type === 'gallery');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>My Dashboard — ${esc(name)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root { --primary: ${esc(primary)}; }
    body { font-family: 'Inter', system-ui, sans-serif; background: #070B18; color: #F0F4FF; min-height: 100vh; }

    .topbar {
      background: rgba(15,22,41,0.95); backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      padding: 14px 24px; display: flex; align-items: center;
      justify-content: space-between; position: sticky; top: 0; z-index: 100;
    }
    .topbar-left { display: flex; align-items: center; gap: 12px; }
    .salon-monogram {
      width: 40px; height: 40px; border-radius: 10px;
      background: linear-gradient(135deg, var(--primary), #06B6D4);
      display: flex; align-items: center; justify-content: center;
      font-weight: 900; color: white;
    }
    .salon-name-block { line-height: 1.2; }
    .salon-name-block strong { font-size: 0.95rem; }
    .salon-name-block small { font-size: 0.75rem; color: #8892B0; display: block; }
    .topbar-actions { display: flex; gap: 8px; }
    .topbar-btn {
      padding: 8px 16px; border-radius: 8px; font-size: 0.85rem;
      font-weight: 600; text-decoration: none; cursor: pointer;
      border: none; display: inline-flex; align-items: center; gap: 5px;
      transition: all 0.2s;
    }
    .btn-ghost { background: rgba(255,255,255,0.05); color: #C9D1E0; border: 1px solid rgba(255,255,255,0.08); }
    .btn-ghost:hover { background: rgba(255,255,255,0.1); }
    .btn-live { background: linear-gradient(135deg, var(--primary), #06B6D4); color: white; }

    .layout { display: flex; min-height: calc(100vh - 69px); }
    .sidebar {
      width: 220px; background: #0F1629;
      border-right: 1px solid rgba(255,255,255,0.06);
      padding: 20px 16px; flex-shrink: 0;
    }
    .sidebar-label { font-size: 0.7rem; color: #8892B0; text-transform: uppercase; letter-spacing: 0.1em; padding: 0 8px; margin: 16px 0 6px; }
    .sidebar-link {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 12px; border-radius: 8px;
      font-size: 0.88rem; color: #C9D1E0; text-decoration: none;
      transition: all 0.2s; cursor: pointer; border: none; background: none; width: 100%;
    }
    .sidebar-link:hover, .sidebar-link.active { background: rgba(139,92,246,0.12); color: var(--primary); }
    .sidebar-link.active { font-weight: 600; }

    .main { flex: 1; padding: 28px; overflow-y: auto; }
    .page-title { font-size: 1.5rem; font-weight: 800; margin-bottom: 4px; }
    .page-sub { color: #8892B0; font-size: 0.88rem; margin-bottom: 24px; }

    .toast {
      background: #10B981; color: white; padding: 12px 20px;
      border-radius: 10px; font-weight: 600; font-size: 0.9rem;
      margin-bottom: 20px; display: flex; align-items: center; gap: 8px;
    }

    .section-card {
      background: #0F1629; border: 1px solid rgba(255,255,255,0.08);
      border-radius: 16px; padding: 28px; margin-bottom: 20px;
    }
    .section-card h3 {
      font-size: 1rem; font-weight: 700; margin-bottom: 16px;
      display: flex; align-items: center; gap: 8px;
    }
    .form-row { margin-bottom: 16px; }
    .form-row label { display: block; font-size: 0.78rem; color: #8892B0; margin-bottom: 6px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; }
    .form-input, .form-textarea {
      width: 100%; padding: 10px 14px;
      background: #070B18; border: 1px solid rgba(255,255,255,0.08);
      color: #F0F4FF; border-radius: 8px; font-size: 0.9rem;
      font-family: 'Inter', sans-serif;
      transition: border-color 0.2s;
    }
    .form-input:focus, .form-textarea:focus {
      outline: none; border-color: var(--primary);
    }
    .form-textarea { min-height: 90px; resize: vertical; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

    .save-btn {
      padding: 12px 28px;
      background: linear-gradient(135deg, var(--primary), #06B6D4);
      color: white; font-weight: 700; font-size: 0.95rem;
      border-radius: 10px; border: none; cursor: pointer;
      display: inline-flex; align-items: center; gap: 8px;
      transition: all 0.2s;
    }
    .save-btn:hover { transform: translateY(-2px); opacity: 0.9; }

    .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; margin-bottom: 16px; }
    .gallery-item { position: relative; border-radius: 10px; overflow: hidden; aspect-ratio: 1; }
    .gallery-item img { width: 100%; height: 100%; object-fit: cover; }
    .gallery-delete {
      position: absolute; top: 6px; right: 6px;
      background: rgba(239,68,68,0.9); color: white;
      border: none; border-radius: 6px; cursor: pointer;
      padding: 4px 8px; font-size: 0.75rem; font-weight: 600;
    }
    .gallery-delete:hover { background: #DC2626; }

    .add-photo-box {
      border: 2px dashed rgba(255,255,255,0.12);
      border-radius: 12px; padding: 20px;
      background: rgba(255,255,255,0.02);
    }

    .preview-frame {
      width: 100%; height: 600px; border: none;
      border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);
    }

    @media (max-width: 768px) {
      .sidebar { display: none; }
      .form-grid { grid-template-columns: 1fr; }
      .main { padding: 16px; }
    }
  </style>
</head>
<body>

<!-- Top Bar -->
<nav class="topbar">
  <div class="topbar-left">
    <div class="salon-monogram">${esc(initials)}</div>
    <div class="salon-name-block">
      <strong>${esc(name)}</strong>
      <small>Client Dashboard</small>
    </div>
  </div>
  <div class="topbar-actions">
    <a href="/preview/${esc(salon.slug)}" target="_blank" class="topbar-btn btn-ghost">👁 Preview</a>
    <a href="https://www.geniuzlab.com" target="_blank" class="topbar-btn btn-ghost">Geniuzlab</a>
  </div>
</nav>

<div class="layout">
  <!-- Sidebar -->
  <aside class="sidebar">
    <div class="sidebar-label">My Website</div>
    <button class="sidebar-link active" onclick="showSection('basics')">📋 Basic Info</button>
    <button class="sidebar-link" onclick="showSection('content')">📝 Content</button>
    <button class="sidebar-link" onclick="showSection('services')">💇 Services</button>
    <button class="sidebar-link" onclick="showSection('gallery')">🖼️ Photos</button>
    <button class="sidebar-link" onclick="showSection('social')">📱 Social Links</button>
    <button class="sidebar-link" onclick="showSection('testimonials')">💬 Testimonials</button>
    <div class="sidebar-label">View</div>
    <a href="/preview/${esc(salon.slug)}" target="_blank" class="sidebar-link">👁 Preview Site</a>
    <a href="/proposal/${esc(salon.slug)}" class="sidebar-link">📄 View Proposal</a>
    <a href="/book-now/${esc(salon.slug)}" target="_blank" class="sidebar-link">📅 Booking Page</a>
  </aside>

  <!-- Main Content -->
  <main class="main">
    <div class="page-title">My Website Dashboard</div>
    <div class="page-sub">${esc(name)} · ${esc(salon.city || 'Sri Lanka')}</div>

    ${msg ? `<div class="toast">✅ ${esc(msg)}</div>` : ''}

    <form method="POST" action="/client/${esc(salon.slug)}/save">

      <!-- Basic Info Section -->
      <div id="sec-basics" class="section-card">
        <h3>📋 Basic Business Info</h3>
        <div class="form-grid">
          <div class="form-row">
            <label>Business Name</label>
            <input type="text" name="business_name" class="form-input" value="${esc(salon.business_name)}" required>
          </div>
          <div class="form-row">
            <label>Primary Phone</label>
            <input type="tel" name="phone_primary" class="form-input" value="${esc(salon.phone_primary || '')}">
          </div>
          <div class="form-row">
            <label>Secondary Phone</label>
            <input type="tel" name="phone_secondary" class="form-input" value="${esc(salon.phone_secondary || '')}">
          </div>
          <div class="form-row">
            <label>Email</label>
            <input type="email" name="email" class="form-input" value="${esc(salon.email || '')}">
          </div>
          <div class="form-row">
            <label>WhatsApp Number (with country code)</label>
            <input type="text" name="whatsapp_link" class="form-input" value="${esc(salon.whatsapp_link || salon.phone_primary || '')}" placeholder="e.g. 94719577777">
          </div>
          <div class="form-row">
            <label>Opening Hours</label>
            <input type="text" name="hours" class="form-input" value="${esc(salon.hours || 'Mon-Sat: 9AM-7PM | Sun: Closed')}">
          </div>
        </div>
        <div class="form-row">
          <label>Address</label>
          <input type="text" name="address" class="form-input" value="${esc(salon.address || '')}">
        </div>
      </div>

      <!-- Content Section -->
      <div id="sec-content" class="section-card" style="display:none">
        <h3>📝 Website Content</h3>
        <div class="form-row">
          <label>Hero Headline (Main Heading)</label>
          <input type="text" name="hero_headline" class="form-input" value="${esc(salon.hero_headline || '')}" placeholder="e.g. Sri Lanka's Premier Beauty Destination">
        </div>
        <div class="form-row">
          <label>Hero Subheadline (Under main heading)</label>
          <input type="text" name="hero_subheadline" class="form-input" value="${esc(salon.hero_subheadline || '')}" placeholder="e.g. Professional hair, beauty & spa services">
        </div>
        <div class="form-row">
          <label>About Us / Our Story</label>
          <textarea name="about_summary" class="form-textarea">${esc(salon.about_summary || '')}</textarea>
        </div>
      </div>

      <!-- Services Section -->
      <div id="sec-services" class="section-card" style="display:none">
        <h3>💇 Services</h3>
        <div class="form-row">
          <label>Service Category 1</label>
          <input type="text" name="service_category_1" class="form-input" value="${esc(salon.service_category_1 || '')}" placeholder="e.g. Hair Styling & Cutting">
        </div>
        <div class="form-row">
          <label>Service Category 2</label>
          <input type="text" name="service_category_2" class="form-input" value="${esc(salon.service_category_2 || '')}" placeholder="e.g. Bridal Packages">
        </div>
        <div class="form-row">
          <label>Service Category 3</label>
          <input type="text" name="service_category_3" class="form-input" value="${esc(salon.service_category_3 || '')}" placeholder="e.g. Skin & Facial Treatments">
        </div>
        <div class="form-row">
          <label>Featured Services (comma-separated, these show as service cards)</label>
          <textarea name="featured_services" class="form-textarea" placeholder="Hair Cut, Hair Color, Manicure, Pedicure, Bridal Makeup, Facial">${esc(salon.featured_services || '')}</textarea>
        </div>
      </div>

      <!-- Social Links Section -->
      <div id="sec-social" class="section-card" style="display:none">
        <h3>📱 Social Links & Maps</h3>
        <div class="form-row">
          <label>Instagram URL</label>
          <input type="url" name="instagram_url" class="form-input" value="${esc(salon.instagram_url || '')}" placeholder="https://instagram.com/yoursalon">
        </div>
        <div class="form-row">
          <label>Facebook URL</label>
          <input type="url" name="facebook_url" class="form-input" value="${esc(salon.facebook_url || '')}" placeholder="https://facebook.com/yoursalon">
        </div>
        <div class="form-row">
          <label>Google Maps URL</label>
          <input type="url" name="google_maps_url" class="form-input" value="${esc(salon.google_maps_url || '')}" placeholder="https://maps.google.com/...">
        </div>
      </div>

      <!-- Testimonials Section -->
      <div id="sec-testimonials" class="section-card" style="display:none">
        <h3>💬 Client Testimonials</h3>
        <div class="form-row">
          <label>Testimonial 1</label>
          <textarea name="testimonial_1" class="form-textarea" placeholder="e.g. 'Amazing service! Best salon in Colombo.' — Priya S.">${esc(salon.testimonial_1 || '')}</textarea>
        </div>
        <div class="form-row">
          <label>Testimonial 2</label>
          <textarea name="testimonial_2" class="form-textarea" placeholder="e.g. 'Wonderful experience. Highly recommend!' — Amali N.">${esc(salon.testimonial_2 || '')}</textarea>
        </div>
        <div class="form-row">
          <label>Testimonial 3</label>
          <textarea name="testimonial_3" class="form-textarea" placeholder="e.g. 'Professional staff and clean environment.' — Dilini P.">${esc(salon.testimonial_3 || '')}</textarea>
        </div>
      </div>

      <button type="submit" class="save-btn">💾 Save All Changes</button>
    </form>

    <!-- Gallery Section (separate form) -->
    <div id="sec-gallery" class="section-card" style="display:none;margin-top:20px">
      <h3>🖼️ Photo Gallery</h3>
      ${galleryAssets.length > 0 ? `
        <div class="gallery-grid">
          ${galleryAssets.map((a: any) => `
            <div class="gallery-item">
              <img src="${esc(a.asset_url)}" alt="${esc(a.description || 'Gallery photo')}" loading="lazy">
              <form method="POST" action="/client/${esc(salon.slug)}/delete_asset" style="display:inline">
                <input type="hidden" name="asset_id" value="${a.id}">
                <button type="submit" class="gallery-delete" onclick="return confirm('Remove this photo?')">✕</button>
              </form>
            </div>
          `).join('')}
        </div>
      ` : '<p style="color:#8892B0;margin-bottom:16px">No photos added yet. Add your first photo below.</p>'}

      <div class="add-photo-box">
        <form method="POST" action="/client/${esc(salon.slug)}/add_asset">
          <div class="form-row">
            <label>Add Photo (Image URL)</label>
            <input type="url" name="asset_url" class="form-input" placeholder="https://example.com/your-photo.jpg" required>
          </div>
          <div class="form-row">
            <label>Photo Type</label>
            <select name="asset_type" class="form-input">
              <option value="gallery">Gallery Photo</option>
              <option value="hero">Hero/Banner Image</option>
              <option value="logo">Logo</option>
              <option value="about">About Section Image</option>
            </select>
          </div>
          <div class="form-row">
            <label>Description (optional)</label>
            <input type="text" name="description" class="form-input" placeholder="e.g. Bridal transformation">
          </div>
          <button type="submit" class="save-btn">➕ Add Photo</button>
        </form>
      </div>
    </div>
  </main>
</div>

<script>
  const sections = ['basics', 'content', 'services', 'social', 'testimonials', 'gallery'];
  
  function showSection(id) {
    sections.forEach(s => {
      const el = document.getElementById('sec-' + s);
      if (el) el.style.display = (s === id) ? 'block' : 'none';
    });
    document.querySelectorAll('.sidebar-link').forEach(l => {
      l.classList.toggle('active', l.textContent.toLowerCase().includes(id.substring(0, 5)));
    });
  }
</script>
</body>
</html>`;
}
