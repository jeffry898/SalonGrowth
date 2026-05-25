/**
 * Billing Route Handler
 * Admin module for managing salon subscriptions and payment status
 */

import type { Env } from '../types.js';

export async function handleBilling(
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
    return handleBillingUpdate(request, env, params.slug);
  }

  if (params.action === 'bulk' && request.method === 'POST') {
    return handleBulkUpdate(request, env);
  }

  return renderBillingDashboard(request, env);
}

async function handleBillingUpdate(request: Request, env: Env, slug: string): Promise<Response> {
  const formData = await request.formData();
  const subscription_status = formData.get('subscription_status')?.toString() || 'free';
  const subscription_plan = formData.get('subscription_plan')?.toString() || 'Free';
  const payment_status = formData.get('payment_status')?.toString() || 'unpaid';
  const monthly_fee_lkr = parseInt(formData.get('monthly_fee_lkr')?.toString() || '0');
  const setup_fee_lkr = parseInt(formData.get('setup_fee_lkr')?.toString() || '0');
  const subscription_start = formData.get('subscription_start')?.toString() || '';
  const subscription_end = formData.get('subscription_end')?.toString() || '';
  const live_enabled = formData.get('live_enabled') === 'on' ? 1 : 0;

  await env.DB.prepare(`
    UPDATE salons SET
      subscription_status = ?,
      subscription_plan = ?,
      payment_status = ?,
      monthly_fee_lkr = ?,
      setup_fee_lkr = ?,
      subscription_start = NULLIF(?, ''),
      subscription_end = NULLIF(?, ''),
      live_enabled = ?,
      updated_at = datetime('now')
    WHERE slug = ?
  `).bind(
    subscription_status, subscription_plan, payment_status,
    monthly_fee_lkr, setup_fee_lkr,
    subscription_start, subscription_end,
    live_enabled, slug
  ).run();

  return new Response(null, {
    status: 302,
    headers: { Location: '/admin/billing?updated=1' },
  });
}

async function handleBulkUpdate(request: Request, env: Env): Promise<Response> {
  const formData = await request.formData();
  const action = formData.get('bulk_action')?.toString() || '';
  const slugs = formData.getAll('selected').map(s => s.toString());

  if (!slugs.length) {
    return new Response(null, { status: 302, headers: { Location: '/admin/billing?error=no_selection' } });
  }

  const placeholders = slugs.map(() => '?').join(',');

  if (action === 'mark_paid') {
    await env.DB.prepare(
      `UPDATE salons SET payment_status = 'paid' WHERE slug IN (${placeholders})`
    ).bind(...slugs).run();
  } else if (action === 'mark_unpaid') {
    await env.DB.prepare(
      `UPDATE salons SET payment_status = 'unpaid' WHERE slug IN (${placeholders})`
    ).bind(...slugs).run();
  } else if (action === 'enable_live') {
    await env.DB.prepare(
      `UPDATE salons SET live_enabled = 1 WHERE slug IN (${placeholders})`
    ).bind(...slugs).run();
  } else if (action === 'disable_live') {
    await env.DB.prepare(
      `UPDATE salons SET live_enabled = 0 WHERE slug IN (${placeholders})`
    ).bind(...slugs).run();
  }

  return new Response(null, {
    status: 302,
    headers: { Location: `/admin/billing?updated=1&bulk=${slugs.length}` },
  });
}

async function renderBillingDashboard(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1');
  const plan = url.searchParams.get('plan') || '';
  const payment = url.searchParams.get('payment') || '';
  const search = url.searchParams.get('q') || '';
  const updated = url.searchParams.get('updated') === '1';
  const bulkCount = url.searchParams.get('bulk') || '';
  const perPage = 30;
  const offset = (page - 1) * perPage;

  const conditions: string[] = [];
  const binds: (string | number)[] = [];

  if (plan) { conditions.push('subscription_status = ?'); binds.push(plan); }
  if (payment) { conditions.push('payment_status = ?'); binds.push(payment); }
  if (search) {
    conditions.push('(business_name LIKE ? OR city LIKE ? OR slug LIKE ?)');
    binds.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  const where = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';

  const [totalRow, salons, revenue] = await Promise.all([
    env.DB.prepare(`SELECT COUNT(*) as c FROM salons ${where}`).bind(...binds).first() as Promise<{ c: number } | null>,

    env.DB.prepare(`
      SELECT slug, business_name, city, phone_primary,
             subscription_status, subscription_plan, payment_status,
             monthly_fee_lkr, setup_fee_lkr, live_enabled,
             subscription_start, subscription_end
      FROM salons ${where}
      ORDER BY CASE payment_status WHEN 'paid' THEN 1 WHEN 'overdue' THEN 2 ELSE 3 END,
               monthly_fee_lkr DESC
      LIMIT ? OFFSET ?
    `).bind(...binds, perPage, offset).all(),

    env.DB.prepare(`
      SELECT 
        SUM(CASE WHEN payment_status = 'paid' THEN monthly_fee_lkr ELSE 0 END) as mrr,
        SUM(CASE WHEN payment_status = 'paid' THEN setup_fee_lkr ELSE 0 END) as setup_revenue,
        COUNT(CASE WHEN payment_status = 'paid' THEN 1 END) as paid_count,
        COUNT(CASE WHEN payment_status = 'unpaid' THEN 1 END) as unpaid_count,
        COUNT(CASE WHEN payment_status = 'overdue' THEN 1 END) as overdue_count,
        COUNT(CASE WHEN subscription_status = 'pro' THEN 1 END) as pro_count,
        COUNT(CASE WHEN subscription_status = 'starter' THEN 1 END) as starter_count,
        COUNT(CASE WHEN live_enabled = 1 THEN 1 END) as live_count
      FROM salons
    `).first(),
  ]);

  const r = revenue as any;
  const totalPages = Math.ceil(((totalRow as any)?.c || 0) / perPage);

  const planBadge = (plan: string) => {
    const map: Record<string, string> = {
      'pro': 'badge-gold', 'enterprise': 'badge-purple',
      'starter': 'badge-green', 'trial': 'badge-blue',
      'free': 'badge-gray', 'cancelled': 'badge-red',
    };
    return map[plan?.toLowerCase()] || 'badge-gray';
  };

  const payBadge = (status: string) => {
    const map: Record<string, string> = { 'paid': 'badge-green', 'overdue': 'badge-red', 'waived': 'badge-blue', 'unpaid': 'badge-yellow' };
    return map[status?.toLowerCase()] || 'badge-yellow';
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Billing — SalonGrowth Admin</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', system-ui, sans-serif; background: #0d1117; color: #c9d1d9; min-height: 100vh; }
    .nav {
      background: #161b22; border-bottom: 1px solid #30363d;
      padding: 1rem 2rem; display: flex; align-items: center;
      justify-content: space-between; position: sticky; top: 0; z-index: 100;
    }
    .nav-brand {
      font-size: 1.2rem; font-weight: 700;
      background: linear-gradient(135deg, #f59e0b, #ef4444);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      text-decoration: none;
    }
    .nav-links { display: flex; gap: 1.5rem; align-items: center; }
    .nav-links a {
      color: #8b949e; text-decoration: none; font-size: 0.9rem;
      padding: 0.4rem 0.8rem; border-radius: 6px; transition: all 0.2s;
    }
    .nav-links a:hover, .nav-links a.active { color: #f0f6fc; background: #21262d; }
    .nav-links a.active { color: #f59e0b; }
    
    .container { max-width: 1400px; margin: 0 auto; padding: 2rem; }
    .page-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
    .page-title { font-size: 1.8rem; font-weight: 700; color: #f0f6fc; }
    
    .revenue-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 1rem; margin-bottom: 1.5rem;
    }
    .rev-card {
      background: linear-gradient(135deg, #161b22, #1c2128);
      border: 1px solid #30363d; border-radius: 12px; padding: 1.5rem;
    }
    .rev-card.highlight { border-color: #f59e0b; }
    .rev-label { font-size: 0.75rem; color: #8b949e; text-transform: uppercase; letter-spacing: 0.08em; }
    .rev-value { font-size: 1.8rem; font-weight: 800; color: #f0f6fc; margin-top: 0.3rem; }
    .rev-value.gold { color: #f59e0b; }
    .rev-sub { font-size: 0.8rem; color: #8b949e; margin-top: 0.25rem; }
    
    .filters {
      background: #161b22; border: 1px solid #30363d; border-radius: 10px;
      padding: 1rem 1.5rem; margin-bottom: 1.5rem;
      display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;
    }
    .filters input, .filters select {
      background: #0d1117; border: 1px solid #30363d; color: #c9d1d9;
      padding: 0.5rem 0.8rem; border-radius: 6px; font-size: 0.9rem;
    }
    .filters input { flex: 1; min-width: 200px; }
    .filter-btn {
      padding: 0.5rem 1rem; background: #f59e0b; color: #0d1117;
      border: none; border-radius: 6px; font-weight: 600; cursor: pointer;
    }
    
    .bulk-bar {
      background: #1c2128; border: 1px solid #30363d; border-radius: 8px;
      padding: 0.75rem 1.5rem; margin-bottom: 1rem;
      display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;
    }
    .bulk-label { font-size: 0.85rem; color: #8b949e; }
    .bulk-btn {
      padding: 0.4rem 0.9rem; border-radius: 5px; font-size: 0.85rem;
      font-weight: 600; cursor: pointer; border: none;
    }
    .bulk-paid { background: #3fb950; color: white; }
    .bulk-unpaid { background: #f85149; color: white; }
    .bulk-live { background: #3a82f6; color: white; }
    .bulk-unlive { background: #6e40c9; color: white; }
    
    .table-card { background: #161b22; border: 1px solid #30363d; border-radius: 12px; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; }
    th {
      font-size: 0.72rem; color: #8b949e; text-transform: uppercase;
      letter-spacing: 0.08em; padding: 0.75rem 0.8rem; text-align: left;
      background: #1c2128; border-bottom: 1px solid #30363d;
    }
    td { padding: 0.65rem 0.8rem; border-bottom: 1px solid #21262d; font-size: 0.875rem; }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #1c2128; }
    input[type="checkbox"] { accent-color: #f59e0b; width: 15px; height: 15px; cursor: pointer; }
    
    .badge {
      display: inline-flex; align-items: center; padding: 0.18rem 0.55rem;
      border-radius: 100px; font-size: 0.72rem; font-weight: 600;
    }
    .badge-green { background: rgba(63,185,80,0.15); color: #3fb950; }
    .badge-yellow { background: rgba(245,158,11,0.15); color: #f59e0b; }
    .badge-red { background: rgba(248,81,73,0.15); color: #f85149; }
    .badge-blue { background: rgba(58,130,246,0.15); color: #3a82f6; }
    .badge-gold { background: rgba(212,175,55,0.2); color: #d4af37; }
    .badge-purple { background: rgba(110,64,201,0.2); color: #a78bfa; }
    .badge-gray { background: rgba(139,148,158,0.15); color: #8b949e; }
    
    .action-btn {
      padding: 0.25rem 0.6rem; border-radius: 4px; font-size: 0.78rem;
      font-weight: 600; cursor: pointer; border: none;
      text-decoration: none; display: inline-block;
    }
    .btn-edit { background: #21262d; color: #c9d1d9; border: 1px solid #30363d; }
    .btn-preview { background: #f59e0b; color: #0d1117; }
    
    .edit-modal {
      display: none; position: fixed; inset: 0;
      background: rgba(0,0,0,0.8); z-index: 999;
      align-items: center; justify-content: center;
      overflow-y: auto;
    }
    .edit-modal.open { display: flex; }
    .modal-card {
      background: #161b22; border: 1px solid #30363d;
      border-radius: 16px; padding: 2rem; max-width: 500px;
      width: 90%; margin: 2rem auto;
    }
    .modal-title { font-size: 1.1rem; font-weight: 700; color: #f0f6fc; margin-bottom: 1.5rem; }
    .form-row { margin-bottom: 1rem; }
    .form-label { font-size: 0.8rem; color: #8b949e; display: block; margin-bottom: 0.35rem; }
    .form-input {
      width: 100%; background: #0d1117; border: 1px solid #30363d;
      color: #c9d1d9; padding: 0.6rem 0.8rem; border-radius: 6px;
      font-size: 0.9rem;
    }
    .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .save-btn {
      width: 100%; padding: 0.8rem; background: #f59e0b; color: #0d1117;
      border: none; border-radius: 8px; font-weight: 700; font-size: 1rem;
      cursor: pointer; margin-top: 1rem;
    }
    .cancel-btn {
      width: 100%; padding: 0.6rem; background: transparent;
      color: #8b949e; border: 1px solid #30363d; border-radius: 8px;
      cursor: pointer; margin-top: 0.5rem;
    }
    
    .pagination {
      display: flex; gap: 0.5rem; justify-content: center; padding: 1.5rem; flex-wrap: wrap;
    }
    .page-btn {
      padding: 0.5rem 0.9rem; background: #21262d;
      border: 1px solid #30363d; color: #c9d1d9;
      border-radius: 6px; cursor: pointer; text-decoration: none; font-size: 0.85rem;
    }
    .page-btn.active { background: #f59e0b; color: #0d1117; border-color: #f59e0b; font-weight: 700; }
    
    .toast {
      position: fixed; bottom: 2rem; right: 2rem;
      background: #3fb950; color: white;
      padding: 1rem 1.5rem; border-radius: 10px;
      font-weight: 600; display: none;
    }
  </style>
</head>
<body>
  <nav class="nav">
    <a href="/admin" class="nav-brand">✂️ SalonGrowth</a>
    <div class="nav-links">
      <a href="/admin">Dashboard</a>
      <a href="/admin/analytics">Analytics</a>
      <a href="/admin/outreach">Outreach</a>
      <a href="/admin/billing" class="active">Billing</a>
      <a href="/admin/directory">Directory</a>
      <a href="/admin/logout">Logout</a>
    </div>
  </nav>

  <div class="container">
    <div class="page-header">
      <h1 class="page-title">💰 Billing & Subscriptions</h1>
    </div>

    <!-- Revenue Summary -->
    <div class="revenue-grid">
      <div class="rev-card highlight">
        <div class="rev-label">Monthly Recurring Revenue</div>
        <div class="rev-value gold">Rs. ${((r?.mrr || 0) / 1000).toFixed(1)}K</div>
        <div class="rev-sub">${r?.paid_count || 0} paying clients</div>
      </div>
      <div class="rev-card">
        <div class="rev-label">Setup Revenue</div>
        <div class="rev-value">Rs. ${((r?.setup_revenue || 0) / 1000).toFixed(1)}K</div>
        <div class="rev-sub">One-time fees collected</div>
      </div>
      <div class="rev-card">
        <div class="rev-label">Pro Clients</div>
        <div class="rev-value" style="color:#d4af37">${r?.pro_count || 0}</div>
        <div class="rev-sub">Premium subscribers</div>
      </div>
      <div class="rev-card">
        <div class="rev-label">Starter Clients</div>
        <div class="rev-value" style="color:#3fb950">${r?.starter_count || 0}</div>
        <div class="rev-sub">Starter plan</div>
      </div>
      <div class="rev-card">
        <div class="rev-label">Overdue</div>
        <div class="rev-value" style="color:#f85149">${r?.overdue_count || 0}</div>
        <div class="rev-sub">Needs follow-up</div>
      </div>
      <div class="rev-card">
        <div class="rev-label">Live Sites</div>
        <div class="rev-value" style="color:#3a82f6">${r?.live_count || 0}</div>
        <div class="rev-sub">Publicly accessible</div>
      </div>
    </div>

    <!-- Filters -->
    <form class="filters" method="GET" action="/admin/billing">
      <input type="text" name="q" placeholder="Search salon, city, slug..." value="${search}">
      <select name="plan">
        <option value="">All Plans</option>
        ${['free','trial','starter','pro','enterprise','cancelled'].map(p => 
          `<option value="${p}" ${plan === p ? 'selected' : ''}>${p.charAt(0).toUpperCase() + p.slice(1)}</option>`
        ).join('')}
      </select>
      <select name="payment">
        <option value="">All Payment Status</option>
        ${['paid','unpaid','overdue','waived'].map(p => 
          `<option value="${p}" ${payment === p ? 'selected' : ''}>${p.charAt(0).toUpperCase() + p.slice(1)}</option>`
        ).join('')}
      </select>
      <button type="submit" class="filter-btn">Filter</button>
      <a href="/admin/billing" style="color:#8b949e;font-size:0.9rem;padding:0.5rem">Clear</a>
    </form>

    <!-- Bulk Actions -->
    <form id="bulkForm" method="POST" action="/admin/billing/bulk">
      <div class="bulk-bar">
        <span class="bulk-label">Bulk actions:</span>
        <button type="submit" name="bulk_action" value="mark_paid" class="bulk-btn bulk-paid">✓ Mark Paid</button>
        <button type="submit" name="bulk_action" value="mark_unpaid" class="bulk-btn bulk-unpaid">✗ Mark Unpaid</button>
        <button type="submit" name="bulk_action" value="enable_live" class="bulk-btn bulk-live">🟢 Enable Live</button>
        <button type="submit" name="bulk_action" value="disable_live" class="bulk-btn bulk-unlive">🔴 Disable Live</button>
        <span id="selectedCount" style="font-size:0.8rem;color:#8b949e;margin-left:auto">0 selected</span>
      </div>

      <!-- Table -->
      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th><input type="checkbox" id="selectAll" onchange="toggleAll(this)"></th>
              <th>Salon</th>
              <th>City</th>
              <th>Plan</th>
              <th>Payment</th>
              <th>Monthly</th>
              <th>Setup</th>
              <th>Live</th>
              <th>Expiry</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${(salons.results as any[]).map(s => `
              <tr>
                <td><input type="checkbox" name="selected" value="${s.slug}" onchange="updateCount()"></td>
                <td><strong style="color:#f0f6fc">${s.business_name || '—'}</strong></td>
                <td>${s.city || '—'}</td>
                <td><span class="badge ${planBadge(s.subscription_status)}">${s.subscription_plan || 'Free'}</span></td>
                <td><span class="badge ${payBadge(s.payment_status)}">${s.payment_status || 'unpaid'}</span></td>
                <td style="color:#f59e0b;font-weight:600">Rs. ${(s.monthly_fee_lkr || 0).toLocaleString()}</td>
                <td style="color:#8b949e">Rs. ${(s.setup_fee_lkr || 0).toLocaleString()}</td>
                <td>${s.live_enabled ? '<span class="badge badge-green">🟢 Live</span>' : '<span class="badge badge-gray">⚪ Off</span>'}</td>
                <td style="font-size:0.8rem;color:#8b949e">${s.subscription_end ? new Date(s.subscription_end).toLocaleDateString() : '—'}</td>
                <td>
                  <button type="button" class="action-btn btn-edit" onclick="openEdit('${s.slug}','${(s.business_name||'').replace(/'/g,'&#39;')}','${s.subscription_status||'free'}','${s.subscription_plan||'Free'}','${s.payment_status||'unpaid'}',${s.monthly_fee_lkr||0},${s.setup_fee_lkr||0},'${s.subscription_start||''}','${s.subscription_end||''}',${s.live_enabled||0})">✏️ Edit</button>
                  <a href="/preview/${s.slug}" target="_blank" class="action-btn btn-preview">👁️</a>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        ${totalPages > 1 ? `
          <div class="pagination">
            ${page > 1 ? `<a href="/admin/billing?page=${page-1}&plan=${plan}&payment=${payment}&q=${search}" class="page-btn">← Prev</a>` : ''}
            ${Array.from({length: Math.min(totalPages, 8)}, (_, i) => {
              const p = i + 1;
              return `<a href="/admin/billing?page=${p}&plan=${plan}&payment=${payment}&q=${search}" class="page-btn ${p === page ? 'active' : ''}">${p}</a>`;
            }).join('')}
            ${page < totalPages ? `<a href="/admin/billing?page=${page+1}&plan=${plan}&payment=${payment}&q=${search}" class="page-btn">Next →</a>` : ''}
          </div>
        ` : ''}
      </div>
    </form>
  </div>

  <!-- Edit Modal -->
  <div class="edit-modal" id="editModal">
    <div class="modal-card">
      <div class="modal-title">💰 Update Billing — <span id="editSalonName"></span></div>
      <form id="editForm" method="POST">
        <div class="form-row-2">
          <div class="form-row">
            <label class="form-label">Plan Status</label>
            <select name="subscription_status" class="form-input" id="editStatus">
              ${['free','trial','starter','pro','enterprise','cancelled'].map(p => 
                `<option value="${p}">${p.charAt(0).toUpperCase() + p.slice(1)}</option>`
              ).join('')}
            </select>
          </div>
          <div class="form-row">
            <label class="form-label">Plan Name</label>
            <input type="text" name="subscription_plan" class="form-input" id="editPlan" placeholder="e.g. Pro Monthly">
          </div>
        </div>
        <div class="form-row">
          <label class="form-label">Payment Status</label>
          <select name="payment_status" class="form-input" id="editPayment">
            ${['unpaid','paid','overdue','waived'].map(p =>
              `<option value="${p}">${p.charAt(0).toUpperCase() + p.slice(1)}</option>`
            ).join('')}
          </select>
        </div>
        <div class="form-row-2">
          <div class="form-row">
            <label class="form-label">Monthly Fee (LKR)</label>
            <input type="number" name="monthly_fee_lkr" class="form-input" id="editMonthly" min="0">
          </div>
          <div class="form-row">
            <label class="form-label">Setup Fee (LKR)</label>
            <input type="number" name="setup_fee_lkr" class="form-input" id="editSetup" min="0">
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-row">
            <label class="form-label">Subscription Start</label>
            <input type="date" name="subscription_start" class="form-input" id="editStart">
          </div>
          <div class="form-row">
            <label class="form-label">Subscription End</label>
            <input type="date" name="subscription_end" class="form-input" id="editEnd">
          </div>
        </div>
        <div class="form-row">
          <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer">
            <input type="checkbox" name="live_enabled" id="editLive"> 
            <span class="form-label" style="margin:0">Enable Live Site</span>
          </label>
        </div>
        <button type="submit" class="save-btn">💾 Save Changes</button>
        <button type="button" class="cancel-btn" onclick="closeEdit()">Cancel</button>
      </form>
    </div>
  </div>

  <div class="toast" id="toast">✅ Updated successfully!</div>

  <script>
    ${updated ? `
      const toast = document.getElementById('toast');
      toast.textContent = '✅ ${bulkCount ? `${bulkCount} salons updated!` : 'Billing updated!'}';
      toast.style.display = 'block';
      setTimeout(() => toast.style.display = 'none', 3000);
    ` : ''}

    function toggleAll(cb) {
      document.querySelectorAll('input[name="selected"]').forEach(c => c.checked = cb.checked);
      updateCount();
    }
    
    function updateCount() {
      const count = document.querySelectorAll('input[name="selected"]:checked').length;
      document.getElementById('selectedCount').textContent = count + ' selected';
    }

    function openEdit(slug, name, status, plan, payment, monthly, setup, start, end, live) {
      document.getElementById('editModal').classList.add('open');
      document.getElementById('editSalonName').textContent = name;
      document.getElementById('editForm').action = '/admin/billing/update/' + slug;
      document.getElementById('editStatus').value = status;
      document.getElementById('editPlan').value = plan;
      document.getElementById('editPayment').value = payment;
      document.getElementById('editMonthly').value = monthly;
      document.getElementById('editSetup').value = setup;
      document.getElementById('editStart').value = start;
      document.getElementById('editEnd').value = end;
      document.getElementById('editLive').checked = live == 1;
    }
    
    function closeEdit() {
      document.getElementById('editModal').classList.remove('open');
    }
    
    document.getElementById('editModal').addEventListener('click', e => {
      if (e.target === e.currentTarget) closeEdit();
    });
  </script>
</body>
</html>`;

  return new Response(html, {
    headers: { 'Content-Type': 'text/html;charset=UTF-8' },
  });
}
