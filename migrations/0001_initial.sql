-- SalonGrowth D1 Schema v1
-- Migration: 0001_initial.sql

CREATE TABLE IF NOT EXISTS salons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  business_name TEXT NOT NULL,
  city TEXT,
  district TEXT,
  address TEXT,
  phone_primary TEXT,
  phone_secondary TEXT,
  email TEXT,
  hours TEXT DEFAULT 'Mon - Sat: 9:00 AM - 7:00 PM | Sun: Closed',
  website_url TEXT,
  instagram_url TEXT,
  facebook_url TEXT,
  google_maps_url TEXT,
  digital_maturity TEXT,
  niche_category TEXT,
  business_type TEXT,
  source_confidence INTEGER DEFAULT 0,
  data_quality_score INTEGER DEFAULT 0,
  live_enabled INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS salon_content (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT UNIQUE NOT NULL,
  hero_headline TEXT,
  hero_subheadline TEXT,
  about_summary TEXT,
  service_category_1 TEXT,
  service_category_2 TEXT,
  service_category_3 TEXT,
  featured_services TEXT,
  bridal_or_specialty_offer TEXT,
  faq_1 TEXT,
  faq_2 TEXT,
  faq_3 TEXT,
  testimonial_1 TEXT,
  testimonial_2 TEXT,
  testimonial_3 TEXT,
  seo_title TEXT,
  seo_description TEXT,
  local_keywords TEXT,
  logo_style_hint TEXT,
  color_palette_hint TEXT,
  typography_hint TEXT,
  premium_image_style_prompt TEXT,
  whatsapp_link TEXT,
  tel_link TEXT,
  pain_point_summary TEXT,
  sales_angle TEXT,
  urgency_offer TEXT,
  suggested_setup_fee_lkr INTEGER DEFAULT 0,
  suggested_monthly_fee_lkr INTEGER DEFAULT 0,
  proposal_summary TEXT,
  objection_handling_hint TEXT,
  closer_notes TEXT,
  gallery_keywords TEXT,
  primary_cta TEXT DEFAULT 'WhatsApp Us',
  secondary_cta TEXT DEFAULT 'Call Now',
  target_audience TEXT,
  tone_of_voice TEXT,
  market_type TEXT,
  FOREIGN KEY (lead_id) REFERENCES salons(lead_id)
);

CREATE TABLE IF NOT EXISTS theme_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT UNIQUE NOT NULL,
  theme_id TEXT NOT NULL,
  theme_name TEXT,
  theme_description TEXT,
  primary_color TEXT DEFAULT '#4A3B32',
  secondary_color TEXT DEFAULT '#FAF0E6',
  preview_url TEXT,
  proposal_url TEXT,
  FOREIGN KEY (lead_id) REFERENCES salons(lead_id)
);

CREATE TABLE IF NOT EXISTS outreach (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT UNIQUE NOT NULL,
  first_outreach_message TEXT,
  followup_message_1 TEXT,
  followup_message_2 TEXT,
  outreach_sent INTEGER DEFAULT 0,
  reply_received INTEGER DEFAULT 0,
  status TEXT DEFAULT 'New',
  owner TEXT,
  priority TEXT DEFAULT 'Medium',
  assigned_to TEXT,
  last_contacted_at TEXT,
  next_followup_at TEXT,
  notes TEXT,
  FOREIGN KEY (lead_id) REFERENCES salons(lead_id)
);

CREATE TABLE IF NOT EXISTS assets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT NOT NULL,
  asset_type TEXT NOT NULL,
  asset_url TEXT,
  r2_key TEXT,
  description TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (lead_id) REFERENCES salons(lead_id)
);

CREATE TABLE IF NOT EXISTS proposals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT UNIQUE NOT NULL,
  proposal_summary TEXT,
  setup_fee_lkr INTEGER DEFAULT 0,
  monthly_fee_lkr INTEGER DEFAULT 0,
  urgency_offer TEXT,
  sales_angle TEXT,
  proposal_sent INTEGER DEFAULT 0,
  proposal_accepted INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (lead_id) REFERENCES salons(lead_id)
);

-- Performance indexes
CREATE INDEX IF NOT EXISTS idx_salons_slug ON salons(slug);
CREATE INDEX IF NOT EXISTS idx_salons_city ON salons(city);
CREATE INDEX IF NOT EXISTS idx_salons_niche ON salons(niche_category);
CREATE INDEX IF NOT EXISTS idx_theme_assignments_theme ON theme_assignments(theme_id);
CREATE INDEX IF NOT EXISTS idx_outreach_status ON outreach(status);
