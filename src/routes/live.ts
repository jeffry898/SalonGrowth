/**
 * SalonGrowth D1 Worker — Live Route Handler
 *
 * Serves the production-grade live website if live_enabled is 1.
 * Otherwise, returns a friendly teaser status.
 */

import type { Env, RouteHandler } from '../types.js';
import { getSalonBySlug } from '../db.js';
import { getThemeRenderer } from '../themes/registry.js';
import { buildSalonWhatsAppLink, injectPublicScripts } from '../themes/base.js';

/**
 * Handles GET /live/:slug
 * Serves the live site or returns a 202 JSON status indicating deployment status.
 */
export const handleLive: RouteHandler = async (
  _request: Request,
  env: Env,
  _ctx: ExecutionContext,
  params: Record<string, string>
): Promise<Response> => {
  const slug = params['slug'] ?? '';

  if (!slug) {
    return new Response(JSON.stringify({ error: 'Missing slug parameter' }), { status: 400 });
  }

  try {
    const salon = await getSalonBySlug(env.DB, slug);

    if (!salon) {
      return new Response(
        JSON.stringify({ error: 'Salon not found', slug }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (salon.live_enabled === 1) {
      const renderer = getThemeRenderer(salon.theme_id ?? 'default');
      let html = renderer(salon);

      // Inject client-side translation, chat widget, and multi-page routing scripts
      const scripts = injectPublicScripts(salon, true, params['section']);
      html = html.replace('</body>', `${scripts}</body>`);

      return new Response(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html;charset=UTF-8',
          'Cache-Control': 'public, max-age=600', // Shorter caching for live sites than previews
          'X-Salon-Slug': slug,
          'X-Theme-Id': salon.theme_id ?? 'default',
          'X-Live-Site': 'true',
        },
      });
    }

    // Teaser JSON for offline sites
    return new Response(
      JSON.stringify(
        {
          status: 'not_yet_live',
          slug,
          business_name: salon.business_name,
          message: 'This salon website is currently in preparation and will be live soon.',
          preview_url: `/preview/${slug}`,
          whatsapp_booking: buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`),
        },
        null,
        2
      ),
      {
        status: 202,
        headers: {
          'Content-Type': 'application/json;charset=UTF-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err) {
    console.error('[handleLive] Error:', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error', message: err instanceof Error ? err.message : 'Unknown error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
