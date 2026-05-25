/**
 * SalonGrowth D1 Worker — Preview Route Handler
 *
 * Renders a themed HTML preview page for a salon identified by slug.
 * Cache-Control: public, max-age=3600 (1 hour CDN caching).
 */

import type { Env, RouteHandler } from '../types.js';
import { getSalonBySlug } from '../db.js';
import { getThemeRenderer } from '../themes/registry.js';
import { injectPublicScripts } from '../themes/base.js';

/**
 * Handles GET /preview/:slug
 * Loads salon data from D1, selects the assigned theme renderer,
 * and returns the rendered HTML page.
 */
export const handlePreview: RouteHandler = async (
  _request: Request,
  env: Env,
  _ctx: ExecutionContext,
  params: Record<string, string>
): Promise<Response> => {
  const slug = params['slug'];

  if (!slug) {
    return new Response(notFoundHtml('Missing slug parameter'), {
      status: 400,
      headers: { 'Content-Type': 'text/html;charset=UTF-8' },
    });
  }

  try {
    const salon = await getSalonBySlug(env.DB, slug);

    if (!salon) {
      return new Response(notFoundHtml(slug), {
        status: 404,
        headers: { 'Content-Type': 'text/html;charset=UTF-8' },
      });
    }

    const renderer = getThemeRenderer(salon.theme_id ?? 'default');
    let html = renderer(salon);

    // Inject client-side translation, chat widget, and multi-page routing scripts
    const scripts = injectPublicScripts(salon, false, params['section']);
    html = html.replace('</body>', `${scripts}</body>`);

    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Cache-Control': 'public, max-age=3600',
        'X-Salon-Slug': slug,
        'X-Theme-Id': salon.theme_id ?? 'default',
      },
    });
  } catch (err) {
    console.error('[handlePreview] Error:', err);
    return new Response(errorHtml(slug, err), {
      status: 500,
      headers: { 'Content-Type': 'text/html;charset=UTF-8' },
    });
  }
};

// ---------------------------------------------------------------------------
// Inline HTML helpers
// ---------------------------------------------------------------------------

function notFoundHtml(slug: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Salon Not Found — SalonGrowth</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:system-ui,sans-serif;background:#0F172A;color:#CBD5E1;
         display:flex;align-items:center;justify-content:center;min-height:100vh}
    .card{background:#1E293B;border:1px solid #334155;border-radius:12px;
          padding:48px;text-align:center;max-width:480px}
    h1{color:#F87171;font-size:1.5rem;margin-bottom:12px}
    p{color:#94A3B8;font-size:0.95rem;line-height:1.6}
    code{background:#0F172A;padding:2px 8px;border-radius:4px;font-size:0.85rem;color:#38BDF8}
  </style>
</head>
<body>
  <div class="card">
    <h1>404 — Salon Not Found</h1>
    <p>No salon exists for slug <code>${escapeHtml(slug)}</code>.</p>
    <p style="margin-top:16px">Check the slug and try again, or contact support.</p>
  </div>
</body>
</html>`;
}

function errorHtml(slug: string, err: unknown): string {
  const message = err instanceof Error ? err.message : 'Unknown error';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Error — SalonGrowth</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:system-ui,sans-serif;background:#0F172A;color:#CBD5E1;
         display:flex;align-items:center;justify-content:center;min-height:100vh}
    .card{background:#1E293B;border:1px solid #7F1D1D;border-radius:12px;
          padding:48px;text-align:center;max-width:520px}
    h1{color:#F87171;font-size:1.5rem;margin-bottom:12px}
    p{color:#94A3B8;font-size:0.9rem;line-height:1.6}
    code{background:#0F172A;padding:2px 8px;border-radius:4px;font-size:0.8rem;color:#FCA5A5;display:block;margin-top:12px;word-break:break-all}
  </style>
</head>
<body>
  <div class="card">
    <h1>500 — Server Error</h1>
    <p>An error occurred while loading salon <strong>${escapeHtml(slug)}</strong>.</p>
    <code>${escapeHtml(message)}</code>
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
