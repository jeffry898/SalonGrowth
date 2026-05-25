/**
 * SalonGrowth D1 Worker — Database Query Helpers
 *
 * All functions query Cloudflare D1 using the prepare/bind pattern.
 * JOINs across salons, salon_content, and theme_assignments ensure
 * a single round-trip per lookup.
 */

import type { SalonData, AssetRow } from './types.js';

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

const BASE_JOIN_SELECT = `
  SELECT
    s.id, s.lead_id, s.slug, s.business_name, s.city, s.district,
    s.address, s.phone_primary, s.phone_secondary, s.email, s.hours,
    s.website_url, s.instagram_url, s.facebook_url, s.google_maps_url,
    s.digital_maturity, s.niche_category, s.business_type,
    s.source_confidence, s.data_quality_score, s.live_enabled,
    s.created_at, s.updated_at,
    sc.hero_headline, sc.hero_subheadline, sc.about_summary,
    sc.service_category_1, sc.service_category_2, sc.service_category_3,
    sc.featured_services, sc.bridal_or_specialty_offer,
    sc.faq_1, sc.faq_2, sc.faq_3,
    sc.testimonial_1, sc.testimonial_2, sc.testimonial_3,
    sc.seo_title, sc.seo_description, sc.local_keywords,
    sc.logo_style_hint, sc.color_palette_hint, sc.typography_hint,
    sc.premium_image_style_prompt, sc.whatsapp_link, sc.tel_link,
    sc.pain_point_summary, sc.sales_angle, sc.urgency_offer,
    sc.suggested_setup_fee_lkr, sc.suggested_monthly_fee_lkr,
    sc.proposal_summary, sc.objection_handling_hint, sc.closer_notes,
    sc.gallery_keywords,
    COALESCE(sc.primary_cta, 'WhatsApp Us') AS primary_cta,
    COALESCE(sc.secondary_cta, 'Call Now') AS secondary_cta,
    sc.target_audience, sc.tone_of_voice, sc.market_type,
    ta.theme_id, ta.theme_name,
    COALESCE(ta.primary_color, '#4A3B32') AS primary_color,
    COALESCE(ta.secondary_color, '#FAF0E6') AS secondary_color,
    ta.preview_url, ta.proposal_url
  FROM salons s
  LEFT JOIN salon_content sc ON s.lead_id = sc.lead_id
  LEFT JOIN theme_assignments ta ON s.lead_id = ta.lead_id
`.trim();

/**
 * Coerce a raw D1 result record into a typed SalonData object.
 * D1 returns plain objects so we cast and provide safe defaults.
 */
function toSalonData(row: Record<string, unknown>): SalonData {
  return {
    id: Number(row['id'] ?? 0),
    lead_id: String(row['lead_id'] ?? ''),
    slug: String(row['slug'] ?? ''),
    business_name: String(row['business_name'] ?? ''),
    city: row['city'] != null ? String(row['city']) : null,
    district: row['district'] != null ? String(row['district']) : null,
    address: row['address'] != null ? String(row['address']) : null,
    phone_primary: row['phone_primary'] != null ? String(row['phone_primary']) : null,
    phone_secondary: row['phone_secondary'] != null ? String(row['phone_secondary']) : null,
    email: row['email'] != null ? String(row['email']) : null,
    hours: row['hours'] != null ? String(row['hours']) : 'Mon - Sat: 9:00 AM - 7:00 PM | Sun: Closed',
    website_url: row['website_url'] != null ? String(row['website_url']) : null,
    instagram_url: row['instagram_url'] != null ? String(row['instagram_url']) : null,
    facebook_url: row['facebook_url'] != null ? String(row['facebook_url']) : null,
    google_maps_url: row['google_maps_url'] != null ? String(row['google_maps_url']) : null,
    digital_maturity: row['digital_maturity'] != null ? String(row['digital_maturity']) : null,
    niche_category: row['niche_category'] != null ? String(row['niche_category']) : null,
    business_type: row['business_type'] != null ? String(row['business_type']) : null,
    source_confidence: Number(row['source_confidence'] ?? 0),
    data_quality_score: Number(row['data_quality_score'] ?? 0),
    live_enabled: Number(row['live_enabled'] ?? 0),
    created_at: String(row['created_at'] ?? ''),
    updated_at: String(row['updated_at'] ?? ''),
    // salon_content fields
    hero_headline: row['hero_headline'] != null ? String(row['hero_headline']) : null,
    hero_subheadline: row['hero_subheadline'] != null ? String(row['hero_subheadline']) : null,
    about_summary: row['about_summary'] != null ? String(row['about_summary']) : null,
    service_category_1: row['service_category_1'] != null ? String(row['service_category_1']) : null,
    service_category_2: row['service_category_2'] != null ? String(row['service_category_2']) : null,
    service_category_3: row['service_category_3'] != null ? String(row['service_category_3']) : null,
    featured_services: row['featured_services'] != null ? String(row['featured_services']) : null,
    bridal_or_specialty_offer: row['bridal_or_specialty_offer'] != null ? String(row['bridal_or_specialty_offer']) : null,
    faq_1: row['faq_1'] != null ? String(row['faq_1']) : null,
    faq_2: row['faq_2'] != null ? String(row['faq_2']) : null,
    faq_3: row['faq_3'] != null ? String(row['faq_3']) : null,
    testimonial_1: row['testimonial_1'] != null ? String(row['testimonial_1']) : null,
    testimonial_2: row['testimonial_2'] != null ? String(row['testimonial_2']) : null,
    testimonial_3: row['testimonial_3'] != null ? String(row['testimonial_3']) : null,
    seo_title: row['seo_title'] != null ? String(row['seo_title']) : null,
    seo_description: row['seo_description'] != null ? String(row['seo_description']) : null,
    local_keywords: row['local_keywords'] != null ? String(row['local_keywords']) : null,
    logo_style_hint: row['logo_style_hint'] != null ? String(row['logo_style_hint']) : null,
    color_palette_hint: row['color_palette_hint'] != null ? String(row['color_palette_hint']) : null,
    typography_hint: row['typography_hint'] != null ? String(row['typography_hint']) : null,
    premium_image_style_prompt: row['premium_image_style_prompt'] != null ? String(row['premium_image_style_prompt']) : null,
    whatsapp_link: row['whatsapp_link'] != null ? String(row['whatsapp_link']) : null,
    tel_link: row['tel_link'] != null ? String(row['tel_link']) : null,
    pain_point_summary: row['pain_point_summary'] != null ? String(row['pain_point_summary']) : null,
    sales_angle: row['sales_angle'] != null ? String(row['sales_angle']) : null,
    urgency_offer: row['urgency_offer'] != null ? String(row['urgency_offer']) : null,
    suggested_setup_fee_lkr: Number(row['suggested_setup_fee_lkr'] ?? 0),
    suggested_monthly_fee_lkr: Number(row['suggested_monthly_fee_lkr'] ?? 0),
    proposal_summary: row['proposal_summary'] != null ? String(row['proposal_summary']) : null,
    objection_handling_hint: row['objection_handling_hint'] != null ? String(row['objection_handling_hint']) : null,
    closer_notes: row['closer_notes'] != null ? String(row['closer_notes']) : null,
    gallery_keywords: row['gallery_keywords'] != null ? String(row['gallery_keywords']) : null,
    primary_cta: row['primary_cta'] != null ? String(row['primary_cta']) : 'WhatsApp Us',
    secondary_cta: row['secondary_cta'] != null ? String(row['secondary_cta']) : 'Call Now',
    target_audience: row['target_audience'] != null ? String(row['target_audience']) : null,
    tone_of_voice: row['tone_of_voice'] != null ? String(row['tone_of_voice']) : null,
    market_type: row['market_type'] != null ? String(row['market_type']) : null,
    // theme_assignments fields
    theme_id: row['theme_id'] != null ? String(row['theme_id']) : null,
    theme_name: row['theme_name'] != null ? String(row['theme_name']) : null,
    primary_color: row['primary_color'] != null ? String(row['primary_color']) : '#4A3B32',
    secondary_color: row['secondary_color'] != null ? String(row['secondary_color']) : '#FAF0E6',
    preview_url: row['preview_url'] != null ? String(row['preview_url']) : null,
    proposal_url: row['proposal_url'] != null ? String(row['proposal_url']) : null,
  };
}

// ---------------------------------------------------------------------------
// Public Query Functions
// ---------------------------------------------------------------------------

/**
 * Fetch a fully-joined SalonData by its URL slug.
 * Returns null if no salon is found with that slug.
 */
export async function getSalonBySlug(
  db: D1Database,
  slug: string
): Promise<SalonData | null> {
  const sql = `${BASE_JOIN_SELECT} WHERE s.slug = ?`;
  const result = await db.prepare(sql).bind(slug).first<Record<string, unknown>>();
  if (!result) return null;
  const salon = toSalonData(result);
  salon.assets = await getAssetsByLeadId(db, salon.lead_id);
  return salon;
}

/**
 * Fetch a fully-joined SalonData by its lead_id (primary business key).
 * Returns null if not found.
 */
export async function getSalonByLeadId(
  db: D1Database,
  leadId: string
): Promise<SalonData | null> {
  const sql = `${BASE_JOIN_SELECT} WHERE s.lead_id = ?`;
  const result = await db.prepare(sql).bind(leadId).first<Record<string, unknown>>();
  if (!result) return null;
  const salon = toSalonData(result);
  salon.assets = await getAssetsByLeadId(db, salon.lead_id);
  return salon;
}

/**
 * List salons with pagination. Returns an array of SalonData objects.
 * @param db    D1Database binding
 * @param limit Number of records to return
 * @param offset Number of records to skip
 */
export async function listSalons(
  db: D1Database,
  limit: number,
  offset: number
): Promise<SalonData[]> {
  const sql = `${BASE_JOIN_SELECT} ORDER BY s.id ASC LIMIT ? OFFSET ?`;
  const result = await db.prepare(sql).bind(limit, offset).all<Record<string, unknown>>();
  if (!result.results || result.results.length === 0) return [];
  return result.results.map(toSalonData);
}

/**
 * Count total number of salons in the database.
 * Used for pagination metadata in admin listings.
 */
export async function countSalons(db: D1Database): Promise<number> {
  const result = await db
    .prepare('SELECT COUNT(*) AS total FROM salons')
    .first<{ total: number }>();
  return result?.total ?? 0;
}

/**
 * Updates a salon's fields across salons, salon_content, and theme_assignments in a transaction.
 */
export async function updateSalon(
  db: D1Database,
  leadId: string,
  data: Partial<SalonData>
): Promise<void> {
  const batch: any[] = [];

  // Update salons table
  const salonsFields: string[] = [];
  const salonsVals: any[] = [];
  const salonsMap: Record<string, keyof SalonData> = {
    business_name: 'business_name',
    city: 'city',
    phone_primary: 'phone_primary',
    phone_secondary: 'phone_secondary',
    email: 'email',
    hours: 'hours',
    instagram_url: 'instagram_url',
    facebook_url: 'facebook_url',
    google_maps_url: 'google_maps_url',
    digital_maturity: 'digital_maturity',
    niche_category: 'niche_category',
    live_enabled: 'live_enabled'
  };

  for (const [col, key] of Object.entries(salonsMap)) {
    if (data[key] !== undefined) {
      salonsFields.push(`${col} = ?`);
      salonsVals.push(data[key]);
    }
  }

  if (salonsFields.length > 0) {
    salonsVals.push(leadId);
    batch.push(
      db.prepare(`UPDATE salons SET ${salonsFields.join(', ')}, updated_at = datetime('now') WHERE lead_id = ?`).bind(...salonsVals)
    );
  }

  // Update salon_content table
  const contentFields: string[] = [];
  const contentVals: any[] = [];
  const contentMap: Record<string, keyof SalonData> = {
    hero_headline: 'hero_headline',
    hero_subheadline: 'hero_subheadline',
    about_summary: 'about_summary',
    service_category_1: 'service_category_1',
    service_category_2: 'service_category_2',
    service_category_3: 'service_category_3',
    featured_services: 'featured_services',
    bridal_or_specialty_offer: 'bridal_or_specialty_offer',
    faq_1: 'faq_1',
    faq_2: 'faq_2',
    faq_3: 'faq_3',
    testimonial_1: 'testimonial_1',
    testimonial_2: 'testimonial_2',
    testimonial_3: 'testimonial_3',
    seo_title: 'seo_title',
    seo_description: 'seo_description',
    local_keywords: 'local_keywords',
    primary_cta: 'primary_cta',
    secondary_cta: 'secondary_cta',
    whatsapp_link: 'whatsapp_link',
    tel_link: 'tel_link',
    suggested_setup_fee_lkr: 'suggested_setup_fee_lkr',
    suggested_monthly_fee_lkr: 'suggested_monthly_fee_lkr',
    proposal_summary: 'proposal_summary',
    urgency_offer: 'urgency_offer',
    sales_angle: 'sales_angle'
  };

  for (const [col, key] of Object.entries(contentMap)) {
    if (data[key] !== undefined) {
      contentFields.push(`${col} = ?`);
      contentVals.push(data[key]);
    }
  }

  if (contentFields.length > 0) {
    contentVals.push(leadId);
    batch.push(
      db.prepare(`UPDATE salon_content SET ${contentFields.join(', ')} WHERE lead_id = ?`).bind(...contentVals)
    );
  }

  // Update theme_assignments table
  const themeFields: string[] = [];
  const themeVals: any[] = [];
  const themeMap: Record<string, keyof SalonData> = {
    theme_id: 'theme_id',
    primary_color: 'primary_color',
    secondary_color: 'secondary_color'
  };

  for (const [col, key] of Object.entries(themeMap)) {
    if (data[key] !== undefined) {
      themeFields.push(`${col} = ?`);
      themeVals.push(data[key]);
    }
  }

  if (themeFields.length > 0) {
    themeVals.push(leadId);
    batch.push(
      db.prepare(`UPDATE theme_assignments SET ${themeFields.join(', ')} WHERE lead_id = ?`).bind(...themeVals)
    );
  }

  if (batch.length > 0) {
    await db.batch(batch);
  }
}

/**
 * Fetch all assets associated with a specific salon lead_id.
 */
export async function getAssetsByLeadId(
  db: D1Database,
  leadId: string
): Promise<AssetRow[]> {
  const sql = `SELECT * FROM assets WHERE lead_id = ? ORDER BY id ASC`;
  const result = await db.prepare(sql).bind(leadId).all<Record<string, unknown>>();
  if (!result.results) return [];
  return result.results.map(r => ({
    id: Number(r.id),
    lead_id: String(r.lead_id),
    asset_type: String(r.asset_type),
    asset_url: r.asset_url != null ? String(r.asset_url) : null,
    r2_key: r.r2_key != null ? String(r.r2_key) : null,
    description: r.description != null ? String(r.description) : null,
    created_at: String(r.created_at),
  }));
}

/**
 * Add a new asset associated with a salon.
 */
export async function addAsset(
  db: D1Database,
  leadId: string,
  type: string,
  url: string,
  description: string
): Promise<void> {
  const sql = `INSERT INTO assets (lead_id, asset_type, asset_url, description) VALUES (?, ?, ?, ?)`;
  await db.prepare(sql).bind(leadId, type, url, description).run();
}

/**
 * Delete a specific asset by id.
 */
export async function deleteAsset(
  db: D1Database,
  id: number
): Promise<void> {
  const sql = `DELETE FROM assets WHERE id = ?`;
  await db.prepare(sql).bind(id).run();
}
