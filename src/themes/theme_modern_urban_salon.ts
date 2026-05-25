/**
 * SalonGrowth D1 Worker — Theme Template: theme_modern_urban_salon
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderModernUrbanSalon(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Editorial Homepage</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Playfair+Display:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-tertiary-container": "#503d00",
                      "inverse-surface": "#322f35",
                      "error-container": "#ffdad6",
                      "background": "#fdf7ff",
                      "inverse-primary": "#cfbcff",
                      "tertiary-container": "#c9a74d",
                      "tertiary": "#765b00",
                      "surface-container-high": "#ece6ee",
                      "primary-fixed-dim": "#cfbcff",
                      "on-surface": "#1d1b20",
                      "surface-bright": "#fdf7ff",
                      "on-primary-fixed": "#22005d",
                      "on-secondary": "#ffffff",
                      "on-secondary-container": "#645a7d",
                      "tertiary-fixed": "#ffdf93",
                      "surface-container-highest": "#e6e0e9",
                      "on-tertiary-fixed-variant": "#594400",
                      "primary": "${salon.primary_color || '#4f378a'}",
                      "on-primary-fixed-variant": "#4f378a",
                      "surface-dim": "#ded8e0",
                      "inverse-on-surface": "#f5eff7",
                      "secondary-fixed": "#e9ddff",
                      "on-error": "#ffffff",
                      "on-primary-container": "#e0d2ff",
                      "on-surface-variant": "#494551",
                      "on-secondary-fixed-variant": "#4b4263",
                      "tertiary-fixed-dim": "#e7c365",
                      "on-tertiary": "#ffffff",
                      "secondary-fixed-dim": "#cdc0e9",
                      "surface-container": "#f2ecf4",
                      "on-secondary-fixed": "#1f1635",
                      "surface-container-lowest": "#ffffff",
                      "surface-tint": "#6750a4",
                      "primary-container": "#6750a4",
                      "secondary": "${salon.secondary_color || '#63597c'}",
                      "error": "#ba1a1a",
                      "outline": "#7a7582",
                      "surface-container-low": "#f8f2fa",
                      "on-primary": "#ffffff",
                      "primary-fixed": "#e9ddff",
                      "on-tertiary-fixed": "#241a00",
                      "on-background": "#1d1b20",
                      "secondary-container": "#e1d4fd",
                      "on-error-container": "#93000a",
                      "surface-variant": "#e6e0e9",
                      "surface": "#fdf7ff",
                      "outline-variant": "#cbc4d2"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "gutter": "32px",
                      "container-max": "1440px",
                      "margin-desktop": "80px",
                      "margin-mobile": "20px",
                      "unit": "8px",
                      "margin-tablet": "40px"
              },
              "fontFamily": {
                      "headline-md": [
                              "Playfair Display"
                      ],
                      "headline-display": [
                              "Playfair Display"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "headline-lg": [
                              "Playfair Display"
                      ],
                      "body-md": [
                              "Inter"
                      ],
                      "button": [
                              "Inter"
                      ],
                      "headline-lg-mobile": [
                              "Playfair Display"
                      ],
                      "label-caps": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "headline-md": [
                              "32px",
                              {
                                      "lineHeight": "1.3",
                                      "fontWeight": "600"
                              }
                      ],
                      "headline-display": [
                              "72px",
                              {
                                      "lineHeight": "1.1",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-lg": [
                              "18px",
                              {
                                      "lineHeight": "1.6",
                                      "fontWeight": "400"
                              }
                      ],
                      "headline-lg": [
                              "48px",
                              {
                                      "lineHeight": "1.2",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-md": [
                              "16px",
                              {
                                      "lineHeight": "1.5",
                                      "fontWeight": "400"
                              }
                      ],
                      "button": [
                              "14px",
                              {
                                      "lineHeight": "1",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "headline-lg-mobile": [
                              "36px",
                              {
                                      "lineHeight": "1.2",
                                      "fontWeight": "700"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "1",
                                      "letterSpacing": "0.1em",
                                      "fontWeight": "600"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
        .material-symbols-outlined {
          font-variation-settings:
          'FILL' 0,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        .material-symbols-outlined[style*="'FILL' 1"] {
          font-variation-settings:
          'FILL' 1,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
      </style>
</head>
<body class="bg-surface text-on-surface font-body-md antialiased selection:bg-primary selection:text-on-primary pb-[100px] md:pb-0">
<!-- TopNavBar (Web) -->
<nav class="hidden md:flex fixed top-0 w-full z-50 flex justify-between items-center px-margin-desktop h-20 max-w-container-max mx-auto bg-background/80 dark:bg-inverse-surface/80 backdrop-blur-md border-b border-outline-variant dark:border-outline">
<a class="flex items-center gap-3 text-headline-md font-headline-md font-bold uppercase tracking-tighter text-on-surface dark:text-inverse-on-surface" href="#">
            ${buildLogoBlock(salon, 'sm')}
            <span>${htmlEscape(salon.business_name)}</span>
        </a>
<div class="flex items-center gap-gutter">
<a class="text-label-caps font-label-caps text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary pb-1 scale-95 opacity-80" href="#">Home</a>
<a class="text-label-caps font-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#services">Services</a>
<a class="text-label-caps font-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#gallery">Portfolio</a>
<a class="text-label-caps font-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#about">Team</a>
<a class="text-label-caps font-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#contact">Contact</a>
</div>
<div class="flex items-center gap-4">
<button class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-on-surface hover:text-white dark:hover:bg-inverse-primary dark:hover:text-primary transition-all duration-300">
<span class="material-symbols-outlined" data-icon="public">public</span>
</button>
<a class="bg-primary text-on-primary px-6 py-3 font-button text-button uppercase hover:bg-on-surface transition-colors flex items-center justify-center" href="/book-now/${salon.slug}">Book Now</a>
</div>
</nav>
<!-- Mobile Header Fallback (Minimal) -->
<div class="md:hidden flex justify-between items-center p-margin-mobile border-b border-outline-variant bg-surface sticky top-0 z-40">
<a class="flex items-center gap-2 text-headline-md font-headline-md font-bold uppercase tracking-tighter text-on-surface" href="#">
            ${buildLogoBlock(salon, 'sm')}
            <span>${htmlEscape(salon.business_name)}</span>
        </a>
<a class="bg-primary text-on-primary px-4 py-2 font-button text-button uppercase" href="/book-now/${salon.slug}">Book</a>
</div>
<main class="w-full">
<!-- Hero Section -->
<section id="home" class="relative w-full h-[870px] flex items-center justify-center bg-surface-container overflow-hidden">
<div class="absolute inset-0 z-0">
<img alt="Editorial hero image" class="w-full h-full object-cover opacity-90 object-center" src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1h6utg6RY9JoLjrXZnNAQvlW2cH2dK3xBlDec7IROyF7t_05U0upuGqssl7ZSPVhCDuYJcbMZSba0gzvOdkht9jrzfj7aii8iCF0Ah-yTGhdmVFBMQlqmz-gy_eNHOfhQY3jvDx4IsIysciyjVpoFxbAHgPeg36GCN0cjVKTYkJeMMgrVyV71pddaGA-m16FCE7MtCCbWZUEc6ofSJgKySHuO3-KKZoD1iJe07GdTstE0u8zXsT8h6-IsvusQ6y7xUqfAKwK5x-g')}"/>
<div class="absolute inset-0 bg-black/20"></div>
</div>
<div class="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center">
<h1 class="font-headline-display text-headline-display text-white mb-6 uppercase drop-shadow-lg">${htmlEscape(salon.business_name)}</h1>
<p class="font-body-lg text-body-lg text-white/90 mb-10 max-w-2xl font-light tracking-wide">${htmlEscape(salon.hero_headline || salon.hero_subheadline || '')}</p>
<button class="bg-white text-on-surface px-8 py-4 font-button text-button uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300 border border-white">Experience Excellence</button>
</div>
</section>
<!-- Services Teaser -->
<section id="services" class="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
<div class="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-outline-variant pb-8">
<div>
<span class="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-4 block">Our Expertise</span>
<h2 class="font-headline-lg text-headline-lg md:text-headline-lg">Curated Services</h2>
</div>
<a class="hidden md:inline-flex items-center gap-2 font-button text-button uppercase hover:text-primary transition-colors mt-4 md:mt-0" href="#">
                    View All Services <span class="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</a>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
<!-- Service Card 1 -->
<div class="group cursor-pointer border border-outline-variant p-6 hover:border-primary transition-colors flex flex-col h-full bg-surface-container-lowest">
<div class="mb-8 overflow-hidden aspect-[4/5] bg-surface-variant">
<img alt="Haircut service" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Close up of a stylized modern haircut in a high-end salon setting. Crisp studio lighting highlighting the texture of the hair. Minimalist background in soft neutral tones. Sleek and high fashion aesthetic." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwqRkiDFWDIbJNLN4XaeiPGarhfmPEjxCp15VSM78n29Xo3y0ZREDswwUBMxIwIiOInTNhf7qh4MBv9M5iDhO7LDAJk7Y3Ma2pgohUK-vIhdVCkxyjZ345dEvABtTI1j94TZRhxaMh2jUz98kS6ltfauuJ_rC8MwHftewquDNCqXmGyJzeD8rwv6XSJqYtoT1BAA45jW9XEaBXcFGVO5Y6NIV5wVcUl8SOGpi-Ursf5oAO8oNHdz4iCvoi2V_QxO7qBgYAmDXF33U')}"/>
</div>
<h3 class="font-headline-md text-headline-md mb-2">Precision Cut</h3>
<p class="font-body-md text-body-md text-on-surface-variant flex-grow">Bespoke cutting techniques tailored to your bone structure and personal aesthetic.</p>
<div class="mt-6 flex justify-between items-center border-t border-outline-variant pt-4">
<span class="font-body-lg text-body-lg">From $85</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary" data-icon="north_east">north_east</span>
</div>
</div>
<!-- Service Card 2 -->
<div class="group cursor-pointer border border-outline-variant p-6 hover:border-primary transition-colors flex flex-col h-full bg-surface-container-lowest md:-mt-12">
<div class="mb-8 overflow-hidden aspect-[4/5] bg-surface-variant">
<img alt="Color service" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Professional hair coloring process shown in a bright minimalist salon. Vivid warm hair color tones contrasting with clean white and silver salon equipment. Editorial photography style." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPH2ISlbubF-2JGJ4Q31yAMD2YlLgdK9ItW-K5KFedZ8UIrNmVttGj01D4v53gODYqsjNkVR42FioEnvbtHvtjY8O5z_EoQ7i6W3xcwxBWd9RptfpjVSzSSMxoi7itIKetg9rjgg6aHvO3xb1fEqvU1bUaY7mAXLeLw4oDhirO-JJEV2R4o_rJP2KAguIL2dM0K2sRnKDlPABRQoK4aT6FWlHYEnx8miv3YHJBpLdAs7Z1zIFY2b9N2LOXfM_bvSwTz8K33E-cG2o')}"/>
</div>
<h3 class="font-headline-md text-headline-md mb-2">Color Alchemy</h3>
<p class="font-body-md text-body-md text-on-surface-variant flex-grow">Advanced color theory applied to create dimensional, vibrant, and lasting results.</p>
<div class="mt-6 flex justify-between items-center border-t border-outline-variant pt-4">
<span class="font-body-lg text-body-lg">From $120</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary" data-icon="north_east">north_east</span>
</div>
</div>
<!-- Service Card 3 -->
<div class="group cursor-pointer border border-outline-variant p-6 hover:border-primary transition-colors flex flex-col h-full bg-surface-container-lowest">
<div class="mb-8 overflow-hidden aspect-[4/5] bg-surface-variant">
<img alt="Treatment service" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Luxurious hair treatment application in a serene minimalist space. Soft natural light hitting healthy shiny hair. Elegant aesthetic with focus on texture and care." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD7ATxSvys5jJME_yQuYjyZGG33AM8VRa0i32Xod19Jrhp_I26LCrCCbSTOdgGfHDC8GhfXznFrt-FjvZwFMnxwLL9_JWgTIFxzKCzhmfF9OZ5GT-XN_OmttZSBKQ-jyb0OLnwsy-csWlhyIfSdBIBumIJk8eC1qgUWx-LACOi7Xfvw8SummenJHcUdA9bWAnvtVoouF8YANhT5gBLuqdXzyEUC7FWHGd0Htd-gJXB8u0_dtMk-KilEWpnFvW9zsxKPUKiqJu-snM')}"/>
</div>
<h3 class="font-headline-md text-headline-md mb-2">Restorative Care</h3>
<p class="font-body-md text-body-md text-on-surface-variant flex-grow">Deeply nourishing treatments to rebuild structural integrity and enhance natural shine.</p>
<div class="mt-6 flex justify-between items-center border-t border-outline-variant pt-4">
<span class="font-body-lg text-body-lg">From $65</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary" data-icon="north_east">north_east</span>
</div>
</div>
</div>
</section>
<!-- Featured Stylist -->
<section id="about" class="bg-surface-container-low py-24">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
<div class="order-2 md:order-1 relative">
<div class="aspect-[3/4] bg-surface-variant w-full max-w-md mx-auto md:ml-0 overflow-hidden relative">
<img alt="Lead Stylist" class="w-full h-full object-cover" data-alt="Editorial portrait of a lead hairstylist in a modern salon environment. Dressed in minimalist black clothing. High contrast black and white or muted color palette. Professional, confident, and stylish mood." src="${getGalleryImg(salon, 2, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyEoNDVkW-In3pmIysTUcIKw45w1km-tyFN4Y0OSxEsWjPKA5eZzfF1wxSssQngncxC-Jmv3eOs9776yQTOqVjJlx-TA9E_lSHdwjkt_dgF1XmuY_IVgAhEeTtXMhLfVbqSrhOpJBFF9tw314XiP_u6hZMgrNYWQMu-LEFe0A9iV6BVQNeuZSTX35GApPLa3aqT-gG3kU7DNriE3ncpWXFeKZIZyTIKk6w22ZCC2h3tM1_RLvbyFpXc2IEPDBmHO0bt_-oJ91p7Is')}"/>
<div class="absolute inset-0 border border-on-surface m-4 pointer-events-none"></div>
</div>
</div>
<div class="order-1 md:order-2">
<span class="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-4 block">Master Stylist</span>
<h2 class="font-headline-display text-headline-display md:text-headline-display mb-6">Meet Elena.</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-xl">
                            With over a decade of international experience, Elena brings an architectural approach to hair design. Her philosophy centers on creating effortless, lived-in styles that evolve beautifully over time.
                        </p>
<div class="flex flex-wrap gap-2 mb-8">
<span class="border border-outline px-3 py-1 font-label-caps text-label-caps uppercase">Balayage Specialist</span>
<span class="border border-outline px-3 py-1 font-label-caps text-label-caps uppercase">Editorial Styling</span>
<span class="border border-outline px-3 py-1 font-label-caps text-label-caps uppercase">Precision Cutting</span>
</div>
<a class="bg-on-surface text-on-primary px-8 py-4 font-button text-button uppercase tracking-widest hover:bg-primary transition-colors flex items-center justify-center" href="/book-now/${salon.slug}">Book with Elena</a>
</div>
</div>
</div>
</section>
<!-- Testimonials -->
<section class="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto border-t border-outline-variant">
<div class="text-center mb-16">
<h2 class="font-headline-lg text-headline-lg md:text-headline-lg">Client Experiences</h2>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter divide-y md:divide-y-0 md:divide-x divide-outline-variant">
<div class="p-8 md:p-12 flex flex-col justify-center text-center">
<span class="material-symbols-outlined text-primary mb-6 text-4xl" data-icon="format_quote" data-weight="fill">format_quote</span>
<p class="font-body-lg text-body-lg italic mb-6">"${htmlEscape(salon.testimonial_1 || salon.faq_1 || 'Absolutely loved my experience!')}"</p>
<span class="font-label-caps text-label-caps uppercase tracking-widest">- Sarah M.</span>
</div>
<div class="p-8 md:p-12 flex flex-col justify-center text-center">
<span class="material-symbols-outlined text-primary mb-6 text-4xl" data-icon="format_quote" data-weight="fill">format_quote</span>
<p class="font-body-lg text-body-lg italic mb-6">"${htmlEscape(salon.testimonial_2 || salon.faq_2 || 'Highly recommended salon!')}"</p>
<span class="font-label-caps text-label-caps uppercase tracking-widest">- James L.</span>
</div>
<div class="p-8 md:p-12 flex flex-col justify-center text-center">
<span class="material-symbols-outlined text-primary mb-6 text-4xl" data-icon="format_quote" data-weight="fill">format_quote</span>
<p class="font-body-lg text-body-lg italic mb-6">"${htmlEscape(salon.testimonial_3 || salon.faq_3 || 'Professional work and friendly staff.')}"</p>
<span class="font-label-caps text-label-caps uppercase tracking-widest">- Emily R.</span>
</div>
</div>
</section>
<!-- Portfolio Teaser -->
<section id="gallery" class="py-24 bg-surface-container-highest">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div class="flex justify-between items-end mb-12">
<h2 class="font-headline-lg text-headline-lg md:text-headline-lg">Latest Work</h2>
<a class="hidden md:inline-flex items-center gap-2 font-button text-button uppercase hover:text-primary transition-colors" href="#">
                        Full Portfolio <span class="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</a>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
<div class="aspect-square bg-surface-variant overflow-hidden group">
<img alt="Portfolio 1" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" data-alt="High fashion editorial shot of a sleek bob haircut. Studio lighting, dark background, emphasizing the sharp lines of the cut. Minimalist and stark aesthetic." src="${getGalleryImg(salon, 3, 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_nkF-beZV-nKTS2-LP5riiMwf_fwwDH71eoiJ6ntwhgMVV-qaSd4du0MTgrYXbYQvN0kMjsuMphmIXw_PAzFcGbhnMAKZB4iGxTUhYr9kC_jGGCovpf_RPlvFzAFQ405d_V1WyoYyQPgprf_j1RVJzPHfkneRp-CALc4gzg-qiV_pc6vBu5qbV37XeoeWVL8pBYzSf5QZ2mWb4tGOdZmoYWhYKJOKVUNrH9mUgaYeAA6vu4930AKQ5kyivtyPrE3pTcrz0RnGTdE')}"/>
</div>
<div class="aspect-square bg-surface-variant overflow-hidden group">
<img alt="Portfolio 2" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" data-alt="Close up of intricate braided hairstyle or complex updo. Soft natural lighting in a bright, modern setting. Detailed and textured visual approach." src="${getGalleryImg(salon, 4, 'https://lh3.googleusercontent.com/aida-public/AB6AXuC31BNU2_dJVen6qFoLCowedzvXZ9sc7Gv4cL0WfgKnOgwFMJoy1MK91c5qU6rEMqN1Sj7mLM_DPXa7z7OIFV1X6NMsRfk8-v7DXg-OkaIjqYyB9lagl5tjeSf6xkSDfi_exEvi-awT8vFcwRlopHedE0hsrqtMw3nNZxOijFpj-yw5FhSl0cNwNLW2gkNXH62LqqbzhdUxKsC72EmEl0VCz8uUmnoH1m73S2BjNr93y8Oa6acUoFAKvkijbIp8hJrKk2IPzXco850')}"/>
</div>
<div class="aspect-square bg-surface-variant overflow-hidden group">
<img alt="Portfolio 3" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" data-alt="Vibrant, dimensional hair color showcased on long flowing hair. Movement captured in the shot. Editorial fashion photography style with a focus on color depth." src="${getGalleryImg(salon, 5, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDg3-GFxe0l43JysiKZpsMAKAwrswCVQHXlklW6-rulnq1iID-81UVrBQ6Z2-k0mGcdDoToqKKoZhRZuRPF9lFomzdGVh_VbdkyERe-w4iaXKoS0zUQSPZJb5qDiJbOzAHTOLjzidfT7Wv98xVkkDr_0l_SDekzBAGe8RPDQKW-BBFaKZHAXw3v2xPPDJ7uYuZu4k98xULG1YebBmFE98rFn06YSg_gxRuL-AIxH3jyp_gnFnK4NSSMkY5K38I7owfct9bJHXYFSxk')}"/>
</div>
</div>
<div class="mt-8 text-center md:hidden">
<a class="inline-flex items-center gap-2 font-button text-button uppercase hover:text-primary transition-colors border-b border-on-surface pb-1" href="#">
                        Full Portfolio
                    </a>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-surface dark:bg-inverse-surface w-full py-margin-desktop px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto border-t border-outline-variant dark:border-outline">
<div class="md:col-span-1">
<h3 class="flex items-center gap-2 text-headline-lg font-headline-lg font-bold uppercase mb-6">
      ${buildLogoBlock(salon, 'sm')}
      <span>${htmlEscape(salon.business_name)}</span>
    </h3>
<p class="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant mb-4">© 2024 ${htmlEscape(salon.business_name)}. All Rights Reserved.</p>
</div>
<div class="flex flex-col gap-4">
<span class="font-label-caps text-label-caps uppercase tracking-widest mb-2 text-on-surface-variant">Location</span>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary underline underline-offset-4 transition-opacity duration-200 text-body-md font-body-md" href="#">${htmlEscape(salon.address || '')}, ${htmlEscape(salon.city || '')}</a>
</div>
<div class="flex flex-col gap-4">
<span class="font-label-caps text-label-caps uppercase tracking-widest mb-2 text-on-surface-variant">Contact</span>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary underline underline-offset-4 transition-opacity duration-200 text-body-md font-body-md" href="tel:${htmlEscape(salon.phone_primary || '')}">${htmlEscape(salon.phone_primary || '')}</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary underline underline-offset-4 transition-opacity duration-200 text-body-md font-body-md" href="mailto:${htmlEscape(salon.email || '')}">${htmlEscape(salon.email || '')}</a>
</div>
<div class="flex flex-col gap-4">
<span class="font-label-caps text-label-caps uppercase tracking-widest mb-2 text-on-surface-variant">Hours &amp; Social</span>
<span class="text-on-surface-variant dark:text-surface-variant text-body-md font-body-md block mb-2">${htmlEscape(salon.hours || 'Mon - Sat: 9:00 AM - 7:00 PM | Sun: Closed')}</span>
<div class="flex gap-4">
${salon.instagram_url ? `<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary underline underline-offset-4 transition-opacity duration-200 text-body-md font-body-md" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">Instagram</a>` : ''}
${salon.facebook_url ? `<a class="text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-inverse-primary underline underline-offset-4 transition-opacity duration-200 text-body-md font-body-md" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">Facebook</a>` : ''}
</div>
</div>
</footer>
<!-- BottomNavBar (Mobile) -->
<div class="md:hidden fixed bottom-0 left-0 w-full z-40 flex justify-center items-center py-4 px-margin-mobile bg-on-surface dark:bg-surface-container-highest border-t border-outline dark:border-outline-variant shadow-2xl">
<a class="flex flex-row items-center gap-4 bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container px-8 py-3 uppercase text-label-caps font-label-caps hover:bg-primary-fixed-dim transition-colors duration-300 translate-y-0.5" href="/book-now/${salon.slug}">
<span class="material-symbols-outlined" data-icon="chat">chat</span>
            Book Your Transformation
        </a>
</div>
<!-- Sticky WhatsApp FAB (Desktop) -->
<a aria-label="Chat on WhatsApp" class="hidden md:flex fixed bottom-8 right-8 z-50 bg-green-500 text-white w-14 h-14 rounded-full items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}" rel="noopener" target="_blank">
<svg class="w-8 h-8 fill-current" viewbox="0 0 24 24">
<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
</svg>
</a>
</body></html>`;
}
