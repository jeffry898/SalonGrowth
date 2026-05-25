/**
 * SalonGrowth D1 Worker — Admin Dashboard Route Handler
 *
 * Implements login/logout authentication, list rendering, profile/content editor,
 * asset list manager, and live/preview status control.
 */

import type { Env, RouteHandler, SalonData, AssetRow } from '../types.js';
import { listSalons, countSalons, getSalonBySlug, updateSalon, getAssetsByLeadId, addAsset, deleteAsset } from '../db.js';

const ADMIN_COOKIE_NAME = 'salon_admin_session';
const ADMIN_COOKIE_VAL = 'authenticated_secure_2026';

// Get cookie helper
function getAdminSession(request: Request): string | null {
  const cookieHeader = request.headers.get('Cookie');
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(';').map(c => c.trim());
  for (const cookie of cookies) {
    const [name, value] = cookie.split('=');
    if (name === ADMIN_COOKIE_NAME) return value;
  }
  return null;
}

// Redirect helper
function redirect(url: string, cookieHeader?: string): Response {
  const headers: Record<string, string> = { 'Location': url };
  if (cookieHeader) {
    headers['Set-Cookie'] = cookieHeader;
  }
  return new Response(null, { status: 302, headers });
}

/**
 * Handles all admin-level routes:
 * GET /admin -> list salons (dashboard)
 * POST /admin/login -> authenticate password
 * GET/POST /admin/logout -> clear cookie
 * GET /admin/edit/:slug -> edit salon profile form
 * POST /admin/save/:slug -> save updates
 * POST /admin/asset/add/:slug -> add gallery image
 * POST /admin/asset/delete/:slug -> delete gallery image
 */
export const handleAdmin: RouteHandler = async (
  request: Request,
  env: Env,
  _ctx: ExecutionContext,
  params: Record<string, string>
): Promise<Response> => {
  const action = params['action'] || 'dashboard';
  const slug = params['slug'] || '';

  // ── Authentication Actions (No login check required) ───────────────────────
  
  if (action === 'login' && request.method === 'POST') {
    try {
      const formData = await request.formData();
      const password = formData.get('password')?.toString() || '';
      const expectedPassword = env.ENV === 'development' ? 'admin' : 'salonadmin2026';

      if (password === expectedPassword) {
        // Authenticate session (set cookie)
        const expiry = new Date(Date.now() + 86400000).toUTCString(); // 1 day
        const cookie = `${ADMIN_COOKIE_NAME}=${ADMIN_COOKIE_VAL}; Path=/; HttpOnly; SameSite=Lax; Expires=${expiry}`;
        return redirect('/admin', cookie);
      } else {
        return new Response(renderLoginForm('Invalid password. Please try again.'), {
          status: 401,
          headers: { 'Content-Type': 'text/html;charset=UTF-8' },
        });
      }
    } catch (err) {
      return new Response(renderLoginForm('Failed to parse form submission.'), { status: 400 });
    }
  }

  if (action === 'logout') {
    const cookie = `${ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    return redirect('/admin', cookie);
  }

  // ── Require Session Authorization ──────────────────────────────────────────
  const session = getAdminSession(request);
  if (session !== ADMIN_COOKIE_VAL) {
    return new Response(renderLoginForm(), {
      status: 200,
      headers: { 'Content-Type': 'text/html;charset=UTF-8' },
    });
  }

  // ── Route Dispatcher ───────────────────────────────────────────────────────
  try {
    if (action === 'dashboard') {
      const url = new URL(request.url);
      const page = parseInt(url.searchParams.get('page') || '1', 10);
      const limit = 50;
      const offset = (page - 1) * limit;

      const [salons, total] = await Promise.all([
        listSalons(env.DB, limit, offset),
        countSalons(env.DB),
      ]);

      const html = renderAdminDashboard(salons, total, page, limit);
      return new Response(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html;charset=UTF-8',
          'Cache-Control': 'no-store',
          'X-Frame-Options': 'DENY',
        },
      });
    }

    if (action === 'edit') {
      const salon = await getSalonBySlug(env.DB, slug);
      if (!salon) {
        return new Response(adminErrorHtml(`Salon not found with slug: ${slug}`), { status: 404 });
      }
      const assets = await getAssetsByLeadId(env.DB, salon.lead_id);
      
      const url = new URL(request.url);
      const msg = url.searchParams.get('msg') || undefined;

      const html = renderEditForm(salon, assets, msg);
      return new Response(html, {
        status: 200,
        headers: { 'Content-Type': 'text/html;charset=UTF-8', 'Cache-Control': 'no-store' },
      });
    }

    if (action === 'save' && request.method === 'POST') {
      const salon = await getSalonBySlug(env.DB, slug);
      if (!salon) {
        return new Response(adminErrorHtml(`Salon not found: ${slug}`), { status: 404 });
      }

      const formData = await request.formData();
      const updatedData: Partial<SalonData> = {
        business_name: formData.get('business_name')?.toString() || salon.business_name,
        city: formData.get('city')?.toString() || salon.city,
        phone_primary: formData.get('phone_primary')?.toString() || salon.phone_primary,
        phone_secondary: formData.get('phone_secondary')?.toString() || salon.phone_secondary,
        email: formData.get('email')?.toString() || salon.email,
        hours: formData.get('hours')?.toString() || salon.hours,
        instagram_url: formData.get('instagram_url')?.toString() || salon.instagram_url,
        facebook_url: formData.get('facebook_url')?.toString() || salon.facebook_url,
        google_maps_url: formData.get('google_maps_url')?.toString() || salon.google_maps_url,
        digital_maturity: formData.get('digital_maturity')?.toString() || salon.digital_maturity,
        niche_category: formData.get('niche_category')?.toString() || salon.niche_category,
        live_enabled: formData.get('live_enabled') ? 1 : 0,

        // Content
        hero_headline: formData.get('hero_headline')?.toString() || salon.hero_headline,
        hero_subheadline: formData.get('hero_subheadline')?.toString() || salon.hero_subheadline,
        about_summary: formData.get('about_summary')?.toString() || salon.about_summary,
        service_category_1: formData.get('service_category_1')?.toString() || salon.service_category_1,
        service_category_2: formData.get('service_category_2')?.toString() || salon.service_category_2,
        service_category_3: formData.get('service_category_3')?.toString() || salon.service_category_3,
        featured_services: formData.get('featured_services')?.toString() || salon.featured_services,
        bridal_or_specialty_offer: formData.get('bridal_or_specialty_offer')?.toString() || salon.bridal_or_specialty_offer,
        faq_1: formData.get('faq_1')?.toString() || salon.faq_1,
        faq_2: formData.get('faq_2')?.toString() || salon.faq_2,
        faq_3: formData.get('faq_3')?.toString() || salon.faq_3,
        testimonial_1: formData.get('testimonial_1')?.toString() || salon.testimonial_1,
        testimonial_2: formData.get('testimonial_2')?.toString() || salon.testimonial_2,
        testimonial_3: formData.get('testimonial_3')?.toString() || salon.testimonial_3,
        seo_title: formData.get('seo_title')?.toString() || salon.seo_title,
        seo_description: formData.get('seo_description')?.toString() || salon.seo_description,
        local_keywords: formData.get('local_keywords')?.toString() || salon.local_keywords,
        primary_cta: formData.get('primary_cta')?.toString() || salon.primary_cta,
        secondary_cta: formData.get('secondary_cta')?.toString() || salon.secondary_cta,
        whatsapp_link: formData.get('whatsapp_link')?.toString() || salon.whatsapp_link,
        tel_link: formData.get('tel_link')?.toString() || salon.tel_link,
        suggested_setup_fee_lkr: Number(formData.get('suggested_setup_fee_lkr') ?? salon.suggested_setup_fee_lkr),
        suggested_monthly_fee_lkr: Number(formData.get('suggested_monthly_fee_lkr') ?? salon.suggested_monthly_fee_lkr),
        proposal_summary: formData.get('proposal_summary')?.toString() || salon.proposal_summary,
        urgency_offer: formData.get('urgency_offer')?.toString() || salon.urgency_offer,
        sales_angle: formData.get('sales_angle')?.toString() || salon.sales_angle,

        // Theme assignments
        theme_id: formData.get('theme_id')?.toString() || salon.theme_id,
        primary_color: formData.get('primary_color')?.toString() || salon.primary_color,
        secondary_color: formData.get('secondary_color')?.toString() || salon.secondary_color,
      };

      await updateSalon(env.DB, salon.lead_id, updatedData);
      return redirect(`/admin/edit/${slug}?msg=Saved+successfully!`);
    }

    if (action === 'add_asset' && request.method === 'POST') {
      const salon = await getSalonBySlug(env.DB, slug);
      if (!salon) return new Response(adminErrorHtml('Salon not found'), { status: 404 });

      const formData = await request.formData();
      const type = formData.get('asset_type')?.toString() || 'gallery';
      const url = formData.get('asset_url')?.toString() || '';
      const description = formData.get('description')?.toString() || '';

      if (url.trim()) {
        await addAsset(env.DB, salon.lead_id, type, url, description);
      }
      return redirect(`/admin/edit/${slug}?msg=Asset+added!`);
    }

    if (action === 'delete_asset' && request.method === 'POST') {
      const salon = await getSalonBySlug(env.DB, slug);
      if (!salon) return new Response(adminErrorHtml('Salon not found'), { status: 404 });

      const formData = await request.formData();
      const assetId = parseInt(formData.get('asset_id')?.toString() || '0', 10);

      if (assetId > 0) {
        await deleteAsset(env.DB, assetId);
      }
      return redirect(`/admin/edit/${slug}?msg=Asset+deleted!`);
    }

    return new Response(adminErrorHtml('Invalid admin action'), { status: 400 });
  } catch (err) {
    console.error('[handleAdmin] Error:', err);
    const message = err instanceof Error ? err.message : 'Unknown error';
    return new Response(adminErrorHtml(message), {
      status: 500,
      headers: { 'Content-Type': 'text/html;charset=UTF-8' },
    });
  }
};

// ---------------------------------------------------------------------------
// HTML Views
// ---------------------------------------------------------------------------

function renderLoginForm(error?: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SalonGrowth Admin Login</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
      background: #0F172A;
      color: #CBD5E1;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 20px;
    }
    .card {
      background: #1E293B;
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 40px;
      width: 100%;
      max-width: 420px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.5);
    }
    .logo {
      font-size: 2.2rem;
      text-align: center;
      margin-bottom: 8px;
    }
    h1 {
      font-size: 1.4rem;
      text-align: center;
      color: #F1F5F9;
      margin-bottom: 24px;
    }
    label {
      display: block;
      font-size: 0.85rem;
      color: #94A3B8;
      margin-bottom: 8px;
      font-weight: 600;
    }
    input {
      width: 100%;
      padding: 12px 16px;
      background: #0F172A;
      border: 1px solid #334155;
      border-radius: 8px;
      color: #F1F5F9;
      font-size: 1rem;
      margin-bottom: 20px;
      transition: border-color 0.2s;
    }
    input:focus {
      outline: none;
      border-color: #00BCD4;
    }
    button {
      width: 100%;
      padding: 12px;
      background: linear-gradient(135deg, #00BCD4, #0284C7);
      border: none;
      border-radius: 8px;
      color: #0F172A;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      transition: opacity 0.2s;
    }
    button:hover {
      opacity: 0.9;
    }
    .error {
      background: #450A0A;
      border: 1px solid #DC2626;
      color: #FCA5A5;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.85rem;
      margin-bottom: 20px;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">💇</div>
    <h1>SalonGrowth Admin Portal</h1>
    ${error ? `<div class="error">${error}</div>` : ''}
    <form action="/admin/login" method="POST">
      <label for="password">Enter Administrator Password</label>
      <input type="password" id="password" name="password" placeholder="••••••••" required autofocus />
      <button type="submit">Sign In</button>
    </form>
  </div>
</body>
</html>`;
}

function renderAdminDashboard(salons: SalonData[], total: number, page: number, limit: number): string {
  const offset = (page - 1) * limit;
  const rows = salons.map((s, i) => {
    const rowBg = i % 2 === 0 ? '#1E293B' : '#162032';
    const statusText = s.live_enabled === 1 ? 'Live' : 'Preview Only';
    const statusBg = s.live_enabled === 1 ? '#065F46' : '#1E293B';
    const statusColor = s.live_enabled === 1 ? '#34D399' : '#94A3B8';
    const statusBorder = s.live_enabled === 1 ? '#059669' : '#475569';

    return `
    <tr style="background:${rowBg};transition:background 0.15s" onmouseover="this.style.background='#243447'" onmouseout="this.style.background='${rowBg}'">
      <td style="padding:12px 16px;font-size:0.78rem;color:#64748B;font-family:monospace">${escapeHtml(s.lead_id)}</td>
      <td style="padding:12px 16px">
        <div style="font-weight:600;color:#F1F5F9;font-size:0.9rem">${escapeHtml(s.business_name)}</div>
        <div style="color:#64748B;font-size:0.75rem;margin-top:2px">${escapeHtml(s.slug)}</div>
      </td>
      <td style="padding:12px 16px;color:#94A3B8;font-size:0.85rem">${escapeHtml(s.city ?? '—')}</td>
      <td style="padding:12px 16px">
        <span style="background:#0C4A6E;color:#38BDF8;border:1px solid #0284C7;padding:2px 8px;border-radius:4px;font-size:0.7rem;font-weight:600">
          ${escapeHtml(s.theme_id?.replace('theme_', '') || 'default')}
        </span>
      </td>
      <td style="padding:12px 16px">
        <span style="background:${statusBg};color:${statusColor};border:1px solid ${statusBorder};padding:2px 8px;border-radius:4px;font-size:0.7rem;font-weight:600">
          ${statusText}
        </span>
      </td>
      <td style="padding:12px 16px;color:#64748B;font-size:0.78rem">${escapeHtml(s.niche_category ?? '—')}</td>
      <td style="padding:12px 16px;white-space:nowrap">
        <a href="/admin/edit/${escapeHtml(s.slug)}" style="color:#F1F5F9;background:#334155;text-decoration:none;font-weight:600;font-size:0.8rem;padding:6px 12px;border-radius:4px;border:1px solid #475569;margin-right:6px">Edit Profile</a>
        <a href="/preview/${escapeHtml(s.slug)}" target="_blank" style="color:#00BCD4;text-decoration:none;font-weight:600;font-size:0.8rem;padding:6px 12px;border:1px solid #00BCD4;border-radius:4px;margin-right:6px">Preview</a>
        <a href="/proposal/${escapeHtml(s.slug)}" target="_blank" style="color:#A78BFA;text-decoration:none;font-weight:600;font-size:0.8rem;padding:6px 12px;border:1px solid #A78BFA;border-radius:4px">Proposal</a>
      </td>
    </tr>`;
  }).join('\n');

  const totalPages = Math.ceil(total / limit);
  const now = new Date().toISOString();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SalonGrowth — Admin Dashboard</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0F172A;
      color: #CBD5E1;
      min-height: 100vh;
    }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: #1E293B; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
    .header {
      background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
      border-bottom: 1px solid #1E3A5F;
      padding: 20px 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .logo-icon {
      width: 38px; height: 38px;
      background: linear-gradient(135deg, #00BCD4, #0284C7);
      border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem;
    }
    .logo-text { font-size: 1.3rem; font-weight: 700; color: #F1F5F9; }
    .logo-sub { font-size: 0.75rem; color: #00BCD4; font-weight: 500; }
    .logout-btn {
      color: #F87171;
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 600;
      padding: 6px 14px;
      border: 1px solid rgba(248,113,113,0.3);
      border-radius: 6px;
      transition: all 0.2s;
    }
    .logout-btn:hover {
      background: #7F1D1D;
      border-color: #F87171;
    }
    .main { padding: 32px; max-width: 1400px; margin: 0 auto; }
    .stats-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
      margin-bottom: 28px;
    }
    .stat-card {
      background: #1E293B;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 20px 24px;
    }
    .stat-label { font-size: 0.75rem; color: #64748B; text-transform: uppercase; font-weight: 600; letter-spacing: 0.05em; }
    .stat-value { font-size: 2rem; font-weight: 700; color: #F1F5F9; margin-top: 4px; }
    .stat-value.cyan { color: #00BCD4; }
    .toolbar {
      background: #1E293B;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 16px 20px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .toolbar-note {
      font-size: 0.8rem;
      color: #8E9BAE;
    }
    .toolbar-note strong { color: #00BCD4; }
    .table-container {
      background: #1E293B;
      border: 1px solid #334155;
      border-radius: 12px;
      overflow: hidden;
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    thead {
      background: #0F172A;
      border-bottom: 1px solid #1E3A5F;
    }
    th {
      padding: 14px 16px;
      text-align: left;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #00BCD4;
    }
    td { border-bottom: 1px solid #1A2744; }
    tr:last-child td { border-bottom: none; }
    
    .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      margin-top: 24px;
    }
    .page-btn {
      display: inline-block;
      padding: 6px 12px;
      background: #1E293B;
      border: 1px solid #334155;
      color: #CBD5E1;
      text-decoration: none;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 600;
    }
    .page-btn.active {
      background: #00BCD4;
      color: #0F172A;
      border-color: #00BCD4;
    }
    .page-btn:hover:not(.active) {
      border-color: #00BCD4;
      color: #00BCD4;
    }
    
    .footer {
      margin-top: 40px;
      text-align: center;
      font-size: 0.75rem;
      color: #475569;
      padding-bottom: 32px;
    }
    .footer a { color: #00BCD4; text-decoration: none; }
  </style>
</head>
<body>
  <header class="header">
    <div class="logo">
      <div class="logo-icon">💎</div>
      <div>
        <div class="logo-text">Geniuzlab Admin</div>
        <div class="logo-sub">salon.geniuzlab.com — v2.0</div>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
      <a href="/admin" style="color:#94A3B8;text-decoration:none;font-size:0.82rem;font-weight:600;padding:6px 12px;border:1px solid #334155;border-radius:6px">📋 Salons</a>
      <a href="/admin/analytics" style="color:#38BDF8;text-decoration:none;font-size:0.82rem;font-weight:600;padding:6px 12px;border:1px solid #1E3A5F;border-radius:6px">📊 Analytics</a>
      <a href="/admin/outreach" style="color:#34D399;text-decoration:none;font-size:0.82rem;font-weight:600;padding:6px 12px;border:1px solid #1E3A5F;border-radius:6px">💬 Outreach</a>
      <a href="/admin/billing" style="color:#F59E0B;text-decoration:none;font-size:0.82rem;font-weight:600;padding:6px 12px;border:1px solid #1E3A5F;border-radius:6px">💰 Billing</a>
      <a href="/" target="_blank" style="color:#A78BFA;text-decoration:none;font-size:0.82rem;font-weight:600;padding:6px 12px;border:1px solid #1E3A5F;border-radius:6px">🌐 Directory</a>
      <a href="/admin/logout" class="logout-btn">Log Out</a>
    </div>
  </header>

  <main class="main">
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">Total Salons</div>
        <div class="stat-value cyan">${total}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Showing Page</div>
        <div class="stat-value">${page} / ${totalPages}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Page Size</div>
        <div class="stat-value">${limit}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Last Refresh</div>
        <div class="stat-value" style="font-size:0.85rem;margin-top:8px;color:#94A3B8">${now.replace('T', ' ').slice(0, 19)} UTC</div>
      </div>
    </div>

    <div class="toolbar">
      <span class="toolbar-note">
        📋 Showing salons <strong>${offset + 1}</strong> to <strong>${Math.min(offset + limit, total)}</strong> of <strong>${total}</strong>.
      </span>
      <span class="toolbar-note" style="font-size:0.75rem;color:#64748B">
        Click 'Edit Profile' to modify contact info, brand colors, theme assignment, logo settings, and galleries.
      </span>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>Lead ID</th>
            <th>Business Name</th>
            <th>City</th>
            <th>Theme Assigned</th>
            <th>Status</th>
            <th>Niche Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${salons.length > 0 ? rows : `<tr><td colspan="7" style="padding:40px;text-align:center;color:#475569">No salons found.</td></tr>`}
        </tbody>
      </table>
    </div>

    <div class="pagination">
      ${page > 1 ? `<a href="/admin?page=${page - 1}" class="page-btn">Previous</a>` : ''}
      ${Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
        const p = i + 1;
        return `<a href="/admin?page=${p}" class="page-btn ${p === page ? 'active' : ''}">${p}</a>`;
      }).join('\n')}
      ${totalPages > 5 ? `<span style="color:#64748B">...</span><a href="/admin?page=${totalPages}" class="page-btn ${totalPages === page ? 'active' : ''}">${totalPages}</a>` : ''}
      ${page < totalPages ? `<a href="/admin?page=${page + 1}" class="page-btn">Next</a>` : ''}
    </div>

    <div class="footer">
      SalonGrowth Platform &copy; ${new Date().getFullYear()} &mdash; Powered by
      <a href="https://workers.cloudflare.com" target="_blank">Cloudflare Workers</a> &amp;
      <a href="https://developers.cloudflare.com/d1" target="_blank">D1</a>
    </div>
  </main>
</body>
</html>`;
}

function renderEditForm(salon: SalonData, assets: AssetRow[], message?: string): string {
  const themesList = [
    { id: 'theme_local_beauty', name: 'Local Beauty Modern (Warm & Earthy) [theme_local_beauty]' },
    { id: 'theme_modern_salon', name: 'Modern Urban Salon (Sleek Dark & Neon) [theme_modern_salon]' },
    { id: 'theme_bridal_premium', name: 'Bridal Premium (Luxurious Ivory & Gold) [theme_bridal_premium]' },
    { id: 'theme_spa_luxury', name: 'Spa Luxury (Earthy Sage & Serene) [theme_spa_luxury]' },
    { id: 'theme_nails_boutique', name: 'Nails Boutique (Chic Coral & Pastel) [theme_nails_boutique]' },
    { id: 'theme_academy_authority', name: 'Academy Authority (Credible Navy & Gold) [theme_academy_authority]' },
    { id: 'theme_unisex_chain', name: 'Multi-Branch Unisex Chain (Clean & Professional) [theme_unisex_chain]' },
    { id: 'theme_minimalist_premium', name: 'Minimalist Premium (Aetheric & Sophisticated) [theme_minimalist_premium]' },
    { id: 'theme_family_unisex_salon', name: 'Family Unisex Salon (Warm & Dynamic) [theme_family_unisex_salon]' },
    { id: 'theme_beauty_skincare_clinic', name: 'Beauty Skincare Clinic (Luminous Clinical) [theme_beauty_skincare_clinic]' },
  ];

  const themeOptions = themesList.map(t => {
    const isSelected = salon.theme_id === t.id ||
      (t.id === 'theme_local_beauty' && salon.theme_id === 'theme_local_beauty_modern') ||
      (t.id === 'theme_modern_salon' && salon.theme_id === 'theme_modern_urban_salon') ||
      (t.id === 'theme_unisex_chain' && salon.theme_id === 'theme_multi_branch_chain');
    return `<option value="${t.id}" ${isSelected ? 'selected' : ''}>${t.name}</option>`;
  }).join('\n');

  const assetsRows = assets.map(a => `
  <div style="background:#1E293B;border:1px solid #334155;border-radius:8px;padding:12px 16px;margin-bottom:12px;display:flex;align-items:center;justify-content:between;gap:12px">
    <div style="flex-grow:1">
      <div style="font-weight:600;font-size:0.85rem;color:#F1F5F9">${escapeHtml(a.asset_type.toUpperCase())}</div>
      <a href="${escapeHtml(a.asset_url || '')}" target="_blank" style="color:#00BCD4;font-size:0.8rem;word-break:break-all;text-decoration:none">${escapeHtml(a.asset_url || '')}</a>
      ${a.description ? `<div style="font-size:0.75rem;color:#64748B;margin-top:4px">${escapeHtml(a.description)}</div>` : ''}
    </div>
    <form action="/admin/asset/delete/${salon.slug}" method="POST" onsubmit="return confirm('Are you sure you want to delete this asset?');">
      <input type="hidden" name="asset_id" value="${a.id}" />
      <button type="submit" style="background:#7F1D1D;color:#FCA5A5;border:1px solid #EF4444;padding:6px 12px;border-radius:4px;font-size:0.75rem;font-weight:700;cursor:pointer">Delete</button>
    </form>
  </div>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Edit ${escapeHtml(salon.business_name)} — SalonGrowth</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0F172A;
      color: #CBD5E1;
      padding: 32px 16px;
    }
    .container {
      max-width: 960px;
      margin: 0 auto;
    }
    .back-link {
      display: inline-block;
      margin-bottom: 24px;
      color: #94A3B8;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
    }
    .back-link:hover { color: #00BCD4; }
    .header {
      background: #1E293B;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 24px 32px;
      margin-bottom: 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
    }
    .header h1 { font-size: 1.6rem; color: #F1F5F9; font-weight: 700; }
    .header p { color: #64748B; font-size: 0.85rem; margin-top: 4px; }
    .badge-lead { font-family: monospace; background: #0F172A; border: 1px solid #334155; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; color: #38BDF8; }
    
    .grid { display: grid; grid-template-columns: 2fr 1fr; gap: 28px; }
    @media (max-width: 768px) { .grid { grid-template-columns: 1fr; } }
    
    .panel {
      background: #1E293B;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 28px;
      margin-bottom: 28px;
    }
    .panel-title { font-size: 1.1rem; color: #F1F5F9; margin-bottom: 20px; font-weight: 700; border-bottom: 1px solid #334155; padding-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em; }
    
    .form-group { margin-bottom: 20px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    @media (max-width: 500px) { .form-row { grid-template-columns: 1fr; gap: 0; } }
    
    label { display: block; font-size: 0.82rem; color: #94A3B8; margin-bottom: 8px; font-weight: 600; }
    input[type="text"], input[type="email"], select, textarea {
      width: 100%;
      padding: 10px 14px;
      background: #0F172A;
      border: 1px solid #334155;
      border-radius: 6px;
      color: #F1F5F9;
      font-size: 0.92rem;
      transition: border-color 0.2s;
    }
    input[type="text"]:focus, input[type="email"]:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #00BCD4;
    }
    textarea { resize: vertical; min-height: 80px; font-family: inherit; }
    
    .color-group { display: flex; align-items: center; gap: 12px; }
    input[type="color"] {
      width: 44px; height: 38px;
      background: none; border: 1px solid #334155; border-radius: 6px; cursor: pointer;
    }
    
    .toggle-group { display: flex; align-items: center; gap: 10px; }
    .toggle-group input[type="checkbox"] {
      width: 18px; height: 18px; cursor: pointer; accent-color: #00BCD4;
    }
    
    .btn-save {
      background: linear-gradient(135deg, #00BCD4, #0284C7);
      color: #0F172A;
      border: none;
      padding: 14px 28px;
      border-radius: 6px;
      font-size: 0.95rem;
      font-weight: 700;
      cursor: pointer;
      width: 100%;
      transition: opacity 0.2s;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .btn-save:hover { opacity: 0.9; }
    
    .banner {
      background: #065F46; border: 1px solid #059669; color: #34D399;
      padding: 12px 20px; border-radius: 8px; font-size: 0.9rem; margin-bottom: 24px; font-weight: 600;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <a href="/admin" class="back-link">← Back to Salon Directory</a>
    
    ${message ? `<div class="banner">✨ ${message}</div>` : ''}

    <div class="header">
      <div>
        <h1>Edit Salon Settings</h1>
        <p>${escapeHtml(salon.business_name)} &middot; ${escapeHtml(salon.city ?? '')}</p>
      </div>
      <div style="display:flex;align-items:center;gap:12px">
        <span class="badge-lead">${escapeHtml(salon.lead_id)}</span>
        <a href="/preview/${salon.slug}" target="_blank" style="background:#00BCD4;color:#0F172A;text-decoration:none;font-weight:700;padding:8px 16px;border-radius:6px;font-size:0.85rem">View Live Preview</a>
      </div>
    </div>

    <div class="grid">
      <div>
        <!-- Profile / Content Form -->
        <form action="/admin/save/${salon.slug}" method="POST">
          <div class="panel">
            <h2 class="panel-title">Business Profile</h2>
            
            <div class="form-group">
              <label for="business_name">Salon Business Name</label>
              <input type="text" id="business_name" name="business_name" value="${escapeHtml(salon.business_name)}" required />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="city">City</label>
                <input type="text" id="city" name="city" value="${escapeHtml(salon.city ?? '')}" required />
              </div>
              <div class="form-group">
                <label for="niche_category">Niche Category</label>
                <input type="text" id="niche_category" name="niche_category" value="${escapeHtml(salon.niche_category ?? '')}" />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="phone_primary">Primary Phone</label>
                <input type="text" id="phone_primary" name="phone_primary" value="${escapeHtml(salon.phone_primary ?? '')}" />
              </div>
              <div class="form-group">
                <label for="phone_secondary">Secondary Phone</label>
                <input type="text" id="phone_secondary" name="phone_secondary" value="${escapeHtml(salon.phone_secondary ?? '')}" />
              </div>
            </div>

            <div class="form-group">
              <label for="email">Business Email</label>
              <input type="email" id="email" name="email" value="${escapeHtml(salon.email ?? '')}" />
            </div>

            <div class="form-group">
              <label for="hours">Opening Hours</label>
              <input type="text" id="hours" name="hours" value="${escapeHtml(salon.hours ?? 'Mon - Sat: 9:00 AM - 7:00 PM | Sun: Closed')}" />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="instagram_url">Instagram Page URL</label>
                <input type="text" id="instagram_url" name="instagram_url" value="${escapeHtml(salon.instagram_url ?? '')}" placeholder="https://instagram.com/..." />
              </div>
              <div class="form-group">
                <label for="facebook_url">Facebook Page URL</label>
                <input type="text" id="facebook_url" name="facebook_url" value="${escapeHtml(salon.facebook_url ?? '')}" placeholder="https://facebook.com/..." />
              </div>
            </div>

            <div class="form-group">
              <label for="google_maps_url">Google Maps Search/Location URL</label>
              <input type="text" id="google_maps_url" name="google_maps_url" value="${escapeHtml(salon.google_maps_url ?? '')}" />
            </div>
            
            <div class="form-group">
              <label for="digital_maturity">Digital Maturity Tier</label>
              <select id="digital_maturity" name="digital_maturity">
                <option value="Low" ${salon.digital_maturity === 'Low' ? 'selected' : ''}>Low Maturity</option>
                <option value="Medium" ${salon.digital_maturity === 'Medium' ? 'selected' : ''}>Medium Maturity</option>
                <option value="High" ${salon.digital_maturity === 'High' ? 'selected' : ''}>High Maturity</option>
              </select>
            </div>
          </div>

          <div class="panel">
            <h2 class="panel-title">Theme &amp; Brand Tokens</h2>
            
            <div class="form-group">
              <label for="theme_id">Premium Theme Selection</label>
              <select id="theme_id" name="theme_id">
                ${themeOptions}
              </select>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="primary_color">Brand Primary Color</label>
                <div class="color-group">
                  <input type="color" id="primary_color" name="primary_color" value="${salon.primary_color}" />
                  <input type="text" value="${salon.primary_color}" oninput="document.getElementById('primary_color').value = this.value" style="width:100px;font-family:monospace" />
                </div>
              </div>
              
              <div class="form-group">
                <label for="secondary_color">Brand Secondary Color</label>
                <div class="color-group">
                  <input type="color" id="secondary_color" name="secondary_color" value="${salon.secondary_color}" />
                  <input type="text" value="${salon.secondary_color}" oninput="document.getElementById('secondary_color').value = this.value" style="width:100px;font-family:monospace" />
                </div>
              </div>
            </div>
          </div>

          <div class="panel">
            <h2 class="panel-title">Copywriting &amp; Hero Copy</h2>
            
            <div class="form-group">
              <label for="hero_headline">Hero Headline Text</label>
              <input type="text" id="hero_headline" name="hero_headline" value="${escapeHtml(salon.hero_headline ?? '')}" />
            </div>

            <div class="form-group">
              <label for="hero_subheadline">Hero Subheadline Text</label>
              <textarea id="hero_subheadline" name="hero_subheadline">${escapeHtml(salon.hero_subheadline ?? '')}</textarea>
            </div>

            <div class="form-group">
              <label for="about_summary">About/Introduction Summary</label>
              <textarea id="about_summary" name="about_summary">${escapeHtml(salon.about_summary ?? '')}</textarea>
            </div>

            <div class="form-group">
              <label for="featured_services">Featured Services (comma-separated)</label>
              <textarea id="featured_services" name="featured_services" placeholder="Hair Cut & Blow Dry, Keratin Treatment, Hair Coloring">${escapeHtml(salon.featured_services ?? '')}</textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="service_category_1">Service Category 1</label>
                <input type="text" id="service_category_1" name="service_category_1" value="${escapeHtml(salon.service_category_1 ?? '')}" placeholder="e.g. Hair Cut & Styling" />
              </div>
              <div class="form-group">
                <label for="service_category_2">Service Category 2</label>
                <input type="text" id="service_category_2" name="service_category_2" value="${escapeHtml(salon.service_category_2 ?? '')}" placeholder="e.g. Hair Color & Highlights" />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="service_category_3">Service Category 3</label>
                <input type="text" id="service_category_3" name="service_category_3" value="${escapeHtml(salon.service_category_3 ?? '')}" placeholder="e.g. Restorative Treatments" />
              </div>
              <div class="form-group">
                <label for="bridal_or_specialty_offer">Bridal/Specialty Offer Title</label>
                <input type="text" id="bridal_or_specialty_offer" name="bridal_or_specialty_offer" value="${escapeHtml(salon.bridal_or_specialty_offer ?? '')}" placeholder="e.g. Premium Bridal Packages" />
              </div>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label for="primary_cta">Primary CTA Text</label>
                <input type="text" id="primary_cta" name="primary_cta" value="${escapeHtml(salon.primary_cta ?? 'WhatsApp Us')}" />
              </div>
              <div class="form-group">
                <label for="secondary_cta">Secondary CTA Text</label>
                <input type="text" id="secondary_cta" name="secondary_cta" value="${escapeHtml(salon.secondary_cta ?? 'Call Now')}" />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="whatsapp_link">WhatsApp Custom Message Link (e.g. https://wa.me/...)</label>
                <input type="text" id="whatsapp_link" name="whatsapp_link" value="${escapeHtml(salon.whatsapp_link ?? '')}" />
              </div>
              <div class="form-group">
                <label for="tel_link">Direct Telephone Call Link (tel:)</label>
                <input type="text" id="tel_link" name="tel_link" value="${escapeHtml(salon.tel_link ?? '')}" />
              </div>
            </div>
          </div>

          <div class="panel">
            <h2 class="panel-title">Pricing &amp; Proposal Details</h2>
            
            <div class="form-row">
              <div class="form-group">
                <label for="suggested_setup_fee_lkr">Suggested Setup Fee (LKR)</label>
                <input type="text" id="suggested_setup_fee_lkr" name="suggested_setup_fee_lkr" value="${salon.suggested_setup_fee_lkr}" />
              </div>
              <div class="form-group">
                <label for="suggested_monthly_fee_lkr">Suggested Monthly Fee (LKR)</label>
                <input type="text" id="suggested_monthly_fee_lkr" name="suggested_monthly_fee_lkr" value="${salon.suggested_monthly_fee_lkr}" />
              </div>
            </div>

            <div class="form-group">
              <label for="proposal_summary">Proposal Summary/Pitch</label>
              <textarea id="proposal_summary" name="proposal_summary" placeholder="Summary pitch to the owner...">${escapeHtml(salon.proposal_summary ?? '')}</textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="urgency_offer">Urgency Offer</label>
                <input type="text" id="urgency_offer" name="urgency_offer" value="${escapeHtml(salon.urgency_offer ?? '')}" placeholder="e.g. Launch Discount" />
              </div>
              <div class="form-group">
                <label for="sales_angle">Sales Angle/Closer pitch</label>
                <input type="text" id="sales_angle" name="sales_angle" value="${escapeHtml(salon.sales_angle ?? '')}" placeholder="e.g. Catch local search traffic" />
              </div>
            </div>
          </div>

          <div class="panel">
            <h2 class="panel-title">Frequently Asked Questions (FAQs)</h2>
            <p style="font-size:0.75rem;color:#64748B;margin-top:-10px;margin-bottom:15px">Format: "Q: question | A: answer"</p>
            
            <div class="form-group">
              <label for="faq_1">FAQ Item 1</label>
              <input type="text" id="faq_1" name="faq_1" value="${escapeHtml(salon.faq_1 ?? '')}" placeholder="Q: Do I need to book? | A: Yes..." />
            </div>

            <div class="form-group">
              <label for="faq_2">FAQ Item 2</label>
              <input type="text" id="faq_2" name="faq_2" value="${escapeHtml(salon.faq_2 ?? '')}" placeholder="Q: What payments? | A: Cash..." />
            </div>

            <div class="form-group">
              <label for="faq_3">FAQ Item 3</label>
              <input type="text" id="faq_3" name="faq_3" value="${escapeHtml(salon.faq_3 ?? '')}" placeholder="Q: Parking? | A: Yes..." />
            </div>
          </div>

          <div class="panel">
            <h2 class="panel-title">SEO &amp; Local Optimization</h2>
            
            <div class="form-group">
              <label for="seo_title">SEO Browser Title</label>
              <input type="text" id="seo_title" name="seo_title" value="${escapeHtml(salon.seo_title ?? '')}" />
            </div>

            <div class="form-group">
              <label for="seo_description">SEO Meta Description</label>
              <textarea id="seo_description" name="seo_description">${escapeHtml(salon.seo_description ?? '')}</textarea>
            </div>

            <div class="form-group">
              <label for="local_keywords">Local Target Keywords (comma-separated)</label>
              <input type="text" id="local_keywords" name="local_keywords" value="${escapeHtml(salon.local_keywords ?? '')}" placeholder="beauty salon kandana, hair salon kandana" />
            </div>
          </div>

          <div class="panel">
            <h2 class="panel-title">Testimonials / Reviews</h2>
            
            <div class="form-group">
              <label for="testimonial_1">Client Review 1</label>
              <textarea id="testimonial_1" name="testimonial_1" placeholder="Review 1 content...">${escapeHtml(salon.testimonial_1 ?? '')}</textarea>
            </div>
            
            <div class="form-group">
              <label for="testimonial_2">Client Review 2</label>
              <textarea id="testimonial_2" name="testimonial_2" placeholder="Review 2 content...">${escapeHtml(salon.testimonial_2 ?? '')}</textarea>
            </div>
            
            <div class="form-group">
              <label for="testimonial_3">Client Review 3</label>
              <textarea id="testimonial_3" name="testimonial_3" placeholder="Review 3 content...">${escapeHtml(salon.testimonial_3 ?? '')}</textarea>
            </div>
          </div>

          <div class="panel">
            <h2 class="panel-title">Publish Options</h2>
            <div class="form-group toggle-group">
              <input type="checkbox" id="live_enabled" name="live_enabled" ${salon.live_enabled === 1 ? 'checked' : ''} />
              <label for="live_enabled" style="margin-bottom:0;cursor:pointer;font-size:0.95rem;color:#F1F5F9">
                Publish live site serving on <strong>/live/${salon.slug}</strong> instead of coming soon placeholder.
              </label>
            </div>
          </div>

          <button type="submit" class="btn-save">Save All Modifications</button>
        </form>
      </div>

      <div>
        <!-- Media Gallery & Assets Management -->
        <div class="panel">
          <h2 class="panel-title">Media &amp; Gallery</h2>
          
          <div style="margin-bottom:24px">
            <h3 style="font-size:0.9rem;color:#F1F5F9;margin-bottom:12px;text-transform:uppercase;letter-spacing:0.02em">Add New Media Asset</h3>
            <form action="/admin/asset/add/${salon.slug}" method="POST">
              <div class="form-group">
                <label for="asset_type">Asset Type</label>
                <select id="asset_type" name="asset_type">
                  <option value="gallery">Gallery Photo</option>
                  <option value="logo">Logo File</option>
                  <option value="hero">Hero Background</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="asset_url">Asset URL / Path</label>
                <input type="text" id="asset_url" name="asset_url" placeholder="/assets/custom/logo.jpg" required />
              </div>

              <div class="form-group">
                <label for="description">Short Label / Description</label>
                <input type="text" id="description" name="description" placeholder="Logo transformation, front desk, etc." />
              </div>
              
              <button type="submit" style="width:100%;padding:10px;background:#334155;color:#F1F5F9;border:1px solid #475569;border-radius:6px;font-weight:700;cursor:pointer;font-size:0.8rem;text-transform:uppercase">Upload / Connect</button>
            </form>
          </div>

          <h3 style="font-size:0.9rem;color:#F1F5F9;margin-bottom:12px;text-transform:uppercase;letter-spacing:0.02em;border-top:1px solid #334155;padding-top:20px">Connected Assets</h3>
          ${assets.length > 0 ? assetsRows : `<p style="font-size:0.8rem;color:#64748B;text-align:center;padding:20px">No custom images connected. Themes will automatically fall back to the dynamic brand placeholders.</p>`}
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function adminErrorHtml(message: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Admin Error — SalonGrowth</title>
  <style>
    body{font-family:system-ui,sans-serif;background:#0F172A;color:#CBD5E1;
         display:flex;align-items:center;justify-content:center;min-height:100vh}
    .card{background:#1E293B;border:1px solid #7F1D1D;border-radius:12px;padding:48px;max-width:520px;text-align:center}
    h1{color:#F87171;margin-bottom:12px}
    code{display:block;background:#0F172A;padding:12px;border-radius:6px;margin-top:16px;font-size:0.85rem;color:#FCA5A5;word-break:break-all}
    .btn { display:inline-block; margin-top:20px; padding:10px 20px; background:#334155; color:#fff; text-decoration:none; border-radius:6px; font-weight:600; font-size:0.9rem }
  </style>
</head>
<body>
  <div class="card">
    <h1>Admin Error</h1>
    <p>Could not process admin action. Please check logs.</p>
    <code>${escapeHtml(message)}</code>
    <a href="/admin" class="btn">Return to Directory</a>
  </div>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
