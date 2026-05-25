/**
 * SalonGrowth D1 Worker — Theme Template: theme_spa_luxury
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderSpaLuxury(salon: SalonData): string {
  return `<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Homepage</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;600&amp;family=Playfair+Display:wght@400&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "tertiary-fixed": "#e8e2d6",
                      "outline": "#727974",
                      "on-surface-variant": "#424844",
                      "secondary-fixed": "#ffddb3",
                      "inverse-primary": "#b2cdbd",
                      "on-primary-container": "#8aa496",
                      "on-background": "#1b1c19",
                      "secondary-fixed-dim": "#e5c192",
                      "on-error": "#ffffff",
                      "on-secondary-container": "#785c36",
                      "secondary": "${salon.secondary_color || '#755a34'}",
                      "tertiary": "#222019",
                      "error": "#ba1a1a",
                      "surface-dim": "#dbdad5",
                      "on-tertiary-fixed": "#1e1c14",
                      "inverse-surface": "#30312e",
                      "error-container": "#ffdad6",
                      "inverse-on-surface": "#f2f1ec",
                      "surface-container-lowest": "#ffffff",
                      "background": "#faf9f4",
                      "on-tertiary": "#ffffff",
                      "on-secondary-fixed-variant": "#5b421f",
                      "surface-container": "#efeee9",
                      "on-secondary-fixed": "#291800",
                      "primary-container": "#233a2f",
                      "surface-container-highest": "#e3e3de",
                      "tertiary-container": "#38352d",
                      "tertiary-fixed-dim": "#cbc6ba",
                      "surface": "#faf9f4",
                      "on-tertiary-container": "#a29e93",
                      "on-tertiary-fixed-variant": "#4a473e",
                      "primary-fixed": "#cee9d9",
                      "on-primary-fixed": "#082016",
                      "on-primary-fixed-variant": "#344c40",
                      "surface-container-low": "#f5f4ef",
                      "outline-variant": "#c2c8c2",
                      "on-surface": "#1b1c19",
                      "surface-bright": "#faf9f4",
                      "on-primary": "#ffffff",
                      "primary-fixed-dim": "#b2cdbd",
                      "surface-container-high": "#e9e8e3",
                      "secondary-container": "#fdd7a7",
                      "surface-tint": "#4c6457",
                      "primary": "${salon.primary_color || '#0d241a'}",
                      "on-secondary": "#ffffff",
                      "on-error-container": "#93000a",
                      "surface-variant": "#e3e3de"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "margin-desktop": "80px",
                      "section-gap": "120px",
                      "unit": "8px",
                      "gutter": "32px",
                      "container-max": "1280px",
                      "margin-mobile": "24px"
              },
              "fontFamily": {
                      "headline-lg-mobile": ["Playfair Display"],
                      "headline-xl": ["Playfair Display"],
                      "headline-md": ["Playfair Display"],
                      "headline-lg": ["Playfair Display"],
                      "label-sm": ["Manrope"],
                      "body-lg": ["Manrope"],
                      "body-md": ["Manrope"]
              },
              "fontSize": {
                      "headline-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "400"}],
                      "headline-xl": ["64px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "400"}],
                      "headline-md": ["32px", {"lineHeight": "1.3", "fontWeight": "400"}],
                      "headline-lg": ["48px", {"lineHeight": "1.2", "fontWeight": "400"}],
                      "label-sm": ["12px", {"lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "600"}],
                      "body-lg": ["18px", {"lineHeight": "1.8", "letterSpacing": "0.01em", "fontWeight": "300"}],
                      "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}]
              }
            }
          }
        }
    </script>
<style>
        /* Smooth scrolling */
        html { scroll-behavior: smooth; }
        
        /* Ambient blurs */
        .ambient-blur {
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
        
        /* Hide scrollbar for clean look */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #faf9f4;
        }
        ::-webkit-scrollbar-thumb {
            background: #e8e2d6;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #cbc6ba;
        }
    </style>
</head>
<body class="bg-surface text-on-surface font-body-md antialiased overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
<!-- TopNavBar -->
<nav class="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl dark:bg-surface-container/70 border-b border-outline-variant/20 transition-all duration-300" id="main-nav">
<div class="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
<!-- Brand -->
<a class="flex items-center gap-3 font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim tracking-tighter" href="#">
      ${buildLogoBlock(salon, 'sm')}
      <span>${htmlEscape(salon.business_name)}</span>
    </a>
<!-- Desktop Nav -->
<ul class="hidden md:flex items-center gap-gutter">
<li><a class="font-label-sm text-label-sm text-primary dark:text-primary-fixed border-b-2 border-secondary pb-1 hover:text-secondary-fixed-variant transition-all duration-300" href="#">Home</a></li>
<li><a class="font-label-sm text-label-sm text-on-surface-variant dark:text-on-tertiary-container hover:text-primary transition-colors hover:text-secondary-fixed-variant transition-all duration-300" href="#treatments">Treatments</a></li>
<li><a class="font-label-sm text-label-sm text-on-surface-variant dark:text-on-tertiary-container hover:text-primary transition-colors hover:text-secondary-fixed-variant transition-all duration-300" href="#treatments">Gallery</a></li>
<li><a class="font-label-sm text-label-sm text-on-surface-variant dark:text-on-tertiary-container hover:text-primary transition-colors hover:text-secondary-fixed-variant transition-all duration-300" href="#philosophy">About</a></li>
<li><a class="font-label-sm text-label-sm text-on-surface-variant dark:text-on-tertiary-container hover:text-primary transition-colors hover:text-secondary-fixed-variant transition-all duration-300" href="/book-now/${salon.slug}">Book</a></li>
</ul>
<!-- Actions -->
<div class="flex items-center gap-unit">
<button aria-label="Language" class="hidden md:flex p-2 text-primary hover:text-secondary transition-colors">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">public</span>
</button>
<a class="hidden md:inline-flex bg-primary text-on-primary px-6 py-3 rounded-full font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary-container transition-all duration-300" href="/book-now/${salon.slug}">Book Now</a>
<!-- Mobile Menu Toggle -->
<button aria-label="Toggle Menu" class="md:hidden p-2 text-primary" id="mobile-menu-btn">
<span class="material-symbols-outlined">menu</span>
</button>
</div>
</div>
</nav>
<!-- WhatsApp Floating Button -->
<a aria-label="Contact on WhatsApp" class="fixed bottom-margin-mobile right-margin-mobile md:bottom-margin-desktop md:right-margin-desktop z-40 bg-primary-container text-on-primary-container p-4 rounded-full shadow-lg hover:scale-105 transition-transform duration-300 flex items-center justify-center group whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}" rel="noopener noreferrer" target="_blank">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">chat</span>
<span class="absolute right-full mr-4 bg-surface-container px-4 py-2 rounded-lg font-label-sm text-label-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">Chat with us</span>
</a>
<!-- Hero Section -->
<header class="relative min-h-screen flex items-center justify-center pt-24 pb-section-gap px-margin-mobile md:px-margin-desktop overflow-hidden">
<!-- Ambient Background Image -->
<div class="absolute inset-0 z-0">
<img alt="Hero background" class="w-full h-full object-cover object-center opacity-40 scale-105 transform origin-center animate-[slowPan_30s_ease-in-out_infinite_alternate]" data-alt="A serene spa environment with soft, diffused morning sunlight filtering through sheer linen curtains. The scene focuses on a minimalist wooden massage table draped in pristine white cotton, surrounded by subtle indoor greenery like monstera plants. The lighting is high-key and airy, creating a calm, restorative atmosphere with warm ivory and stone tones. The overall aesthetic is sophisticated minimalism, inviting deep relaxation." src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEDJ9HQi7doEXtPG-LkOITALhjA1W49kt3jI0aldUDrzulwjGkb25JHsTPaSZO9Epc9r4Ktz25BD4mHXH0ELgypFXlQzBpbC863PBeBLUX9Lcb8tyiv1cjc6iPpO8T9-QR-g2CmHzYbA0aeQfUA7tsUPsz2XwH80vzm2P7U4QeGVX9Sw9HNAhiReDsWBfwoko20xjW-aR-fF8SZ1Gl3JB_OdXCdPnGK1yKUotombP-KxOgRuPzMWCGu4-wPk-IpYacr-3zpO5Wqqg')}"/>
<div class="absolute inset-0 bg-gradient-to-b from-surface/80 via-surface/40 to-surface"></div>
</div>
<div class="relative z-10 max-w-container-max mx-auto text-center flex flex-col items-center">
<span class="font-label-sm text-label-sm text-secondary tracking-widest uppercase mb-6 opacity-80">Welcome to</span>
<h1 class="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary mb-6 max-w-4xl mx-auto">${htmlEscape(salon.business_name)}</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">${htmlEscape(salon.hero_headline || salon.hero_subheadline || '')}</p>
<div class="flex flex-col sm:flex-row gap-4 items-center">
<a class="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary-container transition-all duration-300 w-full sm:w-auto text-center" href="/book-now/${salon.slug}">Discover Treatments</a>
<a class="border border-outline text-primary px-8 py-4 rounded-full font-label-sm text-label-sm hover:bg-surface-container hover:border-primary transition-all duration-300 w-full sm:w-auto text-center" href="#philosophy">Our Philosophy</a>
</div>
</div>
<!-- Scroll Indicator -->
<div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
<span class="font-label-sm text-label-sm text-on-surface-variant mb-2">Scroll</span>
<span class="material-symbols-outlined text-on-surface-variant">arrow_downward</span>
</div>
</header>
<!-- Philosophy Block -->
<section class="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface" id="philosophy">
<div class="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
<div class="order-2 md:order-1 relative h-[500px] md:h-[700px] rounded-2xl overflow-hidden group">
<img alt="Spa details" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Close up of a minimalist arrangement of smooth basalt massage stones resting on a highly textured, hand-woven linen towel in warm stone color. Next to the stones sits a delicate amber glass dropper bottle containing essential oils, accompanied by a single fresh eucalyptus sprig. The lighting is soft, natural, and slightly warm, emphasizing the tactile qualities of the natural materials. The mood is earthy, grounding, and deeply serene." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDE8-8c3CqhXT1u7YjYkN8MBXJ1qJGOXP8h0smsggxeThIBINsLVK43VrJU2dCv4oS8BxHyStFdbcpPxlemYNExVxum1Ktn5eZR4amkqxP7HS7N-hXUJaIuMhMuygel-BwFblN5L9uriU7Oowud0Bl1k_AhNYNV_BTxGjGLFKEukJBL_DeFzXlvU3CGlZu9MuLAsxup5tBNHRQasVACgxry_cTwcOLHt8tgwIxgeZnvJw4fjHiJrxOAehcop6jPK2a_OBurqIzA_Js')}"/>
<div class="absolute inset-0 border-[20px] border-surface mix-blend-overlay"></div>
</div>
<div class="order-1 md:order-2 md:pl-16 flex flex-col justify-center">
<span class="inline-flex items-center gap-2 font-label-sm text-label-sm text-secondary mb-6">
<span class="w-8 h-[1px] bg-secondary"></span>
                    The Art of Serenity
                </span>
<h2 class="font-headline-lg text-headline-md md:text-headline-lg text-primary mb-8">Sanctuary for the Senses</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-6">
                    We believe true wellness begins in a state of deep calm. Every element of our space, from the ambient acoustics to the tactile organic linens, is designed to reduce physiological stress and invite restoration.
                </p>
<p class="font-body-md text-body-md text-on-surface-variant/80 mb-10">
                    Our approach integrates ancient holistic practices with modern botanical science, guided by the principle that luxury is found in intentional simplicity and expert human touch.
                </p>
<a class="inline-flex items-center gap-2 font-label-sm text-label-sm text-primary hover:text-secondary transition-colors w-fit group" href="#philosophy">
                    Learn about our approach
                    <span class="material-symbols-outlined transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
</div>
</div>
</section>
<!-- Treatments Grid (Bento Style) -->
<section class="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low" id="treatments">
<div class="max-w-container-max mx-auto">
<div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
<div>
<h2 class="font-headline-lg text-headline-md md:text-headline-lg text-primary mb-4">Curated Treatments</h2>
<p class="font-body-md text-body-md text-on-surface-variant max-w-md">Select therapies designed to harmonize body and mind, utilizing pure botanical extracts.</p>
</div>
<a class="border border-outline text-primary px-6 py-3 rounded-full font-label-sm text-label-sm hover:bg-surface-container hover:border-primary transition-all duration-300 whitespace-nowrap" href="#treatments-full">View All Menu</a>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-unit h-auto md:h-[600px]">
<!-- Large Feature -->
<a class="md:col-span-2 md:row-span-2 relative rounded-xl overflow-hidden group block h-[400px] md:h-full" href="#">
<img alt="Massage therapy" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A serene scene of a person receiving a relaxing hot stone massage on their back. The lighting is dim and warm, with a soft focus on the smooth, dark stones contrasting with the skin. The surrounding environment is out of focus but hints at a luxurious, tranquil spa setting with neutral, earthy tones. The mood is deeply restorative and quiet." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4IXEV74mJ_XPuO6z4miAhnW5-DcsQTVjw-BggjqHeD-LB7mqTJ2lErLDKw9pnWinp2Tf_cfIfkjBt4ZjBS2TCIeWnPT6dwEzJPfkOgKHZmLU9dFlA2cooBdRNZCCuM1pfqNXse025Sgi4f3AgYFvFOi30lNYWIkHqqbWkuThciOaG4YIrkQEImUJrNdU2_FWFRRaT9C3n6NY_UwhHU5WNrIbWraN7biJfFU2gH89w0qaCOF7ZuXJjGdKu7FLekA0Egf2iZmSogi8')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-8 w-full">
<div class="inline-block px-3 py-1 bg-surface/20 backdrop-blur-md rounded-full text-on-primary font-label-sm text-label-sm mb-4 border border-surface/30">Signature</div>
<h3 class="font-headline-md text-headline-md text-on-primary mb-2">Holistic Body Harmony</h3>
<p class="font-body-md text-body-md text-on-primary/80 line-clamp-2">A 90-minute full-body reset combining deep tissue techniques with warm botanical compresses.</p>
</div>
</a>
<!-- Smaller Items -->
<a class="relative rounded-xl overflow-hidden group block h-[300px] md:h-auto" href="#">
<img alt="Facial treatment" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A high-end organic skincare flatlay. Several frosted glass bottles and small ceramic jars of creams and serums are neatly arranged on a clean, warm stone surface. A subtle shadow from a nearby botanical leaf falls across the arrangement. The lighting is bright, crisp, and high-key, emphasizing the pure, clean aesthetic of organic luxury." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDz2k0XFO5GG2Etosg6FrGPlwhlfQFIZTVIvhZY9Sh0qpK5Nn-AD1yn04EWMFqmlJMKupRKnqZ4Vikoz6Ir7hLeIylhPiNazCe3te-hHKL6olzUH5YqzQoq074ZIyomJCU58mI9rnhRClcsWeEEVWS1CkXhh8vDt35KxczCCTHZWddyIdAP0II2XhzdYcUJaMn1CVKJgEQYHpt5XD5dworNHdTyhkHpDzvyIdBj0p8cUIFvv80YbIlGEWtKnUkxwuf-31_VBwIU-IU')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-6 w-full">
<h3 class="font-headline-md text-[24px] text-on-primary mb-1">Botanical Facials</h3>
<p class="font-body-md text-[14px] text-on-primary/80">Tailored organic nourishment.</p>
</div>
</a>
<a class="relative rounded-xl overflow-hidden group block h-[300px] md:h-auto bg-tertiary-fixed flex items-center justify-center p-8 text-center" href="#">
<div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(circle at 2px 2px, #0d241a 1px, transparent 0); background-size: 24px 24px;"></div>
<div class="relative z-10 flex flex-col items-center">
<span class="material-symbols-outlined text-[48px] text-primary mb-4" style="font-variation-settings: 'wght' 200;">self_improvement</span>
<h3 class="font-headline-md text-[24px] text-primary mb-2">Mindful Retreats</h3>
<p class="font-body-md text-[14px] text-on-surface-variant">Half-day immersive experiences combining therapy and meditation.</p>
<span class="mt-6 font-label-sm text-label-sm text-secondary flex items-center gap-1 group-hover:gap-2 transition-all">Explore <span class="material-symbols-outlined text-[16px]">arrow_forward</span></span>
</div>
</a>
</div>
</div>
</section>
<!-- Wellness Benefits Strip -->
<section class="py-16 bg-primary text-on-primary border-y border-outline/20">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop overflow-hidden">
<div class="flex flex-wrap md:flex-nowrap justify-center md:justify-between items-center gap-8 md:gap-4 text-center">
<div class="flex flex-col items-center gap-3 w-full sm:w-[45%] md:w-auto">
<span class="material-symbols-outlined text-[32px] text-secondary-fixed" style="font-variation-settings: 'wght' 200;">spa</span>
<h4 class="font-label-sm text-label-sm tracking-wider uppercase text-on-primary">Holistic Healing</h4>
</div>
<div class="hidden md:block w-px h-12 bg-on-primary/20"></div>
<div class="flex flex-col items-center gap-3 w-full sm:w-[45%] md:w-auto">
<span class="material-symbols-outlined text-[32px] text-secondary-fixed" style="font-variation-settings: 'wght' 200;">psychiatry</span>
<h4 class="font-label-sm text-label-sm tracking-wider uppercase text-on-primary">Expert Therapists</h4>
</div>
<div class="hidden md:block w-px h-12 bg-on-primary/20"></div>
<div class="flex flex-col items-center gap-3 w-full sm:w-[45%] md:w-auto">
<span class="material-symbols-outlined text-[32px] text-secondary-fixed" style="font-variation-settings: 'wght' 200;">local_florist</span>
<h4 class="font-label-sm text-label-sm tracking-wider uppercase text-on-primary">Organic Botanicals</h4>
</div>
<div class="hidden md:block w-px h-12 bg-on-primary/20"></div>
<div class="flex flex-col items-center gap-3 w-full sm:w-[45%] md:w-auto">
<span class="material-symbols-outlined text-[32px] text-secondary-fixed" style="font-variation-settings: 'wght' 200;">schedule</span>
<h4 class="font-label-sm text-label-sm tracking-wider uppercase text-on-primary">Unhurried Pace</h4>
</div>
</div>
</div>
</section>
<!-- Testimonial Section -->
<section id="gallery" class="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface relative overflow-hidden">
<!-- Decorative element -->
<div class="absolute top-0 right-0 w-1/3 h-full bg-surface-container-low -skew-x-12 transform origin-top right-[-10%] opacity-50 z-0"></div>
<div class="max-w-4xl mx-auto text-center relative z-10">
<span class="material-symbols-outlined text-[48px] text-tertiary-fixed-dim mb-8" style="font-variation-settings: 'FILL' 1;">format_quote</span>
<blockquote class="font-headline-md text-[24px] md:text-headline-md text-primary mb-10 leading-relaxed">
                "An absolute sanctuary in the middle of the city. The moment you walk through the doors, you feel your shoulders drop. The therapists are incredibly intuitive, and the atmosphere is pure, unadulterated calm."
            </blockquote>
<div class="flex flex-col items-center">
<div class="w-16 h-16 rounded-full bg-surface-container-high mb-4 flex items-center justify-center overflow-hidden">
<span class="material-symbols-outlined text-outline">person</span>
</div>
<cite class="font-label-sm text-label-sm text-secondary not-italic uppercase tracking-widest">${htmlEscape(salon.testimonial_1 || salon.faq_1 || 'Absolutely loved my experience!')}</cite>
<span class="font-body-md text-[14px] text-on-surface-variant mt-1">Verified Client</span>
</div>
</div>
</section>
<!-- Gift CTA Section -->
<section class="py-section-gap px-margin-mobile md:px-margin-desktop bg-tertiary-fixed">
<div class="max-w-container-max mx-auto rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(13,36,26,0.05)] bg-surface relative flex flex-col md:flex-row">
<div class="w-full md:w-1/2 p-10 md:p-20 flex flex-col justify-center">
<span class="font-label-sm text-label-sm text-secondary mb-4 uppercase tracking-widest">Share the Calm</span>
<h2 class="font-headline-lg text-headline-md md:text-headline-lg text-primary mb-6">Gift a Treatment</h2>
<p class="font-body-md text-body-md text-on-surface-variant mb-8">
                    Give the gift of restoration. Our beautifully packaged physical vouchers or instant digital certificates provide access to any of our holistic therapies.
                </p>
<div class="flex flex-col sm:flex-row gap-4">
<button class="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm text-label-sm hover:bg-primary-container transition-all text-center">Purchase E-Gift</button>
<button class="border border-outline text-primary px-8 py-4 rounded-full font-label-sm text-label-sm hover:bg-surface-container transition-all text-center">Physical Voucher</button>
</div>
</div>
<div class="w-full md:w-1/2 h-[400px] md:h-auto relative">
<img alt="Gift packaging" class="absolute inset-0 w-full h-full object-cover" data-alt="A beautifully wrapped luxury gift box sitting on a textured stone surface. The box is made of thick, matte ivory paper, tied perfectly with a deep forest green velvet ribbon. Beside it lies a single sprig of dried lavender. The lighting is soft and moody, creating gentle shadows that emphasize the high-quality textures of the paper and velvet. The overall feel is premium, thoughtful, and serene." src="${getGalleryImg(salon, 2, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSIMb96RvpRL79uY8ZsW_mEv7y9FiNFYbjvrpMH8ist9UQRSW4PQtb85NixOQnd2ldVxbxR43_GoIq5OdKyQNgZdLAGkDJJHFIhKyAke-GkfvwXzWkH8pmAkyxRk4rRQgKazXOePHMngFGS5-YS7fCzYTc3jK22hAIxR8bjARfpwPe7sJlQHcSEh_UHKCavjWiwlC9dBxzkYOcobRvBWDQokJRghpaaft6SBZ7PIn4XMuOy9tk4VbWFVqXtP1CBDyOThW57cMUDvA')}"/>
</div>
</div>
</section>
<!-- Footer Component -->
<footer id="contact" class="w-full py-section-gap bg-surface-container dark:bg-surface-container-low text-on-surface border-t border-outline-variant/20">
<div class="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
<!-- Brand & Copyright -->
<div class="col-span-1 md:col-span-1 flex flex-col">
<a class="flex items-center gap-2 font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim mb-4 tracking-tighter" href="#">
      ${buildLogoBlock(salon, 'sm')}
      <span>${htmlEscape(salon.business_name)}</span>
    </a>
<p class="font-body-md text-body-md text-on-surface-variant mb-6">Designed for Sophisticated Serenity.</p>
<div class="mt-auto pt-8">
<p class="font-label-sm text-label-sm text-on-surface-variant opacity-70">© ${new Date().getFullYear()} ${htmlEscape(salon.business_name)}.</p>
</div>
</div>
<!-- Links -->
<div class="col-span-1 flex flex-col gap-4">
<h4 class="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Explore</h4>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300" href="#">Treatments</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300" href="#">Gift Vouchers</a>
${salon.instagram_url ? `<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">Instagram</a>` : ''}
${salon.facebook_url ? `<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">Facebook</a>` : ''}
</div>
<!-- Contact -->
<div class="col-span-1 flex flex-col gap-4">
<h4 class="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Contact</h4>
<address class="not-italic font-body-md text-body-md text-on-surface-variant flex flex-col gap-2">
<p>${htmlEscape(salon.address || 'Address coming soon')}</p>
${salon.email ? `<p class="mt-2 text-primary font-semibold">${htmlEscape(salon.email)}</p>` : ''}
${salon.phone_primary ? `<p>${htmlEscape(salon.phone_primary)}</p>` : ''}
</address>
</div>
<!-- Newsletter -->
<div class="col-span-1 flex flex-col gap-4">
<h4 class="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-2">Journal</h4>
<p class="font-body-md text-body-md text-on-surface-variant mb-2">Subscribe to our notes on wellness, slow living, and seasonal treatments.</p>
<form class="flex flex-col gap-3 mt-2">
<div class="relative w-full border-b border-outline hover:border-secondary transition-colors group">
<input class="w-full bg-transparent border-none p-0 pb-2 focus:ring-0 text-body-md placeholder-on-surface-variant/50 focus:outline-none" placeholder="Email Address" required="" type="email"/>
</div>
<button class="self-start mt-2 font-label-sm text-label-sm text-secondary hover:text-primary transition-colors flex items-center gap-2 group" type="submit">
                        Subscribe
                        <span class="material-symbols-outlined text-[16px] transform group-hover:translate-x-1 transition-transform">east</span>
</button>
</form>
</div>
</div>
</footer>
<!-- Simple JS for Sticky Nav Shadow on scroll -->
<script>
        document.addEventListener('DOMContentLoaded', () => {
            const nav = document.getElementById('main-nav');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    nav.classList.add('shadow-[0_4px_30px_rgba(0,0,0,0.05)]');
                    nav.classList.replace('py-4', 'py-2');
                } else {
                    nav.classList.remove('shadow-[0_4px_30px_rgba(0,0,0,0.05)]');
                    nav.classList.replace('py-2', 'py-4');
                }
            });
        });
    </script>
</body></html>`;
}
