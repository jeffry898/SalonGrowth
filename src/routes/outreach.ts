/**
 * Outreach Route Handler
 * Admin module for managing WhatsApp/SMS outreach campaigns to salon leads
 */

import type { Env } from '../types.js';
import { cleanPhone } from '../themes/base.js';

export async function handleOutreach(
  request: Request,
  env: Env,
  ctx: ExecutionContext,
  params: { action?: string; slug?: string }
): Promise<Response> {
  // Auth check
  const cookie = request.headers.get('Cookie') || '';
  if (!cookie.includes('salon_admin_session=authenticated_secure_2026')) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/admin' },
    });
  }

  if (params.action === 'update' && params.slug && request.method === 'POST') {
    return handleOutreachUpdate(request, env, params.slug);
  }

  if (params.action === 'message' && params.slug) {
    return handleGenerateMessage(request, env, params.slug);
  }

  return renderOutreachDashboard(request, env);
}

async function handleOutreachUpdate(request: Request, env: Env, slug: string): Promise<Response> {
  const formData = await request.formData();
  const status = formData.get('status')?.toString() || '';
  const notes = formData.get('notes')?.toString() || '';
  const outreach_sent = formData.get('outreach_sent') ? 1 : 0;
  const reply_received = formData.get('reply_received') ? 1 : 0;
  const priority = formData.get('priority')?.toString() || 'Medium';
  const assigned_to = formData.get('assigned_to')?.toString() || '';
  const next_followup_at = formData.get('next_followup_at')?.toString() || '';

  // Get lead_id from slug
  const salon = await env.DB.prepare(
    'SELECT lead_id FROM salons WHERE slug = ?'
  ).bind(slug).first() as { lead_id: string } | null;

  if (!salon) {
    return new Response('Salon not found', { status: 404 });
  }

  await env.DB.prepare(`
    UPDATE outreach SET
      status = ?,
      notes = ?,
      outreach_sent = ?,
      reply_received = ?,
      priority = ?,
      assigned_to = ?,
      next_followup_at = ?,
      last_contacted_at = CASE WHEN ? = 1 THEN datetime('now') ELSE last_contacted_at END
    WHERE lead_id = ?
  `).bind(
    status, notes, outreach_sent, reply_received, priority,
    assigned_to, next_followup_at, outreach_sent, salon.lead_id
  ).run();

  return new Response(null, {
    status: 302,
    headers: { Location: '/admin/outreach?updated=1' },
  });
}

async function handleGenerateMessage(request: Request, env: Env, slug: string): Promise<Response> {
  const salon = await env.DB.prepare(`
    SELECT s.business_name, s.phone_primary, s.city, s.lead_id,
           sc.first_outreach_message, sc.urgency_offer, sc.pain_point_summary
    FROM salons s
    LEFT JOIN salon_content sc ON s.lead_id = sc.lead_id
    LEFT JOIN outreach o ON s.lead_id = o.lead_id
    WHERE s.slug = ?
  `).bind(slug).first() as any;

  if (!salon) {
    return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });
  }

  const previewUrl = `https://salon.geniuzlab.com/preview/${slug}`;
  const message = salon.first_outreach_message || 
    `Hi! I'm reaching out from SalonGrowth. We've built a free website preview for ${salon.business_name} in ${salon.city}. Check it out here: ${previewUrl}\n\n${salon.urgency_offer || 'Limited time offer — let us know if you\'d like to activate your site!'}`;

  const waUrl = `https://wa.me/${cleanPhone(salon.phone_primary)}?text=${encodeURIComponent(message)}`;

  return new Response(JSON.stringify({ message, waUrl, previewUrl }), {
    headers: { 'Content-Type': 'application/json' },
  });
}

async function renderOutreachDashboard(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1');
  const status = url.searchParams.get('status') || '';
  const priority = url.searchParams.get('priority') || '';
  const search = url.searchParams.get('q') || '';
  const updated = url.searchParams.get('updated') === '1';
  const perPage = 30;
  const offset = (page - 1) * perPage;

  // Build filter clause
  const conditions: string[] = [];
  const binds: (string | number)[] = [];

  if (status) { conditions.push('o.status = ?'); binds.push(status); }
  if (priority) { conditions.push('o.priority = ?'); binds.push(priority); }
  if (search) {
    conditions.push('(s.business_name LIKE ? OR s.phone_primary LIKE ? OR s.city LIKE ?)');
    binds.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';

  const [total, leads, stats] = await Promise.all([
    env.DB.prepare(`SELECT COUNT(*) as c FROM outreach o JOIN salons s ON o.lead_id = s.lead_id ${where}`)
      .bind(...binds).first() as Promise<{ c: number } | null>,

    env.DB.prepare(`
      SELECT s.slug, s.business_name, s.city, s.phone_primary, s.email,
             ta.preview_url,
             o.status, o.priority, o.outreach_sent, o.reply_received,
             o.last_contacted_at, o.next_followup_at, o.assigned_to, o.notes
      FROM outreach o
      JOIN salons s ON o.lead_id = s.lead_id
      LEFT JOIN theme_assignments ta ON s.lead_id = ta.lead_id
      ${where}
      ORDER BY CASE o.priority WHEN 'High' THEN 1 WHEN 'Medium' THEN 2 ELSE 3 END,
               o.status ASC
      LIMIT ? OFFSET ?
    `).bind(...binds, perPage, offset).all(),

    env.DB.prepare(`
      SELECT 
        COUNT(*) as total,
        COUNT(CASE WHEN o.status = 'New' THEN 1 END) as new_leads,
        COUNT(CASE WHEN o.outreach_sent = 1 THEN 1 END) as contacted,
        COUNT(CASE WHEN o.reply_received = 1 THEN 1 END) as replied,
        COUNT(CASE WHEN o.status = 'Converted' THEN 1 END) as converted
      FROM outreach o
    `).first(),
  ]);

  const s = stats as any;
  const totalPages = Math.ceil(((total as any)?.c || 0) / perPage);

  const statusColors: Record<string, string> = {
    'New': 'badge-blue',
    'Contacted': 'badge-yellow',
    'Replied': 'badge-green',
    'Converted': 'badge-green',
    'Not Interested': 'badge-red',
    'Follow Up': 'badge-yellow',
  };

  const priorityColors: Record<string, string> = {
    'High': 'badge-red',
    'Medium': 'badge-yellow',
    'Low': 'badge-blue',
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Outreach — SalonGrowth Admin</title>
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
      position: sticky; top: 0; z-index: 100;
    }
    .nav-brand {
      font-size: 1.2rem; font-weight: 700;
      background: linear-gradient(135deg, #f59e0b, #ef4444);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-decoration: none;
    }
    .nav-links { display: flex; gap: 1.5rem; align-items: center; }
    .nav-links a {
      color: #8b949e; text-decoration: none;
      font-size: 0.9rem; padding: 0.4rem 0.8rem;
      border-radius: 6px; transition: all 0.2s;
    }
    .nav-links a:hover, .nav-links a.active { color: #f0f6fc; background: #21262d; }
    .nav-links a.active { color: #f59e0b; }
    
    .container { max-width: 1400px; margin: 0 auto; padding: 2rem; }
    
    .page-header {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;
    }
    .page-title { font-size: 1.8rem; font-weight: 700; color: #f0f6fc; }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .stat-card {
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 10px;
      padding: 1.2rem;
      text-align: center;
    }
    .stat-label { font-size: 0.75rem; color: #8b949e; text-transform: uppercase; letter-spacing: 0.08em; }
    .stat-value { font-size: 2rem; font-weight: 800; color: #f0f6fc; margin-top: 0.3rem; }
    
    .filters {
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 10px;
      padding: 1rem 1.5rem;
      margin-bottom: 1.5rem;
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      align-items: center;
    }
    .filters input, .filters select {
      background: #0d1117;
      border: 1px solid #30363d;
      color: #c9d1d9;
      padding: 0.5rem 0.8rem;
      border-radius: 6px;
      font-size: 0.9rem;
    }
    .filters input { flex: 1; min-width: 200px; }
    .filter-btn {
      padding: 0.5rem 1rem;
      background: #f59e0b;
      color: #0d1117;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      font-size: 0.9rem;
    }
    
    .table-card {
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 12px;
      overflow: hidden;
    }
    table { width: 100%; border-collapse: collapse; }
    th {
      font-size: 0.75rem; color: #8b949e;
      text-transform: uppercase; letter-spacing: 0.08em;
      padding: 0.75rem 1rem; text-align: left;
      background: #1c2128;
      border-bottom: 1px solid #30363d;
    }
    td {
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #21262d;
      font-size: 0.9rem;
    }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #1c2128; }
    
    .badge {
      display: inline-flex; align-items: center;
      padding: 0.2rem 0.6rem;
      border-radius: 100px;
      font-size: 0.72rem; font-weight: 600;
    }
    .badge-green { background: rgba(63,185,80,0.15); color: #3fb950; }
    .badge-yellow { background: rgba(245,158,11,0.15); color: #f59e0b; }
    .badge-red { background: rgba(248,81,73,0.15); color: #f85149; }
    .badge-blue { background: rgba(58,130,246,0.15); color: #3a82f6; }
    
    .action-btn {
      padding: 0.3rem 0.7rem;
      border-radius: 5px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      border: none;
      text-decoration: none;
      display: inline-block;
      margin: 1px;
    }
    .btn-wa { background: #25d366; color: white; }
    .btn-preview { background: #f59e0b; color: #0d1117; }
    .btn-edit { background: #21262d; color: #c9d1d9; border: 1px solid #30363d; }
    
    .pagination {
      display: flex; gap: 0.5rem;
      justify-content: center;
      padding: 1.5rem;
      flex-wrap: wrap;
    }
    .page-btn {
      padding: 0.5rem 0.9rem;
      background: #21262d;
      border: 1px solid #30363d;
      color: #c9d1d9;
      border-radius: 6px;
      cursor: pointer;
      text-decoration: none;
      font-size: 0.85rem;
    }
    .page-btn.active { background: #f59e0b; color: #0d1117; border-color: #f59e0b; font-weight: 700; }
    
    .toast {
      position: fixed; bottom: 2rem; right: 2rem;
      background: #3fb950; color: white;
      padding: 1rem 1.5rem; border-radius: 10px;
      font-weight: 600; display: none;
      box-shadow: 0 4px 24px rgba(63,185,80,0.3);
      animation: slideUp 0.3s ease;
    }
    @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } }
    
    .wa-modal {
      display: none;
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.8);
      z-index: 999;
      align-items: center;
      justify-content: center;
    }
    .wa-modal.open { display: flex; }
    .wa-card {
      background: #161b22;
      border: 1px solid #30363d;
      border-radius: 16px;
      padding: 2rem;
      max-width: 600px;
      width: 90%;
    }
    .wa-title { font-size: 1.2rem; font-weight: 700; color: #f0f6fc; margin-bottom: 1rem; }
    .wa-message {
      background: #0d1117;
      border: 1px solid #30363d;
      border-radius: 8px;
      padding: 1rem;
      font-size: 0.9rem;
      line-height: 1.6;
      min-height: 120px;
      color: #c9d1d9;
      margin-bottom: 1rem;
      white-space: pre-wrap;
    }
    .wa-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }
    .wa-send-btn {
      padding: 0.7rem 1.5rem;
      background: #25d366;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 700;
      font-size: 1rem;
      cursor: pointer;
      flex: 1;
    }
    .wa-copy-btn {
      padding: 0.7rem 1.5rem;
      background: #21262d;
      color: #c9d1d9;
      border: 1px solid #30363d;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    .wa-close-btn {
      padding: 0.7rem 1rem;
      background: transparent;
      color: #8b949e;
      border: 1px solid #30363d;
      border-radius: 8px;
      cursor: pointer;
    }
    
    @media (max-width: 900px) {
      .stats-grid { grid-template-columns: repeat(3, 1fr); }
      .container { padding: 1rem; }
    }
  </style>
</head>
<body>
  <nav class="nav">
    <a href="/admin" class="nav-brand">✂️ SalonGrowth</a>
    <div class="nav-links">
      <a href="/admin">Dashboard</a>
      <a href="/admin/analytics">Analytics</a>
      <a href="/admin/outreach" class="active">Outreach</a>
      <a href="/admin/billing">Billing</a>
      <a href="/admin/directory">Directory</a>
      <a href="/admin/logout">Logout</a>
    </div>
  </nav>

  <div class="container">
    <div class="page-header">
      <h1 class="page-title">📣 Outreach Manager</h1>
      <div style="color:#8b949e;font-size:0.9rem">Manage leads and WhatsApp campaigns</div>
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Total Leads</div>
        <div class="stat-value">${(s?.total || 0).toLocaleString()}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">New Leads</div>
        <div class="stat-value" style="color:#3a82f6">${(s?.new_leads || 0).toLocaleString()}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Contacted</div>
        <div class="stat-value" style="color:#f59e0b">${(s?.contacted || 0).toLocaleString()}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Replied</div>
        <div class="stat-value" style="color:#25d366">${(s?.replied || 0).toLocaleString()}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Converted</div>
        <div class="stat-value" style="color:#3fb950">${(s?.converted || 0).toLocaleString()}</div>
      </div>
    </div>

    <!-- Filters -->
    <form class="filters" method="GET" action="/admin/outreach">
      <input type="text" name="q" placeholder="Search by name, phone, city..." value="${search}">
      <select name="status">
        <option value="">All Statuses</option>
        ${['New','Contacted','Replied','Converted','Not Interested','Follow Up'].map(st => 
          `<option value="${st}" ${status === st ? 'selected' : ''}>${st}</option>`
        ).join('')}
      </select>
      <select name="priority">
        <option value="">All Priorities</option>
        ${['High','Medium','Low'].map(pr => 
          `<option value="${pr}" ${priority === pr ? 'selected' : ''}>${pr}</option>`
        ).join('')}
      </select>
      <button type="submit" class="filter-btn">Filter</button>
      <a href="/admin/outreach" class="action-btn btn-edit">Clear</a>
    </form>

    <!-- Table -->
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>Salon</th>
            <th>City</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Sent</th>
            <th>Reply</th>
            <th>Last Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${(leads.results as any[]).map(lead => `
            <tr>
              <td><strong style="color:#f0f6fc">${lead.business_name || '—'}</strong></td>
              <td>${lead.city || '—'}</td>
              <td style="font-family:monospace;font-size:0.8rem">${lead.phone_primary || '—'}</td>
              <td><span class="badge ${statusColors[lead.status] || 'badge-blue'}">${lead.status || 'New'}</span></td>
              <td><span class="badge ${priorityColors[lead.priority] || 'badge-yellow'}">${lead.priority || 'Medium'}</span></td>
              <td>${lead.outreach_sent ? '<span class="badge badge-green">✓</span>' : '<span class="badge badge-red">✗</span>'}</td>
              <td>${lead.reply_received ? '<span class="badge badge-green">✓</span>' : '—'}</td>
              <td style="font-size:0.8rem;color:#8b949e">${lead.last_contacted_at ? new Date(lead.last_contacted_at).toLocaleDateString() : 'Never'}</td>
              <td>
                <button class="action-btn btn-wa" onclick="openWA('${lead.slug}','${(lead.business_name||'').replace(/'/g,'\\x27')}')">💬 WA</button>
                <a href="/preview/${lead.slug}" target="_blank" class="action-btn btn-preview">👁️</a>
                <a href="/admin/edit/${lead.slug}" class="action-btn btn-edit">✏️</a>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      ${totalPages > 1 ? `
        <div class="pagination">
          ${page > 1 ? `<a href="/admin/outreach?page=${page-1}&status=${status}&priority=${priority}&q=${search}" class="page-btn">← Prev</a>` : ''}
          ${Array.from({length: Math.min(totalPages, 10)}, (_, i) => {
            const p = i + 1;
            return `<a href="/admin/outreach?page=${p}&status=${status}&priority=${priority}&q=${search}" class="page-btn ${p === page ? 'active' : ''}">${p}</a>`;
          }).join('')}
          ${page < totalPages ? `<a href="/admin/outreach?page=${page+1}&status=${status}&priority=${priority}&q=${search}" class="page-btn">Next →</a>` : ''}
        </div>
      ` : ''}
    </div>
  </div>

  <!-- WhatsApp Modal -->
  <div class="wa-modal" id="waModal">
    <div class="wa-card">
      <div class="wa-title">💬 Send WhatsApp to <span id="modalSalonName"></span></div>
      <div class="wa-message" id="waMessage">Loading...</div>
      <div class="wa-actions">
        <button class="wa-send-btn" id="waSendBtn">📤 Open WhatsApp</button>
        <button class="wa-copy-btn" onclick="copyMessage()">📋 Copy</button>
        <button class="wa-close-btn" onclick="closeWA()">Close</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toast">✅ Updated successfully!</div>

  <script>
    ${updated ? "document.getElementById('toast').style.display='block'; setTimeout(() => document.getElementById('toast').style.display='none', 3000);" : ''}
    
    let currentWaUrl = '';
    let currentMessage = '';
    
    async function openWA(slug, name) {
      document.getElementById('waModal').classList.add('open');
      document.getElementById('modalSalonName').textContent = name;
      document.getElementById('waMessage').textContent = 'Loading...';
      
      try {
        const res = await fetch('/admin/outreach/message/' + slug);
        const data = await res.json();
        currentWaUrl = data.waUrl;
        currentMessage = data.message;
        document.getElementById('waMessage').textContent = data.message;
        document.getElementById('waSendBtn').onclick = () => window.open(currentWaUrl, '_blank');
      } catch(e) {
        document.getElementById('waMessage').textContent = 'Failed to load message.';
      }
    }
    
    function closeWA() {
      document.getElementById('waModal').classList.remove('open');
    }
    
    function copyMessage() {
      navigator.clipboard.writeText(currentMessage).then(() => {
        const toast = document.getElementById('toast');
        toast.textContent = '📋 Message copied!';
        toast.style.display = 'block';
        setTimeout(() => { toast.style.display = 'none'; toast.textContent = '✅ Updated!'; }, 2000);
      });
    }
    
    // Close modal on backdrop click
    document.getElementById('waModal').addEventListener('click', e => {
      if (e.target === e.currentTarget) closeWA();
    });
  </script>
</body>
</html>`;

  return new Response(html, {
    headers: { 'Content-Type': 'text/html;charset=UTF-8' },
  });
}
