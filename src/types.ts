/**
 * SalonGrowth D1 Worker — Type Definitions
 * Maps all D1 table schemas and Worker environment bindings.
 */

// ---------------------------------------------------------------------------
// D1 Table Row Interfaces
// ---------------------------------------------------------------------------

/** Maps to the `salons` table */
export interface SalonRow {
  id: number;
  lead_id: string;
  slug: string;
  business_name: string;
  city: string | null;
  district: string | null;
  address: string | null;
  phone_primary: string | null;
  phone_secondary: string | null;
  email: string | null;
  hours: string | null;
  website_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  google_maps_url: string | null;
  digital_maturity: string | null;
  niche_category: string | null;
  business_type: string | null;
  source_confidence: number;
  data_quality_score: number;
  live_enabled: number; // 0 or 1 (SQLite boolean)
  created_at: string;
  updated_at: string;
}

/** Maps to the `salon_content` table */
export interface SalonContentRow {
  id: number;
  lead_id: string;
  hero_headline: string | null;
  hero_subheadline: string | null;
  about_summary: string | null;
  service_category_1: string | null;
  service_category_2: string | null;
  service_category_3: string | null;
  featured_services: string | null;
  bridal_or_specialty_offer: string | null;
  faq_1: string | null;
  faq_2: string | null;
  faq_3: string | null;
  testimonial_1: string | null;
  testimonial_2: string | null;
  testimonial_3: string | null;
  seo_title: string | null;
  seo_description: string | null;
  local_keywords: string | null;
  logo_style_hint: string | null;
  color_palette_hint: string | null;
  typography_hint: string | null;
  premium_image_style_prompt: string | null;
  whatsapp_link: string | null;
  tel_link: string | null;
  pain_point_summary: string | null;
  sales_angle: string | null;
  urgency_offer: string | null;
  suggested_setup_fee_lkr: number;
  suggested_monthly_fee_lkr: number;
  proposal_summary: string | null;
  objection_handling_hint: string | null;
  closer_notes: string | null;
  gallery_keywords: string | null;
  primary_cta: string;
  secondary_cta: string;
  target_audience: string | null;
  tone_of_voice: string | null;
  market_type: string | null;
}

/** Maps to the `theme_assignments` table */
export interface ThemeAssignmentRow {
  id: number;
  lead_id: string;
  theme_id: string;
  theme_name: string | null;
  theme_description: string | null;
  primary_color: string;
  secondary_color: string;
  preview_url: string | null;
  proposal_url: string | null;
}

/** Maps to the `outreach` table */
export interface OutreachRow {
  id: number;
  lead_id: string;
  first_outreach_message: string | null;
  followup_message_1: string | null;
  followup_message_2: string | null;
  outreach_sent: number; // 0 or 1
  reply_received: number; // 0 or 1
  status: string;
  owner: string | null;
  priority: string;
  assigned_to: string | null;
  last_contacted_at: string | null;
  next_followup_at: string | null;
  notes: string | null;
}

/** Maps to the `assets` table */
export interface AssetRow {
  id: number;
  lead_id: string;
  asset_type: string;
  asset_url: string | null;
  r2_key: string | null;
  description: string | null;
  created_at: string;
}

// ---------------------------------------------------------------------------
// Merged / Joined Object — Used by theme renderers
// ---------------------------------------------------------------------------

/**
 * SalonData is the fully joined object composed from salons, salon_content,
 * and theme_assignments. This is the primary shape passed to theme renderers.
 */
export interface SalonData {
  // --- From salons ---
  id: number;
  lead_id: string;
  slug: string;
  business_name: string;
  city: string | null;
  district: string | null;
  address: string | null;
  phone_primary: string | null;
  phone_secondary: string | null;
  email: string | null;
  hours: string | null;
  website_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  google_maps_url: string | null;
  digital_maturity: string | null;
  niche_category: string | null;
  business_type: string | null;
  source_confidence: number;
  data_quality_score: number;
  live_enabled: number;
  created_at: string;
  updated_at: string;

  // --- From salon_content ---
  hero_headline: string | null;
  hero_subheadline: string | null;
  about_summary: string | null;
  service_category_1: string | null;
  service_category_2: string | null;
  service_category_3: string | null;
  featured_services: string | null;
  bridal_or_specialty_offer: string | null;
  faq_1: string | null;
  faq_2: string | null;
  faq_3: string | null;
  testimonial_1: string | null;
  testimonial_2: string | null;
  testimonial_3: string | null;
  seo_title: string | null;
  seo_description: string | null;
  local_keywords: string | null;
  logo_style_hint: string | null;
  color_palette_hint: string | null;
  typography_hint: string | null;
  premium_image_style_prompt: string | null;
  whatsapp_link: string | null;
  tel_link: string | null;
  pain_point_summary: string | null;
  sales_angle: string | null;
  urgency_offer: string | null;
  suggested_setup_fee_lkr: number;
  suggested_monthly_fee_lkr: number;
  proposal_summary: string | null;
  objection_handling_hint: string | null;
  closer_notes: string | null;
  gallery_keywords: string | null;
  primary_cta: string;
  secondary_cta: string;
  target_audience: string | null;
  tone_of_voice: string | null;
  market_type: string | null;

  // --- From theme_assignments ---
  theme_id: string | null;
  theme_name: string | null;
  primary_color: string;
  secondary_color: string;
  preview_url: string | null;
  proposal_url: string | null;
  assets?: AssetRow[];
}

// ---------------------------------------------------------------------------
// Cloudflare Worker Environment Bindings
// ---------------------------------------------------------------------------

/** Cloudflare Worker environment bindings declared in wrangler.toml */
export interface Env {
  /** D1 database binding — primary data store */
  DB: D1Database;
  /** KV namespace binding — used for caching rendered HTML */
  CACHE: KVNamespace;
  /** Workers AI binding */
  AI: Ai;
  /** CORS allowed origin from [vars] */
  ALLOWED_ORIGIN: string;
  /** Deployment environment: 'production' | 'staging' | 'development' */
  ENV: string;
}

// ---------------------------------------------------------------------------
// Function Type Aliases
// ---------------------------------------------------------------------------

/**
 * ThemeRenderer — a function that accepts a SalonData object and returns
 * a complete HTML string for that salon's themed website page.
 */
export type ThemeRenderer = (salon: SalonData) => string;

/**
 * RouteHandler — the standard signature for all route handler functions.
 * params contains URL path parameters extracted by the router (e.g. { slug: 'my-salon' }).
 */
export type RouteHandler = (
  request: Request,
  env: Env,
  ctx: ExecutionContext,
  params: Record<string, string>
) => Promise<Response>;
