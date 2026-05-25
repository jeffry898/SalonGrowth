// ============================================================
// SalonGrowth D1 Worker — Theme Registry
// registry.ts
// ============================================================

import type { SalonData } from '../types.js';
import { renderLocalBeautyModern } from './theme_local_beauty_modern.js';
import { renderModernUrbanSalon } from './theme_modern_urban_salon.js';
import { renderBridalPremium } from './theme_bridal_premium.js';
import { renderSpaLuxury } from './theme_spa_luxury.js';
import { renderNailsBoutique } from './theme_nails_boutique.js';
import { renderAcademyAuthority } from './theme_academy_authority.js';
import { renderMultiBranchChain } from './theme_multi_branch_chain.js';
import { renderMinimalistPremium } from './theme_minimalist_premium.js';
import { renderFamilyUnisexSalon } from './theme_family_unisex_salon.js';
import { renderBeautySkincareClinic } from './theme_beauty_skincare_clinic.js';

export type ThemeRenderer = (salon: SalonData) => string;

export const themeRegistry: Record<string, ThemeRenderer> = {
  // New Google Stitch Themes
  theme_local_beauty_modern: renderLocalBeautyModern,
  theme_modern_urban_salon: renderModernUrbanSalon,
  theme_bridal_premium: renderBridalPremium,
  theme_spa_luxury: renderSpaLuxury,
  theme_nails_boutique: renderNailsBoutique,
  theme_academy_authority: renderAcademyAuthority,
  theme_multi_branch_chain: renderMultiBranchChain,
  theme_minimalist_premium: renderMinimalistPremium,
  theme_family_unisex_salon: renderFamilyUnisexSalon,
  theme_beauty_skincare_clinic: renderBeautySkincareClinic,

  // Database compatibility aliases
  theme_local_beauty: renderLocalBeautyModern,
  theme_modern_salon: renderModernUrbanSalon,
  theme_unisex_chain: renderMultiBranchChain,
};

/**
 * Returns the renderer function for the given themeId.
 * Falls back to theme_local_beauty_modern if the themeId is not registered.
 */
export function getThemeRenderer(themeId: string): ThemeRenderer {
  const normalized = themeId ? themeId.trim() : 'theme_local_beauty_modern';
  return themeRegistry[normalized] || themeRegistry['theme_local_beauty_modern'];
}
