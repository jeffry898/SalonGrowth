/**
 * SalonGrowth — Public Salon Directory
 * GET /directory or / → searchable public listing of all live salons
 */

import type { Env, RouteHandler, SalonData } from '../types.js';

function esc(s: string | null | undefined): string {
  if (!s) return '';
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export async function handleDirectory(
  request: Request,
  env: Env,
  _ctx: ExecutionContext,
  _params: Record<string, string>
): Promise<Response> {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1');
  const city = url.searchParams.get('city') || '';
  const niche = url.searchParams.get('niche') || '';
  const q = url.searchParams.get('q') || '';
  const perPage = 24;
  const offset = (page - 1) * perPage;

  try {
    const conditions: string[] = [];
    const binds: (string | number)[] = [];

    // Only show live salons publicly
    conditions.push('s.live_enabled = 1');

    if (city) { conditions.push('s.city = ?'); binds.push(city); }
    if (niche) { conditions.push('s.niche_category LIKE ?'); binds.push(`%${niche}%`); }
    if (q) {
      conditions.push('(s.business_name LIKE ? OR s.city LIKE ?)');
      binds.push(`%${q}%`, `%${q}%`);
    }

    const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';

    const [salonsResult, totalResult, citiesResult, nichesResult] = await Promise.all([
      env.DB.prepare(`
        SELECT s.slug, s.business_name, s.city, s.district,
               s.phone_primary, s.niche_category,
               ta.theme_name, ta.primary_color,
               sc.hero_headline, sc.about_summary
        FROM salons s
        LEFT JOIN theme_assignments ta ON s.lead_id = ta.lead_id
        LEFT JOIN salon_content sc ON s.lead_id = sc.lead_id
        ${where}
        ORDER BY s.business_name ASC
        LIMIT ? OFFSET ?
      `).bind(...binds, perPage, offset).all(),

      env.DB.prepare(`SELECT COUNT(*) as c FROM salons s ${where}`)
        .bind(...binds).first() as Promise<{ c: number } | null>,

      env.DB.prepare(`SELECT DISTINCT city FROM salons WHERE live_enabled = 1 AND city IS NOT NULL ORDER BY city ASC LIMIT 30`).all(),

      env.DB.prepare(`SELECT DISTINCT niche_category FROM salons WHERE live_enabled = 1 AND niche_category IS NOT NULL ORDER BY niche_category ASC LIMIT 20`).all(),
    ]);

    const salons = salonsResult.results as any[];
    const total = (totalResult as any)?.c || 0;
    const totalPages = Math.ceil(total / perPage);
    const cities = (citiesResult.results as any[]).map(r => r.city);
    const niches = (nichesResult.results as any[]).map(r => r.niche_category);

    const html = renderDirectoryPage({
      salons, total, totalPages, page, perPage, cities, niches,
      filters: { city, niche, q },
    });

    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html;charset=UTF-8', 'Cache-Control': 'public, max-age=300' },
    });
  } catch (err) {
    console.error('[handleDirectory] Error:', err);
    return new Response('Server error', { status: 500 });
  }
}

function renderDirectoryPage(data: {
  salons: any[];
  total: number;
  totalPages: number;
  page: number;
  perPage: number;
  cities: string[];
  niches: string[];
  filters: { city: string; niche: string; q: string };
}): string {
  const { salons, total, totalPages, page, perPage, cities, niches, filters } = data;

  const salonCards = salons.length > 0
    ? salons.map(s => {
        const initials = (s.business_name || '?').split(' ').filter(Boolean).map((w: string) => w[0]).join('').substring(0, 2).toUpperCase();
        const color = s.primary_color || '#8B5CF6';
        const niche = s.niche_category || 'Beauty & Wellness';
        const about = (s.about_summary || s.hero_headline || 'Premium beauty services').substring(0, 100);
        return `
        <a href="/live/${esc(s.slug)}" class="salon-card" style="--card-color:${esc(color)}">
          <div class="card-header" style="background:linear-gradient(135deg,${esc(color)}22,${esc(color)}11)">
            <div class="card-monogram" style="background:${esc(color)}">${esc(initials)}</div>
          </div>
          <div class="card-body">
            <div class="card-name">${esc(s.business_name)}</div>
            <div class="card-city">📍 ${esc(s.city || 'Sri Lanka')}</div>
            <div class="card-niche">${esc(niche)}</div>
            <div class="card-about">${esc(about)}${about.length >= 100 ? '…' : ''}</div>
          </div>
          <div class="card-footer">
            <span class="card-cta">View Site →</span>
          </div>
        </a>`;
      }).join('')
    : `<div class="no-results">
        <div style="font-size:3rem;margin-bottom:16px">🔍</div>
        <h3>No salons found</h3>
        <p>Try adjusting your search or filters</p>
      </div>`;

  const paginationHtml = totalPages > 1 ? `
    <div class="pagination">
      ${page > 1 ? `<a href="?page=${page - 1}&city=${esc(filters.city)}&niche=${esc(filters.niche)}&q=${esc(filters.q)}" class="page-btn">← Prev</a>` : ''}
      ${Array.from({ length: Math.min(totalPages, 8) }, (_, i) => {
        const p = i + 1;
        return `<a href="?page=${p}&city=${esc(filters.city)}&niche=${esc(filters.niche)}&q=${esc(filters.q)}" class="page-btn ${p === page ? 'active' : ''}">${p}</a>`;
      }).join('')}
      ${page < totalPages ? `<a href="?page=${page + 1}&city=${esc(filters.city)}&niche=${esc(filters.niche)}&q=${esc(filters.q)}" class="page-btn">Next →</a>` : ''}
    </div>
  ` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Discover the best salons and beauty studios across Sri Lanka. Browse premium salons, book appointments, and find your perfect beauty destination.">
  <title>Salon Directory — Find the Best Salons in Sri Lanka | Geniuzlab</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', system-ui, sans-serif;
      background: #070B18; color: #F0F4FF;
      min-height: 100vh;
    }

    /* ── Nav ── */
    .nav {
      background: rgba(7,11,24,0.95); backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      padding: 14px 32px; display: flex; align-items: center;
      justify-content: space-between; position: sticky; top: 0; z-index: 100;
    }
    .nav-brand {
      font-weight: 900; font-size: 1.2rem; text-decoration: none;
      background: linear-gradient(135deg, #8B5CF6, #06B6D4);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      display: flex; align-items: center; gap: 10px;
    }
    .nav-logo-mark {
      width: 32px; height: 32px; background: linear-gradient(135deg, #8B5CF6, #06B6D4);
      border-radius: 8px; display: flex; align-items: center; justify-content: center;
      font-weight: 900; color: white; font-size: 0.9rem; -webkit-text-fill-color: white;
    }

    /* ── Hero ── */
    .directory-hero {
      padding: 60px 24px 40px;
      text-align: center;
      background: radial-gradient(ellipse 100% 60% at 50% 0%, rgba(139,92,246,0.12), transparent 60%);
    }
    .directory-hero h1 { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 800; margin-bottom: 8px; }
    .directory-hero p { color: #8892B0; font-size: 1.05rem; }
    .salon-count {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(139,92,246,0.1); border: 1px solid rgba(139,92,246,0.25);
      color: #A78BFA; padding: 6px 16px; border-radius: 9999px;
      font-size: 0.82rem; font-weight: 600; margin-top: 16px; margin-bottom: 24px;
    }

    /* ── Search & Filters ── */
    .search-bar {
      max-width: 700px; margin: 0 auto 12px;
    }
    .search-input {
      width: 100%; padding: 14px 20px;
      background: #0F1629; border: 1px solid rgba(255,255,255,0.1);
      color: #F0F4FF; border-radius: 12px; font-size: 1rem;
      transition: border-color 0.2s;
    }
    .search-input:focus { outline: none; border-color: #8B5CF6; }
    .search-input::placeholder { color: #4A5568; }
    .filters-row {
      max-width: 700px; margin: 0 auto;
      display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-bottom: 8px;
    }
    .filter-select {
      padding: 8px 14px; background: #0F1629;
      border: 1px solid rgba(255,255,255,0.1);
      color: #F0F4FF; border-radius: 8px; font-size: 0.85rem;
      cursor: pointer;
    }
    .filter-btn {
      padding: 8px 20px; background: #8B5CF6;
      color: white; border: none; border-radius: 8px;
      font-weight: 600; font-size: 0.85rem; cursor: pointer;
    }
    .clear-link { color: #8892B0; font-size: 0.82rem; text-decoration: none; }
    .clear-link:hover { color: #F0F4FF; }

    /* ── Grid ── */
    .container { max-width: 1300px; margin: 0 auto; padding: 24px 24px 60px; }
    .results-header {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 20px; flex-wrap: wrap; gap: 8px;
    }
    .results-count { font-size: 0.9rem; color: #8892B0; }
    .salon-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 16px;
    }
    .salon-card {
      background: #0F1629; border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; overflow: hidden;
      text-decoration: none; color: inherit;
      transition: all 0.25s;
      display: flex; flex-direction: column;
    }
    .salon-card:hover {
      transform: translateY(-4px);
      border-color: var(--card-color);
      box-shadow: 0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px var(--card-color);
    }
    .card-header {
      padding: 20px; display: flex; align-items: center; justify-content: center;
      min-height: 80px;
    }
    .card-monogram {
      width: 52px; height: 52px; border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 900; font-size: 1.4rem; color: white;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }
    .card-body { padding: 0 18px 14px; flex: 1; }
    .card-name { font-weight: 700; font-size: 1rem; margin-bottom: 4px; color: #F0F4FF; }
    .card-city { font-size: 0.8rem; color: #8892B0; margin-bottom: 6px; }
    .card-niche {
      display: inline-block; padding: 3px 10px;
      background: rgba(139,92,246,0.12); border: 1px solid rgba(139,92,246,0.2);
      color: #A78BFA; border-radius: 9999px; font-size: 0.72rem; font-weight: 600;
      margin-bottom: 8px;
    }
    .card-about { font-size: 0.8rem; color: #6B7A99; line-height: 1.5; }
    .card-footer {
      padding: 12px 18px;
      border-top: 1px solid rgba(255,255,255,0.05);
    }
    .card-cta {
      font-size: 0.82rem; font-weight: 600; color: var(--card-color);
    }
    .no-results {
      grid-column: 1 / -1; text-align: center;
      padding: 60px 20px; color: #8892B0;
    }
    .no-results h3 { font-size: 1.2rem; margin-bottom: 8px; color: #F0F4FF; }

    /* ── Pagination ── */
    .pagination {
      display: flex; gap: 8px; justify-content: center;
      margin-top: 32px; flex-wrap: wrap;
    }
    .page-btn {
      padding: 10px 16px; background: #0F1629;
      border: 1px solid rgba(255,255,255,0.08);
      color: #C9D1E0; border-radius: 8px;
      text-decoration: none; font-size: 0.85rem; transition: all 0.2s;
    }
    .page-btn:hover { border-color: #8B5CF6; color: #8B5CF6; }
    .page-btn.active { background: #8B5CF6; border-color: #8B5CF6; color: white; font-weight: 700; }

    /* ── Footer ── */
    .dir-footer {
      text-align: center; padding: 24px;
      border-top: 1px solid rgba(255,255,255,0.05);
      font-size: 0.8rem; color: #4A5568;
    }
    .dir-footer a { color: #8B5CF6; text-decoration: none; }

    @media (max-width: 600px) {
      .salon-grid { grid-template-columns: 1fr 1fr; }
      .directory-hero { padding: 40px 16px 28px; }
    }
  </style>
</head>
<body>

<nav class="nav">
  <a href="/" class="nav-brand">
    <div class="nav-logo-mark">G</div>
    Geniuzlab
  </a>
  <span style="font-size:0.82rem;color:#8892B0">Sri Lanka's Salon Platform</span>
</nav>

<section class="directory-hero">
  <h1>Find Your Perfect Salon</h1>
  <p>Discover premium beauty studios and salons across Sri Lanka</p>
  <div class="salon-count">🏪 ${total.toLocaleString()} Salons Available</div>

  <form method="GET" action="/">
    <div class="search-bar">
      <input type="text" name="q" class="search-input" placeholder="Search salon name or city..." value="${esc(filters.q)}">
    </div>
    <div class="filters-row">
      <select name="city" class="filter-select">
        <option value="">All Cities</option>
        ${cities.map(c => `<option value="${esc(c)}" ${filters.city === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
      </select>
      <select name="niche" class="filter-select">
        <option value="">All Types</option>
        ${niches.map(n => `<option value="${esc(n)}" ${filters.niche === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
      </select>
      <button type="submit" class="filter-btn">Search</button>
      ${(filters.city || filters.niche || filters.q) ? `<a href="/" class="clear-link">Clear filters</a>` : ''}
    </div>
  </form>
</section>

<div class="container">
  <div class="results-header">
    <div class="results-count">Showing ${salons.length > 0 ? `${((page - 1) * perPage) + 1}–${Math.min(page * perPage, total)}` : '0'} of ${total.toLocaleString()} salons${filters.city ? ` in ${esc(filters.city)}` : ''}${filters.q ? ` matching "${esc(filters.q)}"` : ''}</div>
  </div>

  <div class="salon-grid">
    ${salonCards}
  </div>

  ${paginationHtml}
</div>

<footer class="dir-footer">
  <p>Powered by <a href="https://www.geniuzlab.com" target="_blank">Geniuzlab</a> — Sri Lanka's Premier Salon Digital Platform</p>
  <p style="margin-top:4px">Are you a salon owner? <a href="mailto:hello@geniuzlab.com">Contact us</a> to get your website listed.</p>
</footer>

</body>
</html>`;
}
