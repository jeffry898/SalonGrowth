# -*- coding: utf-8 -*-
"""
generate_import.py
SalonGrowth D1 Worker -- Full Data Import Generator
Reads normalized_leads.csv, enriched_business_dna.csv, theme_assignment.csv
Joins on lead_id and generates SQL INSERT OR REPLACE statements for:
  - salons
  - salon_content
  - theme_assignments
  - outreach
"""

import csv
import datetime
import json
import os
import sys

# ── Paths ─────────────────────────────────────────────────────────────────────
BASE_DIR   = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF_DIR    = os.path.join(BASE_DIR, "..", "SalonGrowth_Master", "02_reference_data")
OUT_DIR    = os.path.join(BASE_DIR, "import")

LEADS_CSV  = os.path.join(REF_DIR, "normalized_leads",    "normalized_leads.csv")
DNA_CSV    = os.path.join(REF_DIR, "enriched_business_dna", "enriched_business_dna.csv")
THEME_CSV  = os.path.join(REF_DIR, "theme_assignment",    "theme_assignment.csv")

FULL_SQL   = os.path.join(OUT_DIR, "salons_full_import.sql")
SAMPLE_SQL = os.path.join(OUT_DIR, "salons_sample_10.sql")
SLUGS_JSON = os.path.join(OUT_DIR, "sample_slugs.json")

BASE_URL   = "https://salon.geniuzlab.com"

# ── SQL helper ─────────────────────────────────────────────────────────────────
def sql_escape(val):
    """Return a properly quoted SQL string or NULL."""
    if val is None or str(val).strip() == "":
        return "NULL"
    return "'" + str(val).replace("'", "''") + "'"


def num_or_null(val):
    """Return a numeric literal or NULL (no quotes)."""
    if val is None or str(val).strip() == "":
        return "NULL"
    try:
        float(str(val).replace(",", ""))
        return str(val).strip()
    except ValueError:
        return "NULL"


# ── CSV loaders ────────────────────────────────────────────────────────────────
def load_csv(path, key_col="lead_id"):
    """Load a CSV into a dict keyed by key_col. Handles UTF-8 with BOM."""
    rows = {}
    with open(path, encoding="utf-8-sig", newline="") as fh:
        reader = csv.DictReader(fh)
        for row in reader:
            k = row.get(key_col, "").strip()
            if k:
                rows[k] = row
    return rows


# ── SQL block builders ─────────────────────────────────────────────────────────
def build_salons_insert(lead):
    slug = lead.get("site_slug", "").strip()
    return (
        "INSERT OR REPLACE INTO salons "
        "(lead_id, slug, business_name, city, district, address, "
        "phone_primary, phone_secondary, email, website_url, instagram_url, "
        "facebook_url, google_maps_url, digital_maturity, niche_category, "
        "business_type, source_confidence, data_quality_score, live_enabled) VALUES ("
        f"{sql_escape(lead.get('lead_id'))},"
        f"{sql_escape(slug)},"
        f"{sql_escape(lead.get('business_name'))},"
        f"{sql_escape(lead.get('city'))},"
        f"{sql_escape(lead.get('district'))},"
        f"{sql_escape(lead.get('address'))},"
        f"{sql_escape(lead.get('phone_primary'))},"
        f"{sql_escape(lead.get('phone_secondary'))},"
        f"{sql_escape(lead.get('email'))},"
        f"{sql_escape(lead.get('website_url'))},"
        f"{sql_escape(lead.get('instagram_url'))},"
        f"{sql_escape(lead.get('facebook_url'))},"
        f"{sql_escape(lead.get('google_maps_url'))},"
        f"{sql_escape(lead.get('digital_maturity'))},"
        f"{sql_escape(lead.get('niche_category'))},"
        f"{sql_escape(lead.get('business_type'))},"
        f"{num_or_null(lead.get('source_confidence'))},"
        f"{num_or_null(lead.get('data_quality_score'))},"
        f"0"
        ");"
    )


def build_salon_content_insert(lead):
    slug = lead.get("site_slug", "").strip()
    return (
        "INSERT OR REPLACE INTO salon_content "
        "(lead_id, hero_headline, hero_subheadline, about_summary, "
        "service_category_1, service_category_2, service_category_3, "
        "featured_services, bridal_or_specialty_offer, "
        "faq_1, faq_2, faq_3, "
        "seo_title, seo_description, local_keywords, "
        "logo_style_hint, color_palette_hint, typography_hint, "
        "premium_image_style_prompt, whatsapp_link, tel_link, "
        "pain_point_summary, sales_angle, urgency_offer, "
        "suggested_setup_fee_lkr, suggested_monthly_fee_lkr, "
        "proposal_summary, objection_handling_hint, closer_notes, "
        "gallery_keywords, primary_cta, secondary_cta, "
        "target_audience, tone_of_voice, market_type) VALUES ("
        f"{sql_escape(lead.get('lead_id'))},"
        f"{sql_escape(lead.get('hero_headline'))},"
        f"{sql_escape(lead.get('hero_subheadline'))},"
        f"{sql_escape(lead.get('about_summary'))},"
        f"{sql_escape(lead.get('service_category_1'))},"
        f"{sql_escape(lead.get('service_category_2'))},"
        f"{sql_escape(lead.get('service_category_3'))},"
        f"{sql_escape(lead.get('featured_services'))},"
        f"{sql_escape(lead.get('bridal_or_specialty_offer'))},"
        f"{sql_escape(lead.get('faq_1'))},"
        f"{sql_escape(lead.get('faq_2'))},"
        f"{sql_escape(lead.get('faq_3'))},"
        f"{sql_escape(lead.get('seo_title'))},"
        f"{sql_escape(lead.get('seo_description'))},"
        f"{sql_escape(lead.get('local_keywords'))},"
        f"{sql_escape(lead.get('logo_style_hint'))},"
        f"{sql_escape(lead.get('color_palette_hint'))},"
        f"{sql_escape(lead.get('typography_hint'))},"
        f"{sql_escape(lead.get('premium_image_style_prompt'))},"
        f"{sql_escape(lead.get('whatsapp_link'))},"
        f"{sql_escape(lead.get('tel_link'))},"
        f"{sql_escape(lead.get('pain_point_summary'))},"
        f"{sql_escape(lead.get('sales_angle'))},"
        f"{sql_escape(lead.get('urgency_offer'))},"
        f"{num_or_null(lead.get('suggested_setup_fee_lkr'))},"
        f"{num_or_null(lead.get('suggested_monthly_fee_lkr'))},"
        f"{sql_escape(lead.get('proposal_summary'))},"
        f"{sql_escape(lead.get('objection_handling_hint'))},"
        f"{sql_escape(lead.get('closer_notes'))},"
        f"{sql_escape(lead.get('gallery_keywords'))},"
        f"{sql_escape(lead.get('primary_cta'))},"
        f"{sql_escape(lead.get('secondary_cta'))},"
        f"{sql_escape(lead.get('target_audience'))},"
        f"{sql_escape(lead.get('tone_of_voice'))},"
        f"{sql_escape(lead.get('market_type'))}"
        ");"
    )


def build_theme_insert(lead_id, slug, theme_row):
    preview_url  = f"{BASE_URL}/preview/{slug}"  if slug else None
    proposal_url = f"{BASE_URL}/proposal/{slug}" if slug else None
    return (
        "INSERT OR REPLACE INTO theme_assignments "
        "(lead_id, theme_id, theme_name, theme_description, "
        "primary_color, secondary_color, preview_url, proposal_url) VALUES ("
        f"{sql_escape(lead_id)},"
        f"{sql_escape(theme_row.get('theme_id'))},"
        f"{sql_escape(theme_row.get('theme_name'))},"
        f"{sql_escape(theme_row.get('theme_description'))},"
        f"{sql_escape(theme_row.get('primary_color'))},"
        f"{sql_escape(theme_row.get('secondary_color'))},"
        f"{sql_escape(preview_url)},"
        f"{sql_escape(proposal_url)}"
        ");"
    )


def build_outreach_insert(lead):
    return (
        "INSERT OR REPLACE INTO outreach "
        "(lead_id, first_outreach_message, followup_message_1, followup_message_2) VALUES ("
        f"{sql_escape(lead.get('lead_id'))},"
        f"{sql_escape(lead.get('first_outreach_message'))},"
        f"{sql_escape(lead.get('followup_message_1'))},"
        f"{sql_escape(lead.get('followup_message_2'))}"
        ");"
    )


# ── Main ───────────────────────────────────────────────────────────────────────
def main():
    print("Loading CSVs …")
    leads_map = load_csv(LEADS_CSV)
    dna_map   = load_csv(DNA_CSV)
    theme_map = load_csv(THEME_CSV)

    # Use DNA lead_ids as the canonical set (most complete)
    all_ids = sorted(dna_map.keys())
    total   = len(all_ids)
    print(f"  Leads loaded:  {len(leads_map)}")
    print(f"  DNA loaded:    {len(dna_map)}")
    print(f"  Themes loaded: {len(theme_map)}")
    print(f"  Processing {total} records …\n")

    salons_lines  = []
    content_lines = []
    theme_lines   = []
    outreach_lines = []
    sample_lines  = []
    sample_slugs  = []

    for idx, lead_id in enumerate(all_ids, start=1):
        if idx % 500 == 0:
            print(f"  Processing {idx}/{total} …")

        # Merge: DNA is primary (has most columns), supplement from leads
        dna_row   = dna_map.get(lead_id, {})
        lead_row  = leads_map.get(lead_id, {})
        theme_row = theme_map.get(lead_id, {})

        # Build a merged dict: DNA fields take precedence
        merged = {**lead_row, **dna_row}

        slug = merged.get("site_slug", "").strip()

        # Build SQL lines
        s_line  = build_salons_insert(merged)
        c_line  = build_salon_content_insert(merged)
        t_line  = build_theme_insert(lead_id, slug, theme_row)
        o_line  = build_outreach_insert(merged)

        salons_lines.append(s_line)
        content_lines.append(c_line)
        theme_lines.append(t_line)
        outreach_lines.append(o_line)

        # Collect first 10 for sample
        if idx <= 10:
            sample_lines.extend([s_line, c_line, t_line, o_line, ""])
            if slug:
                sample_slugs.append({
                    "lead_id":      lead_id,
                    "business_name": merged.get("business_name", ""),
                    "slug":         slug,
                    "preview_url":  f"{BASE_URL}/preview/{slug}",
                    "proposal_url": f"{BASE_URL}/proposal/{slug}",
                })

    print(f"  Processing {total}/{total} … done\n")

    # ── Write full SQL ─────────────────────────────────────────────────────────
    now_ts = datetime.datetime.now(datetime.timezone.utc).isoformat()
    header = (
        "-- SalonGrowth D1 Full Import\n"
        f"-- Generated: {now_ts}\n"
        f"-- Total records: {total}\n"
        "-- Tables: salons, salon_content, theme_assignments, outreach\n\n"
    )
    footer = ""

    all_lines = (
        ["-- ═══════════════════════════════════════════════", "-- salons", "-- ═══════════════════════════════════════════════"]
        + salons_lines
        + ["", "-- ═══════════════════════════════════════════════", "-- salon_content", "-- ═══════════════════════════════════════════════"]
        + content_lines
        + ["", "-- ═══════════════════════════════════════════════", "-- theme_assignments", "-- ═══════════════════════════════════════════════"]
        + theme_lines
        + ["", "-- ═══════════════════════════════════════════════", "-- outreach", "-- ═══════════════════════════════════════════════"]
        + outreach_lines
    )

    os.makedirs(OUT_DIR, exist_ok=True)

    with open(FULL_SQL, "w", encoding="utf-8") as fh:
        fh.write(header)
        fh.write("\n".join(all_lines))
        fh.write(footer)

    print(f"  [OK] Full SQL written  -> {FULL_SQL}")

    # ── Write sample SQL (10 rows) ─────────────────────────────────────────────
    sample_header = (
        "-- SalonGrowth D1 -- Sample Import (first 10 salons)\n"
        f"-- Generated: {now_ts}\n\n"
    )
    with open(SAMPLE_SQL, "w", encoding="utf-8") as fh:
        fh.write(sample_header)
        fh.write("\n".join(sample_lines))
        fh.write(footer)

    print(f"  [OK] Sample SQL written -> {SAMPLE_SQL}")

    # ── Write sample slugs JSON ────────────────────────────────────────────────
    with open(SLUGS_JSON, "w", encoding="utf-8") as fh:
        json.dump(sample_slugs, fh, indent=2, ensure_ascii=False)

    print(f"  [OK] Slugs JSON written -> {SLUGS_JSON}")
    print(f"\nDone! Generated SQL for {total} salons.")


if __name__ == "__main__":
    main()
