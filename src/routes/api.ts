/**
 * SalonGrowth D1 Worker — API Route Handler
 *
 * Provides a JSON REST API for reading salon data.
 * GET /api/salon/:slug  → full SalonData as JSON
 * All other methods    → 405 Method Not Allowed
 */

import type { Env, RouteHandler, SalonData } from '../types.js';
import { getSalonBySlug } from '../db.js';

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
};

/**
 * Handles GET /api/salon/:slug
 * Returns full SalonData as JSON with CORS headers.
 */
export const handleApi: RouteHandler = async (
  request: Request,
  env: Env,
  _ctx: ExecutionContext,
  params: Record<string, string>
): Promise<Response> => {
  // Only allow GET (OPTIONS is handled globally in index.ts)
  if (request.method !== 'GET') {
    return jsonResponse(
      { error: 'Method not allowed', allowed: ['GET'] },
      405,
      { Allow: 'GET, OPTIONS' }
    );
  }

  const slug = params['slug'];

  if (!slug) {
    return jsonResponse({ error: 'Missing slug parameter' }, 400);
  }

  try {
    const salon = await getSalonBySlug(env.DB, slug);

    if (!salon) {
      return jsonResponse({ error: 'Salon not found', slug }, 404);
    }

    // Return the full SalonData object (minus internal sales notes in production)
    const payload = sanitizeSalonForApi(salon, env.ENV);
    return jsonResponse({ data: payload, slug }, 200);
  } catch (err) {
    console.error('[handleApi] Error:', err);
    const message = err instanceof Error ? err.message : 'Internal server error';
    return jsonResponse({ error: message }, 500);
  }
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Strips internal/sensitive fields from the API response in production.
 * In non-production environments, returns the full object for debugging.
 */
function sanitizeSalonForApi(
  salon: SalonData,
  env: string
): Partial<SalonData> | SalonData {
  if (env !== 'production') {
    return salon;
  }

  // Omit internal sales/CRM fields from the public API
  const {
    pain_point_summary: _p,
    sales_angle: _s,
    objection_handling_hint: _o,
    closer_notes: _c,
    proposal_summary: _ps,
    source_confidence: _sc,
    data_quality_score: _dq,
    ...publicData
  } = salon;

  return publicData;
}

function jsonResponse(
  body: unknown,
  status: number,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}
