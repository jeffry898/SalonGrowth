/**
 * Analytics Route Handler
 * Provides admin analytics dashboard with charts for salon performance metrics
 */

import type { Env } from '../types.js';

export async function handleAnalytics(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
  params: { action?: string }
): Promise<Response> {
  // Auth check
  const cookie = request.headers.get('Cookie') || '';
  if (!cookie.includes('salon_admin_session=authenticated_secure_2026')) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/admin' },
    });
  }

  // Handle event tracking beacon
  if (params.action === 'track') {
    return handleTrackEvent(request, env);
  }

  // Handle JSON data API for charts
  if (params.action === 'data') {
    return handleAnalyticsData(request, env);
  }

  // Render analytics dashboard
  return renderAnalyticsDashboard(request, env);
}

async function handleTrackEvent(request: Request, env: Env): Promise<Response> {
  try {
    const body = await request.json() as {
      lead_id: string;
      event_type: string;
      page_type: string;
    };
    
    if (!body.lead_id || !body.event_type || !body.page_type) {
      return new Response('Bad Request', { status: 400 });
    }

    const referrer = request.headers.get('Referer') || '';
    const userAgent = request.headers.get('User-Agent') || '';

    await env.DB.prepare(
      `INSERT INTO page_events (lead_id, event_type, page_type, referrer, user_agent) VALUES (?, ?, ?, ?, ?)`
    ).bind(body.lead_id, body.event_type, body.page_type, referrer, userAgent).run();

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

async function handleAnalyticsData(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const days = parseInt(url.searchParams.get('days') || '30');

  // Top salons by views
  const topSalons = await env.DB.prepare(`
    SELECT s.business_name, s.slug, s.city, 
           COUNT(CASE WHEN e.event_type = 'view' THEN 1 END) as views,
           COUNT(CASE WHEN e.event_type = 'whatsapp_click' THEN 1 END) as wa_clicks,
           COUNT(CASE WHEN e.event_type = 'booking_click' THEN 1 END) as bookings
    FROM salons s
    LEFT JOIN page_events e ON s.lead_id = e.lead_id 
      AND e.created_at >= datetime('now', '-' || ? || ' days')
    GROUP BY s.lead_id
    ORDER BY views DESC
    LIMIT 20
  `).bind(days).all();

  // Daily views for the last 30 days
  const dailyViews = await env.DB.prepare(`
    SELECT date(created_at) as day, 
           COUNT(CASE WHEN event_type = 'view' THEN 1 END) as views,
           COUNT(CASE WHEN event_type = 'whatsapp_click' THEN 1 END) as wa_clicks,
           COUNT(CASE WHEN event_type = 'booking_click' THEN 1 END) as bookings
    FROM page_events
    WHERE created_at >= datetime('now', '-' || ? || ' days')
    GROUP BY day
    ORDER BY day ASC
  `).bind(days).all();

  // City breakdown
  const cityStats = await env.DB.prepare(`
    SELECT s.city, COUNT(DISTINCT s.lead_id) as salons,
           COUNT(e.id) as total_events
    FROM salons s
    LEFT JOIN page_events e ON s.lead_id = e.lead_id
    GROUP BY s.city
    ORDER BY total_events DESC
    LIMIT 15
  `).all();

  // Theme breakdown
  const themeStats = await env.DB.prepare(`
    SELECT ta.theme_name, COUNT(DISTINCT s.lead_id) as count,
           COUNT(e.id) as events
    FROM theme_assignments ta
    JOIN salons s ON ta.lead_id = s.lead_id
    LEFT JOIN page_events e ON s.lead_id = e.lead_id
    GROUP BY ta.theme_id
    ORDER BY count DESC
  `).all();

  // Summary totals
  const totals = await env.DB.prepare(`
    SELECT 
      COUNT(CASE WHEN event_type = 'view' THEN 1 END) as total_views,
      COUNT(CASE WHEN event_type = 'whatsapp_click' THEN 1 END) as total_wa_clicks,
      COUNT(CASE WHEN event_type = 'booking_click' THEN 1 END) as total_bookings,
      COUNT(CASE WHEN event_type = 'call_click' THEN 1 END) as total_calls
    FROM page_events
    WHERE created_at >= datetime('now', '-' || ? || ' days')
  `).bind(days).first();

  const totalSalons = await env.DB.prepare(`SELECT COUNT(*) as c FROM salons`).first();
  const liveSalons = await env.DB.prepare(`SELECT COUNT(*) as c FROM salons WHERE live_enabled = 1`).first();
  const paidSalons = await env.DB.prepare(`SELECT COUNT(*) as c FROM salons WHERE payment_status = 'paid'`).first();

  return new Response(JSON.stringify({
    summary: {
      ...totals,
      total_salons: (totalSalons as any)?.c || 0,
      live_salons: (liveSalons as any)?.c || 0,
      paid_salons: (paidSalons as any)?.c || 0,
      days,
    },
    topSalons: topSalons.results,
    dailyViews: dailyViews.results,
    cityStats: cityStats.results,
    themeStats: themeStats.results,
  }), {
    headers: { 'Content-Type': 'application/json' },
  });
}

async function renderAnalyticsDashboard(request: Request, env: Env): Promise<Response> {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Analytics — SalonGrowth Admin</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', system-ui, sans-serif;
      background: #0d1117;
      color: #c9d1d9;
      min-height: 100vh;
    }
    .nav {
      background: #161b22;
      border-bottom: 1px solid #30363d;
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .nav-brand {
      font-size: 1.2rem;
      font-weight: 700;
      background: linear-gradient(135deg, #f59e0b, #ef4444);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-decoration: none;
    }
    .nav-links { display: flex; gap: 1.5rem; align-items: center; }
    .nav-links a {
      color: #8b949e;
      text-decoration: none;
      font-size: 0.9rem;
      padding: 0.4rem 0.8rem;
      border-radius: 6px;
      transition: all 0.2s;
    }
    .nav-links a:hover, .nav-links a.active {
      color: #f0f6fc;
      background: #21262d;
    }
    .nav-links a.active { color: #f59e0b; }
    
    .container { max-width: 1400px; margin: 0 auto; padding: 2rem; }
    
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .page-title { font-size: 1.8rem; font-weight: 700; color: #f0f6fc; }
    
    .period-selector {
      display: flex;
      gap: 0.5rem;
      background: #161b22;
      padding: 0.25rem;
      border-radius: 8px;
      border: 1px solid #30363d;
    }
    .period-btn {
      padding: 0.4rem 1rem;
      border: none;
      background: transparent;
      color: #8b949e;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.85rem;
      transition: all 0.2s;
    }
    .period-btn.active {
      background: #f59e0b;
      color: #0d1117;
      font-weight: 600;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .stat-card {
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 12px;
      padding: 1.5rem;
      transition: border-color 0.2s;
    }
    .stat-card:hover { border-color: #f59e0b; }
    .stat-label {
      font-size: 0.8rem;
      color: #8b949e;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 0.5rem;
    }
    .stat-value {
      font-size: 2.2rem;
      font-weight: 800;
      color: #f0f6fc;
      line-height: 1;
    }
    .stat-icon {
      font-size: 1.8rem;
      margin-bottom: 0.5rem;
    }
    .stat-change {
      font-size: 0.8rem;
      margin-top: 0.5rem;
      color: #3fb950;
    }
    
    .charts-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .chart-card {
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 12px;
      padding: 1.5rem;
    }
    .chart-title {
      font-size: 1rem;
      font-weight: 600;
      color: #f0f6fc;
      margin-bottom: 1.2rem;
    }
    .chart-container { position: relative; height: 280px; }
    
    .table-card {
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }
    .table-title {
      font-size: 1rem;
      font-weight: 600;
      color: #f0f6fc;
      margin-bottom: 1.2rem;
    }
    table { width: 100%; border-collapse: collapse; }
    th {
      font-size: 0.75rem;
      color: #8b949e;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid #21262d;
    }
    td {
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #21262d;
      font-size: 0.9rem;
    }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #1c2128; }
    
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 0.2rem 0.6rem;
      border-radius: 100px;
      font-size: 0.75rem;
      font-weight: 600;
    }
    .badge-green { background: rgba(63,185,80,0.15); color: #3fb950; }
    .badge-yellow { background: rgba(245,158,11,0.15); color: #f59e0b; }
    .badge-red { background: rgba(248,81,73,0.15); color: #f85149; }
    .badge-blue { background: rgba(58,130,246,0.15); color: #3a82f6; }
    
    .views-bar {
      height: 6px;
      background: #21262d;
      border-radius: 3px;
      overflow: hidden;
    }
    .views-fill {
      height: 100%;
      background: linear-gradient(90deg, #f59e0b, #ef4444);
      border-radius: 3px;
      transition: width 0.5s ease;
    }
    
    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 200px;
      color: #8b949e;
    }
    .spinner {
      width: 32px; height: 32px;
      border: 3px solid #30363d;
      border-top-color: #f59e0b;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-right: 1rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    
    @media (max-width: 900px) {
      .charts-grid { grid-template-columns: 1fr; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 600px) {
      .stats-grid { grid-template-columns: 1fr; }
      .container { padding: 1rem; }
    }
  </style>
</head>
<body>
  <nav class="nav">
    <a href="/admin" class="nav-brand">✂️ SalonGrowth</a>
    <div class="nav-links">
      <a href="/admin">Dashboard</a>
      <a href="/admin/analytics" class="active">Analytics</a>
      <a href="/admin/outreach">Outreach</a>
      <a href="/admin/billing">Billing</a>
      <a href="/admin/directory">Directory</a>
      <a href="/admin/logout">Logout</a>
    </div>
  </nav>

  <div class="container">
    <div class="page-header">
      <h1 class="page-title">📊 Analytics Dashboard</h1>
      <div class="period-selector">
        <button class="period-btn" onclick="loadData(7)">7d</button>
        <button class="period-btn active" onclick="loadData(30)">30d</button>
        <button class="period-btn" onclick="loadData(90)">90d</button>
        <button class="period-btn" onclick="loadData(365)">1y</button>
      </div>
    </div>

    <!-- Summary Stats -->
    <div class="stats-grid" id="stats-grid">
      <div class="loading"><div class="spinner"></div>Loading...</div>
    </div>

    <!-- Charts Row -->
    <div class="charts-grid">
      <div class="chart-card">
        <div class="chart-title">📈 Daily Activity (Views & Conversions)</div>
        <div class="chart-container">
          <canvas id="activityChart"></canvas>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-title">🎨 Theme Distribution</div>
        <div class="chart-container">
          <canvas id="themeChart"></canvas>
        </div>
      </div>
    </div>

    <!-- Top Salons Table -->
    <div class="table-card">
      <div class="table-title">🏆 Top Performing Salons</div>
      <div id="top-salons-table"><div class="loading"><div class="spinner"></div>Loading...</div></div>
    </div>

    <!-- City Stats -->
    <div class="table-card">
      <div class="chart-title">🏙️ Activity by City</div>
      <div id="city-table"><div class="loading"><div class="spinner"></div>Loading...</div></div>
    </div>
  </div>

  <script>
    let activityChart = null;
    let themeChart = null;
    let currentDays = 30;

    // Update active period button
    function setActivePeriod(days) {
      document.querySelectorAll('.period-btn').forEach((btn, i) => {
        btn.classList.toggle('active', [7, 30, 90, 365][i] === days);
      });
    }

    async function loadData(days = 30) {
      currentDays = days;
      setActivePeriod(days);
      
      try {
        const res = await fetch('/admin/analytics/data?days=' + days);
        const data = await res.json();
        renderStats(data.summary);
        renderActivityChart(data.dailyViews);
        renderThemeChart(data.themeStats);
        renderTopSalons(data.topSalons);
        renderCityStats(data.cityStats);
      } catch (e) {
        console.error('Failed to load analytics:', e);
      }
    }

    function renderStats(s) {
      const convRate = s.total_views > 0 
        ? ((s.total_wa_clicks + s.total_bookings) / s.total_views * 100).toFixed(1)
        : '0.0';
      
      document.getElementById('stats-grid').innerHTML = \`
        <div class="stat-card">
          <div class="stat-icon">👁️</div>
          <div class="stat-label">Page Views (\${s.days}d)</div>
          <div class="stat-value">\${(s.total_views || 0).toLocaleString()}</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">💬</div>
          <div class="stat-label">WhatsApp Clicks</div>
          <div class="stat-value">\${(s.total_wa_clicks || 0).toLocaleString()}</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📅</div>
          <div class="stat-label">Booking Clicks</div>
          <div class="stat-value">\${(s.total_bookings || 0).toLocaleString()}</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📞</div>
          <div class="stat-label">Call Clicks</div>
          <div class="stat-value">\${(s.total_calls || 0).toLocaleString()}</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🔄</div>
          <div class="stat-label">Conversion Rate</div>
          <div class="stat-value">\${convRate}%</div>
          <div class="stat-change">WhatsApp + Booking / Views</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏪</div>
          <div class="stat-label">Total Salons</div>
          <div class="stat-value">\${(s.total_salons || 0).toLocaleString()}</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🟢</div>
          <div class="stat-label">Live Sites</div>
          <div class="stat-value">\${(s.live_salons || 0).toLocaleString()}</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">💰</div>
          <div class="stat-label">Paid Clients</div>
          <div class="stat-value">\${(s.paid_salons || 0).toLocaleString()}</div>
        </div>
      \`;
    }

    function renderActivityChart(daily) {
      const canvas = document.getElementById('activityChart');
      if (activityChart) { activityChart.destroy(); }
      
      activityChart = new Chart(canvas, {
        type: 'line',
        data: {
          labels: daily.map(d => new Date(d.day).toLocaleDateString('en', {month:'short',day:'numeric'})),
          datasets: [
            {
              label: 'Views',
              data: daily.map(d => d.views),
              borderColor: '#f59e0b',
              backgroundColor: 'rgba(245,158,11,0.1)',
              tension: 0.4,
              fill: true,
            },
            {
              label: 'WhatsApp Clicks',
              data: daily.map(d => d.wa_clicks),
              borderColor: '#3fb950',
              backgroundColor: 'rgba(63,185,80,0.1)',
              tension: 0.4,
            },
            {
              label: 'Bookings',
              data: daily.map(d => d.bookings),
              borderColor: '#3a82f6',
              backgroundColor: 'rgba(58,130,246,0.1)',
              tension: 0.4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#8b949e', boxWidth: 12, font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: '#8b949e', font: { size: 10 } }, grid: { color: '#21262d' } },
            y: { ticks: { color: '#8b949e', font: { size: 10 } }, grid: { color: '#21262d' }, beginAtZero: true },
          },
        },
      });
    }

    function renderThemeChart(themes) {
      const canvas = document.getElementById('themeChart');
      if (themeChart) { themeChart.destroy(); }
      
      const colors = ['#f59e0b','#ef4444','#3a82f6','#3fb950','#a855f7','#06b6d4','#f97316','#ec4899','#84cc16','#14b8a6'];
      
      themeChart = new Chart(canvas, {
        type: 'doughnut',
        data: {
          labels: themes.map(t => (t.theme_name || 'Unknown').replace('theme_','').replace(/_/g,' ')),
          datasets: [{
            data: themes.map(t => t.count),
            backgroundColor: colors,
            borderColor: '#161b22',
            borderWidth: 3,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#8b949e', boxWidth: 10, font: { size: 10 }, padding: 8 },
            },
          },
        },
      });
    }

    function renderTopSalons(salons) {
      if (!salons || salons.length === 0) {
        document.getElementById('top-salons-table').innerHTML = '<p style="color:#8b949e;text-align:center;padding:2rem">No data yet — salons will appear here once visitors start viewing their pages.</p>';
        return;
      }
      const maxViews = Math.max(...salons.map(s => s.views || 0), 1);
      document.getElementById('top-salons-table').innerHTML = \`
        <table>
          <thead><tr>
            <th>#</th><th>Salon</th><th>City</th><th>Views</th><th>WhatsApp</th><th>Bookings</th><th>Conv %</th><th>Actions</th>
          </tr></thead>
          <tbody>
            \${salons.map((s, i) => {
              const conv = s.views > 0 ? ((s.wa_clicks + s.bookings) / s.views * 100).toFixed(1) : '0.0';
              const pct = Math.round((s.views / maxViews) * 100);
              return \`<tr>
                <td style="color:#8b949e">\${i+1}</td>
                <td>
                  <strong style="color:#f0f6fc">\${s.business_name || 'Unknown'}</strong>
                  <div class="views-bar" style="width:120px;margin-top:4px">
                    <div class="views-fill" style="width:\${pct}%"></div>
                  </div>
                </td>
                <td><span class="badge badge-blue">\${s.city || '—'}</span></td>
                <td style="color:#f0f6fc;font-weight:600">\${(s.views||0).toLocaleString()}</td>
                <td style="color:#3fb950">\${(s.wa_clicks||0).toLocaleString()}</td>
                <td style="color:#3a82f6">\${(s.bookings||0).toLocaleString()}</td>
                <td><span class="badge \${parseFloat(conv)>10?'badge-green':parseFloat(conv)>3?'badge-yellow':'badge-red'}">\${conv}%</span></td>
                <td>
                  <a href="/preview/\${s.slug}" target="_blank" style="color:#f59e0b;font-size:0.8rem">Preview</a> |
                  <a href="/admin/edit/\${s.slug}" style="color:#8b949e;font-size:0.8rem">Edit</a>
                </td>
              </tr>\`;
            }).join('')}
          </tbody>
        </table>
      \`;
    }

    function renderCityStats(cities) {
      if (!cities || cities.length === 0) {
        document.getElementById('city-table').innerHTML = '<p style="color:#8b949e;padding:1rem">No city data</p>';
        return;
      }
      document.getElementById('city-table').innerHTML = \`
        <table>
          <thead><tr><th>City</th><th>Salons</th><th>Total Events</th><th>Avg Events/Salon</th></tr></thead>
          <tbody>
            \${cities.map(c => {
              const avg = c.salons > 0 ? (c.total_events / c.salons).toFixed(1) : '0';
              return \`<tr>
                <td><strong style="color:#f0f6fc">\${c.city || '—'}</strong></td>
                <td>\${c.salons}</td>
                <td>\${(c.total_events||0).toLocaleString()}</td>
                <td>\${avg}</td>
              </tr>\`;
            }).join('')}
          </tbody>
        </table>
      \`;
    }

    // Initial load
    loadData(30);
  </script>
</body>
</html>`;

  return new Response(html, {
    headers: { 'Content-Type': 'text/html;charset=UTF-8' },
  });
}
