// ============================================================
// SalonGrowth D1 Worker – Shared Theme Building Blocks
// base.ts
// ============================================================

import { SalonData, AssetRow } from '../types.js';

/** Geniuzlab sales & support WhatsApp (E.164 without +) */
export const GENIUZLAB_WHATSAPP = '94719577777';

// ------------------------------------------------------------
// Hero configuration type
// ------------------------------------------------------------
export interface HeroConfig {
  badgeText: string;
  overlayColor: string;
  headingColor: string;
}

// ------------------------------------------------------------
// Utility: HTML entity escaping (prevents XSS)
// ------------------------------------------------------------
export function htmlEscape(str: string | undefined | null): string {
  if (str === undefined || str === null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/`/g, '&#x60;');
}

// ------------------------------------------------------------
// Utility: Parse FAQ string "Q: question | A: answer"
// ------------------------------------------------------------
function parseFaq(raw: string | null | undefined): { q: string; a: string } | null {
  if (!raw) return null;
  const sep = raw.indexOf(' | A: ');
  if (sep === -1) return { q: raw, a: '' };
  const q = raw.replace(/^Q:\s*/, '').substring(0, sep - 3).trim();
  const a = raw.substring(sep + 6).trim();
  return { q, a };
}

// ------------------------------------------------------------
// Utility: Parse comma-separated services
// ------------------------------------------------------------
export function parseServices(featured: string | null | undefined): string[] {
  if (!featured) return ['Hair Cut & Styling', 'Hair Coloring', 'Facial Treatment', 'Manicure & Pedicure', 'Bridal Makeup', 'Spa Treatments'];
  return featured.split(',').map(s => s.trim()).filter(Boolean);
}

/** Approved salon asset URLs (excludes Stitch/Google placeholder images). */
export function isUsableAssetUrl(url: string | null | undefined): boolean {
  if (!url || !url.trim() || url === '#') return false;
  const u = url.trim();
  if (u.includes('googleusercontent.com')) return false;
  if (u.includes('placeholder')) return false;
  return true;
}

/** Collect unique asset URLs for the given types, preserving D1 row order. */
export function collectAssetUrls(salon: SalonData, types: string[]): string[] {
  const urls: string[] = [];
  if (!salon.assets?.length) return urls;
  for (const t of types) {
    for (const a of salon.assets) {
      if (a.asset_type === t && isUsableAssetUrl(a.asset_url)) {
        const u = a.asset_url!.trim();
        if (!urls.includes(u)) urls.push(u);
      }
    }
  }
  return urls;
}

export function pickFirstAssetUrl(salon: SalonData, types: string[]): string | null {
  const urls = collectAssetUrls(salon, types);
  return urls[0] ?? null;
}

export function buildGeniuzlabWhatsAppLink(message: string): string {
  return `https://wa.me/${GENIUZLAB_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

/** Salon booking WhatsApp; falls back to Geniuzlab if no salon number on file. */
export function buildSalonWhatsAppLink(salon: SalonData, message?: string): string {
  const num = cleanPhone(salon.whatsapp_link || salon.phone_primary) || GENIUZLAB_WHATSAPP;
  const base = `https://wa.me/${num}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}


// Price range helper (rotates based on index)
const PRICE_RANGES = ['Rs. 500+', 'Rs. 800+', 'Rs. 1,200+', 'Rs. 1,500+', 'Rs. 2,500+', 'Rs. 3,500+', 'Rs. 5,000+', 'Rs. 7,500+'];
export function getPriceRange(index: number): string {
  return PRICE_RANGES[index % PRICE_RANGES.length];
}

// Service icons mapping (emoji fallback)
const SERVICE_ICONS: Record<string, string> = {
  'hair': '✂️',
  'color': '🎨',
  'keratin': '💆',
  'rebond': '〰️',
  'facial': '🌸',
  'manicure': '💅',
  'pedicure': '💅',
  'bridal': '👰',
  'makeup': '💄',
  'spa': '🧖',
  'wax': '✨',
  'threading': '🧵',
  'massage': '💆',
  'nail': '💅',
  'lash': '👁️',
  'brow': '🪮',
  'bleach': '🌟',
  'treatment': '💊',
  'extension': '💇',
};

export function getServiceIcon(serviceName: string): string {
  const lower = serviceName.toLowerCase();
  for (const [key, icon] of Object.entries(SERVICE_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return '✨';
}

// ------------------------------------------------------------
// buildHead – complete <head> block
// ------------------------------------------------------------
export function buildHead(salon: SalonData, extraCss: string): string {
  const title = htmlEscape(salon.seo_title || `${salon.business_name} | Beauty Salon in ${salon.city}`);
  const desc = htmlEscape(salon.seo_description || `Premium beauty salon services in ${salon.city}. Book your appointment today.`);
  const keywords = htmlEscape(salon.local_keywords || `beauty salon ${salon.city}, hair salon ${salon.city}`);
  const primaryColor = htmlEscape(salon.primary_color);
  const businessName = htmlEscape(salon.business_name);
  const city = htmlEscape(salon.city);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${desc}">
  <meta name="keywords" content="${keywords}">
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="business.business">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:site_name" content="${businessName}">
  <meta name="theme-color" content="${primaryColor}">
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  ${extraCss}
</head>`;
}

// ------------------------------------------------------------
// buildLogoBlock – image → monogram → styled text fallback
// ------------------------------------------------------------
export function buildLogoBlock(salon: SalonData, size: 'sm' | 'md' | 'lg' = 'md'): string {
  const name = salon.business_name;
  const initials = name.split(' ').filter(Boolean).map(w => w[0]).join('').substring(0, 2).toUpperCase();
  const primary = htmlEscape(salon.primary_color || '#4A3B32');
  const secondary = htmlEscape(salon.secondary_color || '#FAF0E6');
  const escapedName = htmlEscape(name);

  const logoUrl = pickFirstAssetUrl(salon, ['logo']);

  const sizes = { sm: { img: '32px', box: '32px', font: '0.85rem', br: '8px' }, md: { img: '40px', box: '40px', font: '1rem', br: '10px' }, lg: { img: '52px', box: '52px', font: '1.3rem', br: '13px' } };
  const s = sizes[size];

  if (logoUrl) {
    // Real logo image with subtle shadow
    return `<img src="${htmlEscape(logoUrl)}" alt="${escapedName} logo" style="height:${s.img};width:auto;object-fit:contain;border-radius:${s.br};box-shadow:0 2px 8px rgba(0,0,0,0.05);display:block" loading="lazy">`;
  }

  if (initials && initials.trim().length > 0) {
    // Monogram fallback with premium shadow and border
    return `<div style="width:${s.box};height:${s.box};border-radius:${s.br};background:linear-gradient(135deg, ${primary}, ${secondary});box-shadow:0 2px 8px ${primary}33;border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;font-size:${s.font};font-weight:900;color:white;letter-spacing:-1px;flex-shrink:0" aria-label="${escapedName} monogram">${htmlEscape(initials)}</div>`;
  }

  // Elegant text-only fallback, styled premium
  return `<span style="font-family:'Playfair Display','Montserrat',serif;font-weight:700;color:${primary};font-size:${s.font};letter-spacing:1px;text-transform:uppercase" aria-label="${escapedName}">${escapedName}</span>`;
}

// ------------------------------------------------------------
// buildHeader – sticky glassmorphic navigation
// ------------------------------------------------------------
export function buildHeader(salon: SalonData, primaryColor: string, btnStyle: string): string {
  const name = htmlEscape(salon.business_name);
  const bookLink = htmlEscape(`/book-now/${salon.slug}`);
  const cta = htmlEscape(salon.primary_cta || 'Book Now');
  const logoHtml = buildLogoBlock(salon, 'sm');

  return `
<header class="site-header" id="site-header">
  <nav class="nav-container">
    <a href="#home" class="nav-logo" style="display:flex;align-items:center;gap:10px">
      ${logoHtml}
      <span>${name}</span>
    </a>
    <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">
      <span></span><span></span><span></span>
    </button>
    <ul class="nav-links" id="navLinks">
      <li><a href="#about">About</a></li>
      <li><a href="#services">Services</a></li>
      <li><a href="#gallery">Gallery</a></li>
      <li><a href="#testimonials">Reviews</a></li>
      <li><a href="#faq">FAQ</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <a href="${bookLink}" class="nav-cta ${btnStyle}">${cta}</a>
  </nav>
</header>
<script>
(function(){
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if(toggle && links){
    toggle.addEventListener('click', function(){
      links.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links a').forEach(function(a){
      a.addEventListener('click', function(){ links.classList.remove('open'); toggle.classList.remove('active'); });
    });
  }
  var header = document.getElementById('site-header');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 50){
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
})();
</script>`;
}

// ------------------------------------------------------------
// buildHeroSection – hero with headline + dual CTA
// ------------------------------------------------------------
export function buildHeroSection(salon: SalonData, heroConfig: HeroConfig): string {
  const headline = htmlEscape(salon.hero_headline || `Welcome to ${salon.business_name}`);
  const subheadline = htmlEscape(salon.hero_subheadline || `Premium beauty services in the heart of ${salon.city}`);
  const city = htmlEscape(salon.city);
  const whatsapp = htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`));
  const tel = htmlEscape(salon.tel_link || (salon.phone_primary ? `tel:${salon.phone_primary}` : '#'));
  const primaryCta = htmlEscape(salon.primary_cta || 'Book on WhatsApp');
  const secondaryCta = htmlEscape(salon.secondary_cta || 'Call Us Now');
  const badge = htmlEscape(heroConfig.badgeText);
  const bg = getHeroBg(salon);

  return `
<section class="hero-section" id="home" style="background: url('${bg}') center/cover no-repeat">
  <div class="hero-overlay" style="background:${heroConfig.overlayColor}"></div>
  <div class="hero-content">
    <span class="hero-badge">${badge}</span>
    <h1 class="hero-headline" style="color:${heroConfig.headingColor}">${headline}</h1>
    <p class="hero-subheadline">${subheadline}</p>
    <div class="hero-location">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      <span>${city}</span>
    </div>
    <div class="hero-cta-group">
      <a href="${whatsapp}" class="hero-cta-primary" target="_blank" rel="noopener">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        ${primaryCta}
      </a>
      <a href="${tel}" class="hero-cta-secondary">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
        ${secondaryCta}
      </a>
    </div>
  </div>
  <div class="hero-scroll-indicator">
    <span>Scroll to explore</span>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
  </div>
</section>`;
}

// ------------------------------------------------------------
// buildServicesSection – premium service cards
// ------------------------------------------------------------
export function buildServicesSection(salon: SalonData, cardStyle: string): string {
  const services = parseServices(salon.featured_services);

  const cards = services.map((svc, i) => {
    const icon = getServiceIcon(svc);
    const price = getPriceRange(i);
    const name = htmlEscape(svc);
    return `
    <div class="service-card ${cardStyle}">
      <div class="service-icon">${icon}</div>
      <h3 class="service-name">${name}</h3>
      <p class="service-price">From ${htmlEscape(price)}</p>
      <div class="service-divider"></div>
      <p class="service-desc">Professional ${name.toLowerCase()} service by our expert stylists.</p>
    </div>`;
  }).join('');

  return `
<section class="services-section" id="services">
  <div class="section-container">
    <div class="section-header">
      <span class="section-badge">Our Services</span>
      <h2 class="section-title">What We Offer</h2>
      <p class="section-subtitle">Expert beauty services tailored to you</p>
    </div>
    <div class="services-grid">
      ${cards}
    </div>
  </div>
</section>`;
}

// ------------------------------------------------------------
// buildAboutSection – about with styled image placeholder
// ------------------------------------------------------------
export function buildAboutSection(salon: SalonData, imgBg: string): string {
  const name = htmlEscape(salon.business_name);
  const city = htmlEscape(salon.city);
  const about = htmlEscape(salon.about_summary || `${salon.business_name} is a premier beauty destination in ${salon.city}, offering world-class services in a welcoming environment. Our team of certified professionals are dedicated to making you look and feel your absolute best.`);
  const imgUrl = getAboutImg(salon);

  return `
<section class="about-section" id="about">
  <div class="section-container about-inner">
    <div class="about-image-wrap">
      <div class="about-img-placeholder" style="background: url('${imgUrl}') center/cover no-repeat; border: 1px solid rgba(0,0,0,0.08)">
        <div class="about-img-overlay" style="background: rgba(0,0,0,0.3); width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center">
          <span class="about-img-text" style="color: #fff">✨ ${name}</span>
          <span class="about-img-sub" style="color: #fff; opacity: 0.8">${city}</span>
        </div>
      </div>
      <div class="about-badge-floating">
        <span class="about-badge-num">5★</span>
        <span class="about-badge-txt">Google Rated</span>
      </div>
    </div>
    <div class="about-content">
      <span class="section-badge">About Us</span>
      <h2 class="section-title">Our Story</h2>
      <p class="about-text">${about}</p>
      <div class="about-features">
        <div class="about-feature">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          <span>Certified Professional Stylists</span>
        </div>
        <div class="about-feature">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          <span>Premium International Products</span>
        </div>
        <div class="about-feature">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          <span>Hygienic &amp; Safe Environment</span>
        </div>
        <div class="about-feature">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          <span>Personalised Beauty Consultations</span>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

// ------------------------------------------------------------
// buildSpecialtySection – bridal/specialty callout
// ------------------------------------------------------------
export function buildSpecialtySection(salon: SalonData, bgStyle: string): string {
  const offer = htmlEscape(salon.bridal_or_specialty_offer || 'Complete Bridal Packages from Rs. 15,000 — hair, makeup, draping & more for your special day.');
  const whatsapp = htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`));
  const cta = htmlEscape(salon.primary_cta || 'Enquire Now');
  const name = htmlEscape(salon.business_name);

  return `
<section class="specialty-section" id="specialty" style="${bgStyle}">
  <div class="section-container specialty-inner">
    <div class="specialty-deco">✦</div>
    <span class="section-badge specialty-badge">Special Offer</span>
    <h2 class="specialty-title">Bridal &amp; Special Occasion</h2>
    <p class="specialty-text">${offer}</p>
    <div class="specialty-highlights">
      <div class="spec-item">
        <span class="spec-icon">👰</span>
        <span>Bridal Makeup</span>
      </div>
      <div class="spec-item">
        <span class="spec-icon">💍</span>
        <span>Pre-Bridal Care</span>
      </div>
      <div class="spec-item">
        <span class="spec-icon">✨</span>
        <span>Full Day Service</span>
      </div>
      <div class="spec-item">
        <span class="spec-icon">📸</span>
        <span>Photo-Ready Finish</span>
      </div>
    </div>
    <a href="${whatsapp}" class="specialty-cta" target="_blank" rel="noopener">
      Enquire About ${name} Bridal Package
    </a>
  </div>
</section>`;
}

// ------------------------------------------------------------
// buildGallerySection – CSS-only placeholder grid
// ------------------------------------------------------------
export function buildGallerySection(primaryColor: string, salon?: SalonData): string {
  // Fallback to local beauty defaults if no salon data is provided
  const mockSalon: SalonData = salon || ({
    id: 0, lead_id: '', slug: '', business_name: '', city: '',
    primary_color: primaryColor, secondary_color: '', live_enabled: 0,
    created_at: '', updated_at: '', theme_id: 'theme_local_beauty'
  } as unknown as SalonData);

  const images = getGalleryImages(mockSalon);
  const labels = [
    'Hair Styling',
    'Color Transformation',
    'Bridal Dressing',
    'Skincare Glow',
    'Nail Artistry',
    'Spa Rituals',
  ];

  const cellsHtml = images.map((img, i) => {
    const label = labels[i % labels.length];
    return `
    <div class="gallery-cell" style="background: url('${img}') center/cover no-repeat">
      <div class="gallery-cell-overlay">
        <span class="gallery-cell-label">${htmlEscape(label)}</span>
        <span class="gallery-cell-coming">Connected Asset</span>
      </div>
    </div>`;
  }).join('');

  return `
<section class="gallery-section" id="gallery">
  <div class="section-container">
    <div class="section-header">
      <span class="section-badge">Our Work</span>
      <h2 class="section-title">Beauty Gallery</h2>
      <p class="section-subtitle">A glimpse of our transformations</p>
    </div>
    <div class="gallery-grid">
      ${cellsHtml}
    </div>
  </div>
</section>`;
}

// ------------------------------------------------------------
// buildTestimonialsSection – 3 testimonial cards
// ------------------------------------------------------------
export function buildTestimonialsSection(salon: SalonData, cardBg: string): string {
  const city = htmlEscape(salon.city);
  const name = htmlEscape(salon.business_name);

  const testimonials = [
    {
      text: `Absolutely love my experience at ${name}! The team is professional, the ambiance is wonderful and the results speak for themselves. Highly recommend to anyone in ${city}.`,
      author: 'Priyanka S.',
      role: 'Regular Client',
      stars: 5,
    },
    {
      text: `I had my bridal package done here and it was perfect. The stylists understood exactly what I wanted and delivered beyond expectations. The salon feels luxurious and welcoming.`,
      author: 'Nishani M.',
      role: 'Bridal Client',
      stars: 5,
    },
    {
      text: `Best salon in ${city} — no question about it. The hair treatment I got completely transformed my look. Will definitely be coming back and bringing my friends along!`,
      author: 'Dilini R.',
      role: 'Loyal Customer',
      stars: 5,
    },
  ];

  const cards = testimonials.map(t => `
    <div class="testimonial-card" style="background:${cardBg}">
      <div class="testimonial-stars">${'⭐'.repeat(t.stars)}</div>
      <p class="testimonial-text">"${htmlEscape(t.text)}"</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.author.charAt(0)}</div>
        <div>
          <strong class="testimonial-name">${htmlEscape(t.author)}</strong>
          <span class="testimonial-role">${htmlEscape(t.role)}</span>
        </div>
      </div>
    </div>`).join('');

  return `
<section class="testimonials-section" id="testimonials">
  <div class="section-container">
    <div class="section-header">
      <span class="section-badge">Reviews</span>
      <h2 class="section-title">What Our Clients Say</h2>
      <p class="section-subtitle">Real experiences from our valued guests</p>
    </div>
    <div class="testimonials-grid">
      ${cards}
    </div>
  </div>
</section>`;
}

// ------------------------------------------------------------
// buildFaqSection – <details> accordion
// ------------------------------------------------------------
export function buildFaqSection(salon: SalonData, primaryColor: string): string {
  const faqs = [
    parseFaq(salon.faq_1),
    parseFaq(salon.faq_2),
    parseFaq(salon.faq_3),
  ].filter(Boolean) as { q: string; a: string }[];

  if (faqs.length === 0) {
    faqs.push(
      { q: 'Do I need to book an appointment?', a: 'Yes, we recommend booking in advance to ensure your preferred time slot. You can book via WhatsApp or call us directly.' },
      { q: 'What payment methods do you accept?', a: 'We accept cash, credit/debit cards, and major mobile payment apps. Please confirm at the time of booking.' },
      { q: 'Do you offer bridal packages?', a: 'Absolutely! We offer comprehensive bridal packages covering makeup, hair, skincare and more. Contact us for a personalised quote.' }
    );
  }

  const items = faqs.map((faq, i) => `
    <details class="faq-item" ${i === 0 ? 'open' : ''}>
      <summary class="faq-question">
        <span>${htmlEscape(faq.q)}</span>
        <svg class="faq-icon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>
      </summary>
      <div class="faq-answer"><p>${htmlEscape(faq.a)}</p></div>
    </details>`).join('');

  return `
<section class="faq-section" id="faq">
  <div class="section-container faq-inner">
    <div class="section-header">
      <span class="section-badge">FAQ</span>
      <h2 class="section-title">Common Questions</h2>
      <p class="section-subtitle">Everything you need to know</p>
    </div>
    <div class="faq-list" style="--faq-accent:${htmlEscape(primaryColor)}">
      ${items}
    </div>
  </div>
</section>`;
}

// ------------------------------------------------------------
// buildContactSection – contact + map
// ------------------------------------------------------------
export function buildContactSection(salon: SalonData, primaryColor: string): string {
  const name = htmlEscape(salon.business_name);
  const address = htmlEscape(salon.address || salon.city);
  const city = htmlEscape(salon.city);
  const phone = htmlEscape(salon.phone_primary || '');
  const email = htmlEscape(salon.email || '');
  const whatsapp = htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`));
  const mapsUrl = htmlEscape(salon.google_maps_url || `https://www.google.com/maps/search/${encodeURIComponent(salon.business_name + ' ' + salon.city)}`);
  const instagram = htmlEscape(salon.instagram_url || '#');
  const facebook = htmlEscape(salon.facebook_url || '#');

  return `
<section class="contact-section" id="contact">
  <div class="section-container">
    <div class="section-header">
      <span class="section-badge">Get In Touch</span>
      <h2 class="section-title">Visit Us</h2>
      <p class="section-subtitle">We'd love to see you</p>
    </div>
    <div class="contact-inner">
      <div class="contact-info">
        <div class="contact-item">
          <div class="contact-icon" style="background:${htmlEscape(primaryColor)}20;color:${htmlEscape(primaryColor)}">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          </div>
          <div>
            <strong>Address</strong>
            <span>${address}, ${city}</span>
          </div>
        </div>
        ${phone ? `
        <div class="contact-item">
          <div class="contact-icon" style="background:${htmlEscape(primaryColor)}20;color:${htmlEscape(primaryColor)}">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
          </div>
          <div>
            <strong>Phone</strong>
            <a href="tel:${phone}">${phone}</a>
          </div>
        </div>` : ''}
        ${email ? `
        <div class="contact-item">
          <div class="contact-icon" style="background:${htmlEscape(primaryColor)}20;color:${htmlEscape(primaryColor)}">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          </div>
          <div>
            <strong>Email</strong>
            <a href="mailto:${email}">${email}</a>
          </div>
        </div>` : ''}
        <div class="contact-socials">
          <a href="${instagram}" class="social-btn" target="_blank" rel="noopener" aria-label="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
            Instagram
          </a>
          <a href="${facebook}" class="social-btn" target="_blank" rel="noopener" aria-label="Facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z"/></svg>
            Facebook
          </a>
        </div>
        <a href="${whatsapp}" class="whatsapp-cta-contact" target="_blank" rel="noopener">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Message Us on WhatsApp
        </a>
        <div class="contact-maps-link">
          <a href="${mapsUrl}" target="_blank" rel="noopener">📍 View on Google Maps</a>
        </div>
      </div>
      <div class="contact-map">
        <div class="map-placeholder">
          <div class="map-pin-wrap">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="${htmlEscape(primaryColor)}"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          </div>
          <h3>${name}</h3>
          <p>${address}</p>
          <a href="${mapsUrl}" class="map-btn" target="_blank" rel="noopener" style="background:${htmlEscape(primaryColor)}">Get Directions</a>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

// ------------------------------------------------------------
// buildFooter – footer with nav links and contact
// ------------------------------------------------------------
export function buildFooter(salon: SalonData, primaryColor: string): string {
  const name = htmlEscape(salon.business_name);
  const city = htmlEscape(salon.city);
  const phone = htmlEscape(salon.phone_primary || '');
  const whatsapp = htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`));
  const year = new Date().getFullYear();

  return `
<footer class="site-footer" id="footer">
  <div class="footer-container">
    <div class="footer-top">
      <div class="footer-brand">
        <span class="footer-logo">${name}</span>
        <p class="footer-tagline">Your premier beauty destination in ${city}</p>
        <div class="footer-socials">
          ${salon.instagram_url ? `<a href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener" aria-label="Instagram">📸</a>` : ''}
          ${salon.facebook_url ? `<a href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener" aria-label="Facebook">👍</a>` : ''}
          <a href="${whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">💬</a>
        </div>
      </div>
      <div class="footer-links-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="#about">About Us</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#testimonials">Reviews</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div class="footer-contact-col">
        <h4>Contact</h4>
        ${salon.address ? `<p>📍 ${htmlEscape(salon.address)}</p>` : `<p>📍 ${city}</p>`}
        ${phone ? `<p>📞 <a href="tel:${phone}">${phone}</a></p>` : ''}
        ${salon.email ? `<p>✉️ <a href="mailto:${htmlEscape(salon.email)}">${htmlEscape(salon.email)}</a></p>` : ''}
        <a href="${whatsapp}" class="footer-whatsapp-btn" target="_blank" rel="noopener" style="background:${htmlEscape(primaryColor)}">
          Book via WhatsApp
        </a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${year} ${name} · ${city} · All rights reserved</p>
      <p class="footer-powered">Powered by <strong>SalonGrowth</strong></p>
    </div>
  </div>
</footer>`;
}

// ------------------------------------------------------------
// buildWhatsAppFloat – floating WhatsApp button
// ------------------------------------------------------------
export function buildWhatsAppFloat(salon: SalonData, btnColor: string): string {
  const href = htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`));
  return `
<a href="${href}" class="whatsapp-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
   style="background:${htmlEscape(btnColor)}">
  <svg width="30" height="30" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  <span class="whatsapp-float-tooltip">Chat with us!</span>
</a>`;
}

export function detectNiche(salon: SalonData): string {
  const text = `${salon.niche_category || ''} ${salon.business_name} ${salon.featured_services || ''} ${salon.service_category_1 || ''} ${salon.service_category_2 || ''} ${salon.service_category_3 || ''}`.toLowerCase();
  if (text.includes('bridal') || text.includes('wedding') || text.includes('bride')) {
    return 'bridal';
  }
  if (text.includes('nail') || text.includes('manicure') || text.includes('pedicure') || text.includes('gelish')) {
    return 'nails';
  }
  if (text.includes('spa') || text.includes('massage') || text.includes('wellness') || text.includes('ayur')) {
    return 'spa';
  }
  if (text.includes('academy') || text.includes('course') || text.includes('class') || text.includes('training') || text.includes('learn')) {
    return 'academy';
  }
  if (text.includes('skin') || text.includes('clinic') || text.includes('facial') || text.includes('laser')) {
    return 'clinic';
  }
  return 'general';
}

export function getEffectiveThemeKey(salon: SalonData): string {
  const theme = salon.theme_id || 'theme_local_beauty_modern';
  if (theme === 'theme_local_beauty_modern' || theme === 'theme_local_beauty' || theme === 'default') {
    const niche = detectNiche(salon);
    if (niche === 'bridal') return 'theme_bridal_premium';
    if (niche === 'nails') return 'theme_nails_boutique';
    if (niche === 'spa') return 'theme_spa_luxury';
    if (niche === 'academy') return 'theme_academy_authority';
    if (niche === 'clinic') return 'theme_beauty_skincare_clinic';
  }
  return theme;
}

export function toAbsoluteAssetUrl(url: string | null | undefined): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (trimmed.startsWith('/assets/')) {
    return `https://salon.geniuzlab.com${trimmed}`;
  }
  return trimmed;
}

/**
 * Resolves the hero background image for a salon.
 * Uses a custom asset if present; otherwise, falls back to the provided default or a theme-specific default.
 */
export function getHeroBg(salon: SalonData, defaultUrl?: string): string {
  const custom = pickFirstAssetUrl(salon, ['hero', 'interior', 'gallery', 'about']);
  if (custom) return toAbsoluteAssetUrl(custom);

  if (defaultUrl && isUsableAssetUrl(defaultUrl)) return toAbsoluteAssetUrl(defaultUrl);

  // Fallback map by theme
  const fallbacks: Record<string, string> = {
    theme_local_beauty: '/assets/all-templates-bokeh-bg-v1.jpeg',
    theme_local_beauty_modern: '/assets/all-templates-bokeh-bg-v1.jpeg',
    theme_modern_salon: '/assets/all-templates-bokeh-bg-v2.jpeg',
    theme_modern_urban_salon: '/assets/all-templates-bokeh-bg-v2.jpeg',
    theme_bridal_premium: '/assets/all-templates-bokeh-bg-v3.jpeg',
    theme_spa_luxury: '/assets/all-templates-bokeh-bg-v4.jpeg',
    theme_nails_boutique: '/assets/all-templates-bokeh-bg-v1.jpeg',
    theme_academy_authority: '/assets/all-templates-bokeh-bg-v2.jpeg',
    theme_multi_branch_chain: '/assets/all-templates-bokeh-bg-v3.jpeg',
    theme_unisex_chain: '/assets/all-templates-bokeh-bg-v3.jpeg',
    theme_minimalist_premium: '/assets/all-templates-bokeh-bg-v4.jpeg',
    theme_family_unisex_salon: '/assets/all-templates-bokeh-bg-v1.jpeg',
    theme_beauty_skincare_clinic: '/assets/all-templates-bokeh-bg-v2.jpeg',
  };
  return toAbsoluteAssetUrl(fallbacks[getEffectiveThemeKey(salon)] || '/assets/all-templates-bokeh-bg-v1.jpeg');
}

export function getAboutImg(salon: SalonData, defaultUrl?: string): string {
  const custom = pickFirstAssetUrl(salon, ['interior', 'gallery', 'about', 'hero']);
  if (custom) return toAbsoluteAssetUrl(custom);

  if (defaultUrl && isUsableAssetUrl(defaultUrl)) return toAbsoluteAssetUrl(defaultUrl);

  const fallbacks: Record<string, string> = {
    theme_local_beauty: '/assets/all-templates-interior-v1.jpeg',
    theme_local_beauty_modern: '/assets/all-templates-interior-v1.jpeg',
    theme_modern_salon: '/assets/all-templates-interior-v2.jpeg',
    theme_modern_urban_salon: '/assets/all-templates-interior-v2.jpeg',
    theme_bridal_premium: '/assets/all-templates-interior-v3.jpeg',
    theme_spa_luxury: '/assets/all-templates-interior-v4.jpeg',
    theme_nails_boutique: '/assets/all-templates-interior-v5.jpeg',
    theme_academy_authority: '/assets/all-templates-interior-v6.jpeg',
    theme_multi_branch_chain: '/assets/all-templates-interior-v7.jpeg',
    theme_unisex_chain: '/assets/all-templates-interior-v7.jpeg',
    theme_minimalist_premium: '/assets/all-templates-interior-v8.jpeg',
    theme_family_unisex_salon: '/assets/all-templates-interior-v1.jpeg',
    theme_beauty_skincare_clinic: '/assets/all-templates-interior-v2.jpeg',
  };
  return toAbsoluteAssetUrl(fallbacks[getEffectiveThemeKey(salon)] || '/assets/all-templates-interior-v1.jpeg');
}

export function getGalleryImages(salon: SalonData, count: number = 6): string[] {
  const customList = collectAssetUrls(salon, ['gallery', 'interior', 'hero', 'about']);

  // Theme-specific fallback lists
  const fallbacks: Record<string, string[]> = {
    theme_local_beauty: [
      '/assets/all-templates-gallery-v1.jpeg',
      '/assets/all-templates-gallery-v2.jpeg',
      '/assets/all-templates-gallery-v3.jpeg',
      '/assets/all-templates-gallery-v4.jpeg',
      '/assets/all-templates-gallery-v5.jpeg',
      '/assets/all-templates-gallery-v6.jpeg',
    ],
    theme_local_beauty_modern: [
      '/assets/all-templates-gallery-v1.jpeg',
      '/assets/all-templates-gallery-v2.jpeg',
      '/assets/all-templates-gallery-v3.jpeg',
      '/assets/all-templates-gallery-v4.jpeg',
      '/assets/all-templates-gallery-v5.jpeg',
      '/assets/all-templates-gallery-v6.jpeg',
    ],
    theme_modern_salon: [
      '/assets/all-templates-gallery-v7.jpeg',
      '/assets/all-templates-gallery-v8.jpeg',
      '/assets/all-templates-gallery-v9.jpeg',
      '/assets/all-templates-gallery-v10.jpeg',
      '/assets/all-templates-gallery-v11.jpeg',
      '/assets/all-templates-gallery-v12.jpeg',
    ],
    theme_modern_urban_salon: [
      '/assets/all-templates-gallery-v7.jpeg',
      '/assets/all-templates-gallery-v8.jpeg',
      '/assets/all-templates-gallery-v9.jpeg',
      '/assets/all-templates-gallery-v10.jpeg',
      '/assets/all-templates-gallery-v11.jpeg',
      '/assets/all-templates-gallery-v12.jpeg',
    ],
    theme_bridal_premium: [
      '/assets/all-templates-gallery-v13.jpeg',
      '/assets/all-templates-gallery-v14.jpeg',
      '/assets/all-templates-gallery-v15.jpeg',
      '/assets/all-templates-gallery-v16.jpeg',
      '/assets/all-templates-gallery-v17.jpeg',
      '/assets/all-templates-gallery-v18.jpeg',
    ],
    theme_spa_luxury: [
      '/assets/all-templates-gallery-v19.jpeg',
      '/assets/all-templates-gallery-v20.jpeg',
      '/assets/all-templates-gallery-v21.jpeg',
      '/assets/all-templates-gallery-v22.jpeg',
      '/assets/all-templates-gallery-v23.jpeg',
      '/assets/all-templates-gallery-v24.jpeg',
    ],
    theme_nails_boutique: [
      '/assets/all-templates-gallery-v25.jpeg',
      '/assets/all-templates-gallery-v26.jpeg',
      '/assets/all-templates-gallery-v27.jpeg',
      '/assets/all-templates-gallery-v28.jpeg',
      '/assets/all-templates-gallery-v29.jpeg',
      '/assets/all-templates-gallery-v30.jpeg',
    ],
    theme_academy_authority: [
      '/assets/all-templates-gallery-v31.jpeg',
      '/assets/all-templates-gallery-v32.jpeg',
      '/assets/all-templates-gallery-v33.jpeg',
      '/assets/all-templates-gallery-v34.jpeg',
      '/assets/all-templates-gallery-v35.jpeg',
      '/assets/all-templates-gallery-v36.jpeg',
    ],
    theme_multi_branch_chain: [
      '/assets/all-templates-gallery-v37.jpeg',
      '/assets/all-templates-gallery-v38.jpeg',
      '/assets/all-templates-gallery-v39.jpeg',
      '/assets/all-templates-gallery-v40.jpeg',
      '/assets/all-templates-gallery-v41.jpeg',
      '/assets/all-templates-gallery-v42.jpeg',
    ],
    theme_unisex_chain: [
      '/assets/all-templates-gallery-v37.jpeg',
      '/assets/all-templates-gallery-v38.jpeg',
      '/assets/all-templates-gallery-v39.jpeg',
      '/assets/all-templates-gallery-v40.jpeg',
      '/assets/all-templates-gallery-v41.jpeg',
      '/assets/all-templates-gallery-v42.jpeg',
    ],
    theme_minimalist_premium: [
      '/assets/all-templates-gallery-v43.jpeg',
      '/assets/all-templates-gallery-v44.jpeg',
      '/assets/all-templates-gallery-v45.jpeg',
      '/assets/all-templates-gallery-v46.jpeg',
      '/assets/all-templates-gallery-v47.jpeg',
      '/assets/all-templates-gallery-v49.jpeg',
    ],
    theme_family_unisex_salon: [
      '/assets/all-templates-gallery-v50.jpeg',
      '/assets/all-templates-gallery-v51.jpeg',
      '/assets/all-templates-gallery-v52.jpeg',
      '/assets/all-templates-gallery-v53.jpeg',
      '/assets/all-templates-gallery-v54.jpeg',
      '/assets/all-templates-gallery-v55.jpeg',
    ],
    theme_beauty_skincare_clinic: [
      '/assets/all-templates-gallery-v56.jpeg',
      '/assets/all-templates-gallery-v57.jpeg',
      '/assets/all-templates-gallery-v58.jpeg',
      '/assets/all-templates-gallery-v59.jpeg',
      '/assets/all-templates-gallery-v60.jpeg',
      '/assets/all-templates-gallery-v61.jpeg',
    ],
  };

  const defaults = fallbacks[getEffectiveThemeKey(salon)] || fallbacks.theme_local_beauty;

  // Merge custom assets + default fallbacks
  const result = [...customList];
  for (let i = 0; i < count; i++) {
    if (result.length >= count) break;
    const fallbackVal = defaults[i % defaults.length];
    if (!result.includes(fallbackVal)) {
      result.push(fallbackVal);
    }
  }

  return result.slice(0, count).map(toAbsoluteAssetUrl);
}

export function cleanPhone(phone: string | null | undefined): string {
  if (!phone) return '';
  const str = String(phone);
  if (str.includes('wa.me/')) {
    const parts = str.split('wa.me/');
    const number = parts[parts.length - 1].split('?')[0];
    return number.replace(/\D/g, '');
  }
  let cleaned = str.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '94' + cleaned.substring(1);
  }
  return cleaned;
}

export function getGalleryImg(salon: SalonData, index: number, defaultUrl: string): string {
  const images = getGalleryImages(salon, 12);
  if (images[index]) return toAbsoluteAssetUrl(images[index]);
  if (defaultUrl && isUsableAssetUrl(defaultUrl)) return toAbsoluteAssetUrl(defaultUrl);
  return toAbsoluteAssetUrl(images[index % images.length] || '/assets/all-templates-gallery-v1.jpeg');
}

export function injectPublicScripts(salon: SalonData, isLive: boolean, initialSection?: string): string {
  const primary = salon.primary_color || '#4A3B32';
  const slug = salon.slug;
  const name = salon.business_name;
  const chatEndpoint = `https://salon.geniuzlab.com/proposal/${slug}/chat`;

  return `
<!-- ── Unified Language Toggle ── -->
<div id="geniuzlab-lang-switcher" style="position:fixed;top:16px;right:16px;z-index:99999;display:flex;background:rgba(15,22,41,0.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:3px;gap:2px;box-shadow:0 8px 32px rgba(0,0,0,0.3)">
  <button id="gl-btn-si" onclick="setGLLang('si')" style="padding:6px 12px;border-radius:7px;border:none;font-size:0.8rem;font-weight:700;cursor:pointer;transition:all 0.2s;background:transparent;color:#8892B0;font-family:sans-serif">සිං</button>
  <button id="gl-btn-en" onclick="setGLLang('en')" style="padding:6px 12px;border-radius:7px;border:none;font-size:0.8rem;font-weight:700;cursor:pointer;transition:all 0.2s;background:transparent;color:#8892B0;font-family:sans-serif">EN</button>
</div>

<!-- ── Unified AI Chat Widget ── -->
<div id="gl-chat-widget" style="position:fixed;bottom:24px;right:24px;z-index:99998;font-family:'Inter',system-ui,sans-serif">
  <button id="gl-chat-btn" aria-label="Open AI assistant" title="Ask us anything" style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg, ${primary}, #06B6D4);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 32px rgba(0,0,0,0.3);transition:all 0.3s;color:white;font-size:1.5rem">
    💬
  </button>
  <div id="gl-chat-panel" style="position:absolute;bottom:72px;right:0;width:340px;background:#111827;border:1px solid rgba(255,255,255,0.08);border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,0.6);overflow:hidden;display:none;flex-direction:column;max-height:480px">
    <div style="padding:16px;background:linear-gradient(135deg, ${primary}, #06B6D4);display:flex;align-items:center;gap:12px">
      <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:1.1rem">🤖</div>
      <div>
        <h4 style="font-size:0.9rem;font-weight:700;color:white;margin:0">
          <span class="gl-si">Geniuzlab AI සහායකයා</span>
          <span class="gl-en">Geniuzlab AI Assistant</span>
        </h4>
        <p style="font-size:0.75rem;color:rgba(255,255,255,0.75);margin:0">
          <span class="gl-si">ඕනෑම ප්‍රශ්නයක් අසන්න</span>
          <span class="gl-en">Ask me anything about ${name}</span>
        </p>
      </div>
      <button id="gl-chat-close" style="margin-left:auto;background:transparent;border:none;color:white;font-size:1.2rem;cursor:pointer;padding:4px">✕</button>
    </div>
    <div id="gl-chat-messages" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;min-height:200px;max-height:300px;background:#0F172A">
      <div style="display:flex;gap:8px;max-width:88%">
        <div style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;font-size:0.75rem;flex-shrink:0;margin-top:2px">🤖</div>
        <div style="padding:10px 14px;border-radius:4px 14px 14px 14px;font-size:0.85rem;line-height:1.5;background:#1E293B;color:#F3F4F6">
          <span class="gl-si">ආයුබෝවන්! 🙏 ${name} සඳහා වූ වෙබ් අඩවිය ගැන ප්‍රශ්න මෙහි විමසන්න.</span>
          <span class="gl-en">Hello! 👋 Ask any questions about the new website for ${name}.</span>
        </div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 12px;background:#0F172A" id="gl-quick-btns">
      <button class="gl-quick-btn gl-si" style="padding:5px 12px;border-radius:9999px;background:#1E293B;border:1px solid rgba(255,255,255,0.08);color:#9CA3AF;font-size:0.76rem;cursor:pointer" onclick="sendGLQuick(this)">සේවාවන් මොනවාද?</button>
      <button class="gl-quick-btn gl-en" style="padding:5px 12px;border-radius:9999px;background:#1E293B;border:1px solid rgba(255,255,255,0.08);color:#9CA3AF;font-size:0.76rem;cursor:pointer" onclick="sendGLQuick(this)">What services do you offer?</button>
      <button class="gl-quick-btn gl-si" style="padding:5px 12px;border-radius:9999px;background:#1E293B;border:1px solid rgba(255,255,255,0.08);color:#9CA3AF;font-size:0.76rem;cursor:pointer" onclick="sendGLQuick(this)">පිහිටීම කොහේද?</button>
      <button class="gl-quick-btn gl-en" style="padding:5px 12px;border-radius:9999px;background:#1E293B;border:1px solid rgba(255,255,255,0.08);color:#9CA3AF;font-size:0.76rem;cursor:pointer" onclick="sendGLQuick(this)">Where are you located?</button>
    </div>
    <div style="display:flex;gap:8px;padding:12px 14px;border-top:1px solid rgba(255,255,255,0.08);background:#1F2937">
      <input type="text" id="gl-chat-input" placeholder="Type your question..." style="flex:1;background:#111827;border:1px solid rgba(255,255,255,0.08);color:white;border-radius:10px;padding:10px 14px;font-size:0.85rem">
      <button id="gl-chat-send" style="width:38px;height:38px;border-radius:10px;background:${primary};border:none;color:white;cursor:pointer;display:flex;align-items:center;justify-content:center">➤</button>
    </div>
  </div>
</div>

<style>
  [data-lang="si"] .gl-en { display: none !important; }
  [data-lang="en"] .gl-si { display: none !important; }
  .gl-user-msg { align-self: flex-end; flex-direction: row-reverse; display: flex; gap: 8px; max-width: 88%; }
  .gl-bot-msg { align-self: flex-start; display: flex; gap: 8px; max-width: 88%; }
  @keyframes glBounce {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-5px); }
  }
  .typing-dot { animation: glBounce 1.2s infinite; }
</style>

<script>
// ── Global Language Toggle ──────────────────────────────────────────────────
let glLang = 'si';
const translations = {
  'Home': 'මුල් පිටුව',
  'Services': 'සේවාවන්',
  'Gallery': 'ඡායාරූප',
  'About': 'අප ගැන',
  'Contact': 'සම්බන්ධ වන්න',
  'Reviews': 'අදහස්',
  'Testimonials': 'අදහස්',
  'FAQ': 'ප්‍රශ්න',
  'Book Now': 'පිවිසෙන්න',
  'Book via WhatsApp': 'WhatsApp හරහා වෙන්කරන්න',
  'Our Expertise': 'අපගේ සේවා',
  'Curated Services': 'සුවිශේෂී සේවාවන්',
  'What We Offer': 'අපගේ සේවාවන්',
  'Expert beauty services tailored to you': 'ඔබටම ගැලපෙන වෘත්තීය සේවාවන්',
  'Our Story': 'අප ගැන',
  'About Us': 'අප ගැන',
  'Our Work': 'අපගේ වැඩ',
  'Beauty Gallery': 'ඡායාරූප ගැලරිය',
  'Visit Us': 'පැමිණෙන්න',
  'Address': 'ලිපිනය',
  'Phone': 'දුරකථනය',
  'Email': 'ඊමේල්',
  'Get In Touch': 'සම්බන්ධ වන්න',
  'What Our Clients Say': 'පාරිභෝගිකයින් පවසන දෑ',
  'Common Questions': 'නිතර අසන ප්‍රශ්න'
};

function translateDOM(lang) {
  const elements = document.querySelectorAll('body *:not(script):not(style):not(#geniuzlab-lang-switcher):not(#gl-chat-widget)');
  elements.forEach(el => {
    if (el.children.length === 0 && el.textContent.trim().length > 0) {
      const txt = el.textContent.trim();
      if (lang === 'si') {
        for (const [enKey, siVal] of Object.entries(translations)) {
          if (txt === enKey || txt.toLowerCase() === enKey.toLowerCase()) {
            if (!el.getAttribute('data-orig-text')) {
              el.setAttribute('data-orig-text', el.textContent);
            }
            el.textContent = siVal;
            break;
          }
        }
      } else {
        const orig = el.getAttribute('data-orig-text');
        if (orig) {
          el.textContent = orig;
        }
      }
    }
  });
}

function setGLLang(lang) {
  glLang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  const btnSi = document.getElementById('gl-btn-si');
  const btnEn = document.getElementById('gl-btn-en');
  if (btnSi && btnEn) {
    btnSi.style.background = lang === 'si' ? '${primary}' : 'transparent';
    btnSi.style.color = lang === 'si' ? 'white' : '#8892B0';
    btnEn.style.background = lang === 'en' ? '${primary}' : 'transparent';
    btnEn.style.color = lang === 'en' ? 'white' : '#8892B0';
  }
  const chatInput = document.getElementById('gl-chat-input');
  if (chatInput) {
    chatInput.placeholder = lang === 'si' ? 'ප්‍රශ්නයක් අසන්න...' : 'Type your question...';
  }
  translateDOM(lang);
  try { localStorage.setItem('geniuzlab_lang', lang); } catch(e) {}
}

// Restore saved language (Sinhala-first for public salon sites)
try {
  const saved = localStorage.getItem('geniuzlab_lang');
  setGLLang(saved === 'en' ? 'en' : 'si');
} catch(e) { setGLLang('si'); }

// ── Section routing: full page + scroll (no hiding — avoids empty Stitch themes) ──
const routePrefix = '${isLive ? `/live/${slug}` : `/preview/${slug}`}';
const sectionAliases = {
  services: ['services', 'service', 'menu', 'treatment', 'course'],
  gallery: ['gallery'],
  about: ['about', 'story', 'philosophy'],
  contact: ['contact', 'visit', 'location', 'footer'],
  faq: ['faq'],
  reviews: ['testimonials', 'review', 'testimonial'],
  testimonials: ['testimonials', 'review', 'testimonial'],
  home: ['home', 'hero']
};

function findSectionElement(sectionKey) {
  const aliases = sectionAliases[sectionKey] || [sectionKey];
  for (const key of aliases) {
    const byId = document.getElementById(key);
    if (byId) return byId;
    const partial = document.querySelector('section[id*="' + key + '"], footer[id*="' + key + '"], [id*="' + key + '"]');
    if (partial) return partial;
    const byClass = document.querySelector('section[class*="' + key + '"], .' + key + '-section');
    if (byClass) return byClass;
  }
  return null;
}

function handleRouteNavigation(path) {
  document.querySelectorAll('section, main > div, footer').forEach(s => { s.style.display = ''; s.style.visibility = ''; });

  const parts = path.split('/').filter(Boolean);
  const last = parts[parts.length - 1] || '';
  const known = Object.keys(sectionAliases);
  const activeSection = known.includes(last) ? last : null;

  if (!activeSection || activeSection === 'home') {
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  const el = findSectionElement(activeSection);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}

// Rewrite hash navigation links to sub-routes for full page navigation
document.querySelectorAll('a[href^="#"]').forEach(a => {
  const hash = a.getAttribute('href').substring(1);
  if (hash && hash !== 'home') {
    a.setAttribute('href', routePrefix + '/' + hash);
  } else if (hash === 'home' || a.getAttribute('href') === '#') {
    a.setAttribute('href', routePrefix);
  }
});

// Run router on load (server may pass initial section from /preview/:slug/:section)
const initialSection = ${JSON.stringify(initialSection || '')};
if (initialSection) {
  setTimeout(() => handleRouteNavigation(routePrefix + '/' + initialSection), 80);
} else {
  handleRouteNavigation(window.location.pathname);
}

// ── Chat Widget Handler ─────────────────────────────────────────────────────
const chatBtn = document.getElementById('gl-chat-btn');
const chatPanel = document.getElementById('gl-chat-panel');
const chatClose = document.getElementById('gl-chat-close');
const chatSend = document.getElementById('gl-chat-send');
const chatInput = document.getElementById('gl-chat-input');
const chatMessages = document.getElementById('gl-chat-messages');
const quickBtns = document.getElementById('gl-quick-btns');
let glChatOpen = false;

if (chatBtn && chatPanel) {
  chatBtn.addEventListener('click', () => {
    glChatOpen = !glChatOpen;
    chatPanel.style.display = glChatOpen ? 'flex' : 'none';
    chatBtn.textContent = glChatOpen ? '✕' : '💬';
    if (glChatOpen && chatInput) chatInput.focus();
  });
}

if (chatClose && chatPanel && chatBtn) {
  chatClose.addEventListener('click', () => {
    glChatOpen = false;
    chatPanel.style.display = 'none';
    chatBtn.textContent = '💬';
  });
}

if (chatSend) chatSend.addEventListener('click', sendGLMessage);
if (chatInput) {
  chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); sendGLMessage(); }
  });
}

async function sendGLMessage() {
  if (!chatInput || !chatMessages) return;
  const q = chatInput.value.trim();
  if (!q) return;

  chatInput.value = '';
  const userMsgHtml = \`
    <div class="gl-user-msg">
      <div style="width:28px;height:28px;border-radius:50%;background:${primary};display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:white;flex-shrink:0">👤</div>
      <div style="padding:10px 14px;border-radius:14px 4px 14px 14px;font-size:0.85rem;line-height:1.5;background:${primary};color:white">\${escapeHTML(q)}</div>
    </div>
  \`;
  chatMessages.insertAdjacentHTML('beforeend', userMsgHtml);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  const typingHtml = \`
    <div id="gl-typing" class="gl-bot-msg">
      <div style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;font-size:0.75rem;flex-shrink:0">🤖</div>
      <div style="padding:10px 14px;border-radius:4px 14px 14px 14px;font-size:0.85rem;background:#1E293B;color:#F3F4F6;display:flex;gap:4px;align-items:center">
        <span class="typing-dot" style="width:6px;height:6px;background:#9CA3AF;border-radius:50%"></span>
        <span class="typing-dot" style="width:6px;height:6px;background:#9CA3AF;border-radius:50%;animation-delay:0.2s"></span>
        <span class="typing-dot" style="width:6px;height:6px;background:#9CA3AF;border-radius:50%;animation-delay:0.4s"></span>
      </div>
    </div>
  \`;
  chatMessages.insertAdjacentHTML('beforeend', typingHtml);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const res = await fetch('${chatEndpoint}', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: q, lang: glLang })
    });
    if (!res.ok) throw new Error('Chat HTTP ' + res.status);
    const data = await res.json();
    document.getElementById('gl-typing')?.remove();
    const answer = (data && data.answer) ? data.answer : (glLang === 'si' ? 'කනගාටුයි, පිළිතුර ලබාගත නොහැකි විය. WhatsApp හරහා අසන්න.' : 'Sorry, no answer right now. Please WhatsApp us.');
    const botMsgHtml = \`
      <div class="gl-bot-msg">
        <div style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;font-size:0.75rem;flex-shrink:0">🤖</div>
        <div style="padding:10px 14px;border-radius:4px 14px 14px 14px;font-size:0.85rem;line-height:1.5;background:#1E293B;color:#F3F4F6">\${escapeHTML(answer)}</div>
      </div>
    \`;
    chatMessages.insertAdjacentHTML('beforeend', botMsgHtml);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  } catch(e) {
    document.getElementById('gl-typing')?.remove();
    const errMsg = glLang === 'si' ? 'සම්බන්ධතා දෝෂයක්. නැවත උත්සාහ කරන්න හෝ WhatsApp හරහා අසන්න.' : 'Connection error. Try again or contact us on WhatsApp.';
    chatMessages.insertAdjacentHTML('beforeend', '<div class="gl-bot-msg"><div style="padding:10px 14px;border-radius:14px;font-size:0.85rem;background:#1E293B;color:#F3F4F6">' + escapeHTML(errMsg) + '</div></div>');
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

function sendGLQuick(btn) {
  if (!chatInput) return;
  chatInput.value = btn.textContent.trim();
  sendGLMessage();
  if (quickBtns) quickBtns.style.display = 'none';
}

function escapeHTML(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
</script>
`;
}


