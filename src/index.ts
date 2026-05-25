/**
 * SalonGrowth D1 Worker — Main Entrypoint
 *
 * Router handles all public and admin routes.
 * All routes use the getSalonBySlug / getSalonByLeadId pattern via db.ts.
 */

import type { Env } from './types.js';
import { handlePreview } from './routes/preview.js';
import { handleApi } from './routes/api.js';
import { handleLive } from './routes/live.js';
import { handleAdmin } from './routes/admin.js';
import { handleProposal } from './routes/proposal.js';
import { handleBookNow } from './routes/book-now.js';
import { handleOnboard, handleClientDashboard } from './routes/client.js';
import { handleAnalytics } from './routes/analytics.js';
import { handleOutreach } from './routes/outreach.js';
import { handleBilling } from './routes/billing.js';
import { handleDirectory } from './routes/directory.js';

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    // ── CORS Preflight ───────────────────────────────────────────────────────
    if (method === 'OPTIONS') {
      if (path.match(/^\/proposal\/([\w-]+)\/chat$/)) {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          },
        });
      }
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          'Access-Control-Max-Age': '86400',
        },
      });
    }

    let response: Response;

    try {
      // ── Utility Routes ─────────────────────────────────────────────────────
      if (path === '/health' && method === 'GET') {
        response = new Response(JSON.stringify({ status: 'ok', version: '2.0.0', database: 'D1', platform: 'Geniuzlab' }, null, 2), {
          status: 200,
          headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        });

      // ── Public Directory ────────────────────────────────────────────────────
      } else if ((path === '/' || path === '/directory') && method === 'GET') {
        response = await handleDirectory(request, env, ctx, {});

      // ── Admin Routes ────────────────────────────────────────────────────────
      } else if ((path === '/admin' || path === '/admin/') && method === 'GET') {
        response = await handleAdmin(request, env, ctx, { action: 'dashboard' });
      } else if (path === '/admin/login' && method === 'POST') {
        response = await handleAdmin(request, env, ctx, { action: 'login' });
      } else if ((path === '/admin/logout' || path === '/admin/logout/') && (method === 'GET' || method === 'POST')) {
        response = await handleAdmin(request, env, ctx, { action: 'logout' });

      // ── Analytics ──────────────────────────────────────────────────────────
      } else if (path === '/admin/analytics' && method === 'GET') {
        response = await handleAnalytics(request, env, ctx, { action: 'dashboard' });
      } else if (path === '/admin/analytics/data' && method === 'GET') {
        response = await handleAnalytics(request, env, ctx, { action: 'data' });
      } else if (path === '/api/track' && method === 'POST') {
        response = await handleAnalytics(request, env, ctx, { action: 'track' });

      // ── Outreach ───────────────────────────────────────────────────────────
      } else if (path === '/admin/outreach' && method === 'GET') {
        response = await handleOutreach(request, env, ctx, { action: 'list' });
      } else if (path === '/admin/outreach' && method === 'POST') {
        response = await handleOutreach(request, env, ctx, { action: 'list' });

      // ── Billing ────────────────────────────────────────────────────────────
      } else if (path === '/admin/billing' && method === 'GET') {
        response = await handleBilling(request, env, ctx, { action: 'list' });
      } else if (path === '/admin/billing/bulk' && method === 'POST') {
        response = await handleBilling(request, env, ctx, { action: 'bulk' });

      } else {
        // Extract slug-based parameters (with optional section sub-route)
        const previewMatch = path.match(/^\/preview\/([\w-]+)(?:\/([\w-]+))?$/);
        const proposalMatch = path.match(/^\/proposal\/([\w-]+)(?:\/chat)?$/);
        const liveMatch = path.match(/^\/live\/([\w-]+)(?:\/([\w-]+))?$/);
        const bookNowMatch = path.match(/^\/book-now\/([\w-]+)$/);
        const apiMatch = path.match(/^\/api\/salon\/([\w-]+)$/);

        // Admin edit/save/asset
        const adminEditMatch = path.match(/^\/admin\/edit\/([\w-]+)$/);
        const adminSaveMatch = path.match(/^\/admin\/save\/([\w-]+)$/);
        const adminAddAssetMatch = path.match(/^\/admin\/asset\/add\/([\w-]+)$/);
        const adminDeleteAssetMatch = path.match(/^\/admin\/asset\/delete\/([\w-]+)$/);

        // Outreach per-slug
        const outreachUpdateMatch = path.match(/^\/admin\/outreach\/update\/([\w-]+)$/);
        const outreachMsgMatch = path.match(/^\/admin\/outreach\/message\/([\w-]+)$/);

        // Billing per-slug
        const billingUpdateMatch = path.match(/^\/admin\/billing\/update\/([\w-]+)$/);

        // Client onboarding / dashboard
        const onboardMatch = path.match(/^\/onboard\/([\w-]+)$/);
        const clientMatch = path.match(/^\/client\/([\w-]+)$/);
        const clientSaveMatch = path.match(/^\/client\/([\w-]+)\/save$/);
        const clientAddAssetMatch = path.match(/^\/client\/([\w-]+)\/add_asset$/);
        const clientDeleteAssetMatch = path.match(/^\/client\/([\w-]+)\/delete_asset$/);

        if (previewMatch && method === 'GET') {
          response = await handlePreview(request, env, ctx, { slug: previewMatch[1], section: previewMatch[2] });
        } else if (proposalMatch) {
          response = await handleProposal(request, env, ctx, { slug: proposalMatch[1] });
        } else if (liveMatch && method === 'GET') {
          response = await handleLive(request, env, ctx, { slug: liveMatch[1], section: liveMatch[2] });
        } else if (bookNowMatch && method === 'GET') {
          response = await handleBookNow(request, env, ctx, { slug: bookNowMatch[1] });
        } else if (apiMatch) {
          response = await handleApi(request, env, ctx, { slug: apiMatch[1] });

        // Admin sub-routes
        } else if (adminEditMatch && method === 'GET') {
          response = await handleAdmin(request, env, ctx, { action: 'edit', slug: adminEditMatch[1] });
        } else if (adminSaveMatch && method === 'POST') {
          response = await handleAdmin(request, env, ctx, { action: 'save', slug: adminSaveMatch[1] });
        } else if (adminAddAssetMatch && method === 'POST') {
          response = await handleAdmin(request, env, ctx, { action: 'add_asset', slug: adminAddAssetMatch[1] });
        } else if (adminDeleteAssetMatch && method === 'POST') {
          response = await handleAdmin(request, env, ctx, { action: 'delete_asset', slug: adminDeleteAssetMatch[1] });

        // Outreach per-salon
        } else if (outreachUpdateMatch && method === 'POST') {
          response = await handleOutreach(request, env, ctx, { action: 'update', slug: outreachUpdateMatch[1] });
        } else if (outreachMsgMatch && method === 'GET') {
          response = await handleOutreach(request, env, ctx, { action: 'message', slug: outreachMsgMatch[1] });

        // Billing per-salon
        } else if (billingUpdateMatch && method === 'POST') {
          response = await handleBilling(request, env, ctx, { action: 'update', slug: billingUpdateMatch[1] });

        // Client onboarding
        } else if (onboardMatch && method === 'GET') {
          response = await handleOnboard(request, env, ctx, { slug: onboardMatch[1] });

        // Client dashboard
        } else if (clientMatch && method === 'GET') {
          response = await handleClientDashboard(request, env, ctx, { slug: clientMatch[1], action: 'dashboard' });
        } else if (clientSaveMatch && method === 'POST') {
          response = await handleClientDashboard(request, env, ctx, { slug: clientSaveMatch[1], action: 'save' });
        } else if (clientAddAssetMatch && method === 'POST') {
          response = await handleClientDashboard(request, env, ctx, { slug: clientAddAssetMatch[1], action: 'add_asset' });
        } else if (clientDeleteAssetMatch && method === 'POST') {
          response = await handleClientDashboard(request, env, ctx, { slug: clientDeleteAssetMatch[1], action: 'delete_asset' });

        } else {
          response = new Response(JSON.stringify({ error: 'Route not found', path }, null, 2), {
            status: 404,
            headers: { 'Content-Type': 'application/json;charset=UTF-8' },
          });
        }
      }
    } catch (err) {
      console.error('[fetch] Global worker error:', err);
      const msg = err instanceof Error ? err.message : 'Unknown server error';
      response = new Response(JSON.stringify({ error: 'Internal Server Error', message: msg }, null, 2), {
        status: 500,
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
      });
    }

    // ── Global Headers ───────────────────────────────────────────────────────
    const newHeaders = new Headers(response.headers);
    newHeaders.set('X-Powered-By', 'Geniuzlab-SalonGrowth-D1');
    if (!newHeaders.has('Access-Control-Allow-Origin')) {
      newHeaders.set('Access-Control-Allow-Origin', '*');
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders,
    });
  },
};
