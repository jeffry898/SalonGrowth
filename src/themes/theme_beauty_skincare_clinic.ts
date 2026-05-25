/**
 * SalonGrowth D1 Worker — Theme Template: theme_beauty_skincare_clinic
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderBeautySkincareClinic(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Clinical Precision meets Luxury Care</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&amp;family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary": "#2b2525",
                        "surface-variant": "#e4e2e3",
                        "on-background": "#1b1c1d",
                        "error": "#ba1a1a",
                        "inverse-surface": "#303032",
                        "surface-dim": "#dbd9db",
                        "on-secondary-container": "#5c645f",
                        "primary-container": "#2c3e50",
                        "outline": "#74777d",
                        "surface-container": "#efedef",
                        "background": "#fbf9fa",
                        "secondary-fixed": "#dce4de",
                        "surface": "#fbf9fa",
                        "secondary": "${salon.secondary_color || '#58605b'}",
                        "secondary-fixed-dim": "#c0c8c2",
                        "on-primary-fixed-variant": "#36485b",
                        "error-container": "#ffdad6",
                        "tertiary-container": "#413b3a",
                        "surface-container-lowest": "#ffffff",
                        "on-secondary-fixed": "#161d19",
                        "on-surface-variant": "#43474c",
                        "on-error": "#ffffff",
                        "surface-container-low": "#f5f3f4",
                        "on-tertiary": "#ffffff",
                        "on-error-container": "#93000a",
                        "primary-fixed-dim": "#b5c8df",
                        "on-primary-fixed": "#091d2e",
                        "on-surface": "#1b1c1d",
                        "outline-variant": "#c4c6cd",
                        "primary": "${salon.primary_color || '#162839'}",
                        "on-secondary-fixed-variant": "#414944",
                        "primary-fixed": "#d1e4fb",
                        "on-primary-container": "#96a9be",
                        "tertiary-fixed": "#ebe0de",
                        "on-primary": "#ffffff",
                        "inverse-primary": "#b5c8df",
                        "secondary-container": "#dae2db",
                        "on-secondary": "#ffffff",
                        "surface-tint": "#4e6073",
                        "on-tertiary-container": "#aea5a3",
                        "tertiary-fixed-dim": "#cec4c3",
                        "surface-bright": "#fbf9fa",
                        "surface-container-highest": "#e4e2e3",
                        "inverse-on-surface": "#f2f0f2",
                        "on-tertiary-fixed": "#1f1a1a",
                        "on-tertiary-fixed-variant": "#4c4544",
                        "surface-container-high": "#e9e8e9"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "section-gap": "80px",
                        "margin-desktop": "48px",
                        "container-max": "1200px",
                        "margin-mobile": "16px",
                        "gutter": "24px"
                    },
                    "fontFamily": {
                        "display-lg": ["Playfair Display"],
                        "headline-sm": ["Playfair Display"],
                        "title-lg": ["Plus Jakarta Sans"],
                        "label-md": ["Plus Jakarta Sans"],
                        "caption": ["Plus Jakarta Sans"],
                        "headline-md": ["Playfair Display"],
                        "body-lg": ["Plus Jakarta Sans"],
                        "display-lg-mobile": ["Playfair Display"],
                        "body-md": ["Plus Jakarta Sans"]
                    },
                    "fontSize": {
                        "display-lg": ["48px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "600" }],
                        "headline-sm": ["24px", { "lineHeight": "1.4", "fontWeight": "500" }],
                        "title-lg": ["20px", { "lineHeight": "1.5", "fontWeight": "600" }],
                        "label-md": ["14px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "caption": ["12px", { "lineHeight": "1.4", "fontWeight": "400" }],
                        "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "500" }],
                        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "display-lg-mobile": ["36px", { "lineHeight": "1.2", "fontWeight": "600" }],
                        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .clinical-shadow { box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04); }
        .clinical-border { border: 1px solid #EAEAEA; }
        html { scroll-behavior: smooth; }
        body { background-color: theme('colors.background'); color: theme('colors.on-background'); }
        .bg-hero-gradient { background: linear-gradient(180deg, rgba(251, 249, 250, 0.2) 0%, rgba(251, 249, 250, 0.9) 100%); }
    </style>
</head>
<body class="antialiased min-h-screen flex flex-col">
<!-- TopNavBar -->
<nav class="bg-surface/90 dark:bg-on-background/90 backdrop-blur-md fixed top-0 w-full z-50 border-b border-outline-variant/30 dark:border-outline/20 shadow-sm transition-all duration-300 ease-in-out hidden md:block">
<div class="max-w-container-max mx-auto px-margin-desktop flex justify-between items-center h-20">
<a class="flex items-center gap-3 font-display-lg text-headline-sm font-semibold text-primary dark:text-primary-fixed hover:opacity-80 transition-opacity" href="/">
                ${buildLogoBlock(salon, 'sm')}
                <span>${htmlEscape(salon.business_name)}</span>
            </a>
<div class="flex items-center gap-8">
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors font-title-lg text-title-lg tracking-tight hover:opacity-80 transition-opacity duration-300 ease-in-out" href="/">Treatments</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors font-title-lg text-title-lg tracking-tight hover:opacity-80 transition-opacity duration-300 ease-in-out" href="/">Skin Concerns</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors font-title-lg text-title-lg tracking-tight hover:opacity-80 transition-opacity duration-300 ease-in-out" href="/">Gallery</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors font-title-lg text-title-lg tracking-tight hover:opacity-80 transition-opacity duration-300 ease-in-out" href="/">About</a>
<a class="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors font-title-lg text-title-lg tracking-tight hover:opacity-80 transition-opacity duration-300 ease-in-out whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}">Contact</a>
</div>
<a class="bg-primary text-on-primary font-label-md text-label-md h-12 px-6 flex items-center justify-center rounded hover:opacity-80 transition-opacity duration-300 ease-in-out tracking-wider uppercase" href="/">
                Book Consultation
            </a>
</div>
</nav>
<!-- Mobile Nav (Simplified for preview) -->
<nav class="md:hidden bg-surface fixed top-0 w-full z-50 border-b border-outline-variant/30 h-16 flex items-center justify-center px-margin-mobile">
<a class="flex items-center gap-2 font-display-lg-mobile text-headline-sm font-semibold text-primary justify-center w-full" href="/">
                ${buildLogoBlock(salon, 'sm')}
                <span>${htmlEscape(salon.business_name)}</span>
        </a>
</nav>
<main class="flex-grow pt-16 md:pt-20">
<!-- Hero Section -->
<section class="relative min-h-[921px] flex items-center justify-center overflow-hidden">
<div class="absolute inset-0 z-0">
<img alt="Hero Background" class="w-full h-full object-cover opacity-90" data-alt="A pristine, luxury clinical skincare environment. Soft, diffused natural light floods the serene space, highlighting pristine white marble surfaces and delicate sage green accents. A subtle, blurred background suggests advanced medical technology seamlessly integrated into a calming, spa-like atmosphere. The mood is exceptionally clean, professional, and sophisticated, reflecting clinical precision and high-end care." src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaefPVqPjefpCqUJoS-Ecz4ECXuebup1xgBgNC7z9j8Ur2B0ipxj2aTHwvlfa0v7V3l-7zKgOtL6IItGY8g0zy2DAoZuXkQ9UDAWrwK1A1hTZm0yK8wVKPM3FGKFcoPyO03e49SORHM8hRRn7sl3jZaKWlxGPSt7U0iN7zuPghSFZg0H4rYno3Y2LVksRgbnIBRP_V0RU_lOkaZ0ZFMDOPrN4nJlsu9jQynGaaeVObk8xe2LCOn4Xh2G9OE4AoTQ2tENvfKzYnxp0')}"/>
<div class="absolute inset-0 bg-hero-gradient"></div>
</div>
<div class="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center flex flex-col items-center">
<span class="font-label-md text-label-md text-primary tracking-widest uppercase mb-4 opacity-80 border-b border-primary pb-1">Clinical Excellence</span>
<h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary max-w-3xl mb-6">
                    Advanced Clinical Care for Radiant, Healthy Skin
                </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-10 md:mb-12">
                    ${htmlEscape(salon.hero_headline || salon.hero_subheadline || '')}
                </p>
<div class="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
<a class="bg-primary text-on-primary font-label-md text-label-md h-12 px-8 flex items-center justify-center rounded hover:bg-primary-container transition-colors tracking-wider uppercase w-full sm:w-auto" href="/book-now/${salon.slug}">
                        Book Your Consultation
                    </a>
<a class="clinical-border bg-surface text-primary font-label-md text-label-md h-12 px-8 flex items-center justify-center rounded hover:bg-surface-variant transition-colors tracking-wider uppercase w-full sm:w-auto" href="#treatments">
                        Explore Treatments
                    </a>
</div>
</div>
</section>
<!-- Trust Strip -->
<section class="bg-surface-container py-12 border-b border-outline-variant/20">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
<div class="flex flex-col items-center pt-8 md:pt-0">
<span class="material-symbols-outlined text-primary text-4xl mb-4" style="font-variation-settings: 'FILL' 0;">verified_user</span>
<h3 class="font-title-lg text-title-lg text-primary mb-2">Certified Experts</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Board-certified dermatologists ensuring safety and efficacy.</p>
</div>
<div class="flex flex-col items-center pt-8 md:pt-0">
<span class="material-symbols-outlined text-primary text-4xl mb-4" style="font-variation-settings: 'FILL' 0;">science</span>
<h3 class="font-title-lg text-title-lg text-primary mb-2">Advanced Technology</h3>
<p class="font-body-md text-body-md text-on-surface-variant">State-of-the-art FDA-approved medical equipment.</p>
</div>
<div class="flex flex-col items-center pt-8 md:pt-0">
<span class="material-symbols-outlined text-primary text-4xl mb-4" style="font-variation-settings: 'FILL' 0;">clinical_notes</span>
<h3 class="font-title-lg text-title-lg text-primary mb-2">Personalized Plans</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Tailored treatment protocols for your unique skin profile.</p>
</div>
</div>
</section>
<!-- Skin Concern Selector (Interactive UI) -->
<section class="py-section-gap bg-surface relative" id="concerns">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div class="text-center mb-16">
<h2 class="font-headline-md text-headline-md text-primary mb-4">Targeted Solutions</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Select your primary concern to discover our clinical approach.</p>
</div>
<div class="flex flex-col lg:flex-row gap-12 items-start">
<!-- Tabs -->
<div class="w-full lg:w-1/3 flex flex-col gap-2">
<button class="concern-tab active w-full text-left px-6 py-4 rounded clinical-border bg-surface-container flex items-center justify-between group transition-all" data-target="acne">
<span class="font-title-lg text-title-lg text-primary group-hover:text-primary">Acne &amp; Blemishes</span>
<span class="material-symbols-outlined text-primary">chevron_right</span>
</button>
<button class="concern-tab w-full text-left px-6 py-4 rounded clinical-border bg-surface flex items-center justify-between group transition-all hover:bg-surface-container" data-target="aging">
<span class="font-title-lg text-title-lg text-on-surface-variant group-hover:text-primary">Signs of Aging</span>
<span class="material-symbols-outlined text-outline-variant group-hover:text-primary">chevron_right</span>
</button>
<button class="concern-tab w-full text-left px-6 py-4 rounded clinical-border bg-surface flex items-center justify-between group transition-all hover:bg-surface-container" data-target="hydration">
<span class="font-title-lg text-title-lg text-on-surface-variant group-hover:text-primary">Dehydration</span>
<span class="material-symbols-outlined text-outline-variant group-hover:text-primary">chevron_right</span>
</button>
<button class="concern-tab w-full text-left px-6 py-4 rounded clinical-border bg-surface flex items-center justify-between group transition-all hover:bg-surface-container" data-target="brightening">
<span class="font-title-lg text-title-lg text-on-surface-variant group-hover:text-primary">Pigmentation</span>
<span class="material-symbols-outlined text-outline-variant group-hover:text-primary">chevron_right</span>
</button>
</div>
<!-- Content Area -->
<div class="w-full lg:w-2/3 clinical-shadow clinical-border bg-surface rounded-lg p-8 md:p-12 min-h-[400px] flex flex-col justify-center relative overflow-hidden">
<!-- Acne Content -->
<div class="concern-content transition-opacity duration-500 opacity-100 relative z-10" id="content-acne">
<div class="flex items-center gap-4 mb-6">
<div class="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
<span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 1;">medical_services</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-primary">Acne Management Protocol</h3>
</div>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-6">Our multi-modal approach targets the root causes of acne, combining medical-grade extractions, targeted chemical peels, and advanced light therapies to reduce inflammation and prevent future breakouts while minimizing scarring.</p>
<div class="flex gap-2 mb-8">
<span class="bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md px-3 py-1 rounded-full">Chemical Peels</span>
<span class="bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md px-3 py-1 rounded-full">LED Therapy</span>
</div>
<a class="inline-flex items-center gap-2 text-primary font-label-md text-label-md hover:opacity-80 transition-opacity uppercase tracking-wider" href="/">
                                Learn More <span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>
</div>
</div>
</section>
<!-- Featured Treatments (Bento Grid Style) -->
<section class="py-section-gap bg-background" id="treatments">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div class="flex flex-col md:flex-row justify-between items-end mb-12">
<div>
<h2 class="font-headline-md text-headline-md text-primary mb-4">Signature Clinical Treatments</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-xl">Precision-driven protocols designed for measurable, long-lasting results.</p>
</div>
<a class="hidden md:inline-flex items-center gap-2 text-primary font-label-md text-label-md hover:opacity-80 transition-opacity uppercase tracking-wider border-b border-primary pb-1" href="/">
                        View All Treatments
                    </a>
</div>
<div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
<!-- Main Card -->
<div class="md:col-span-8 clinical-border bg-surface rounded-lg overflow-hidden clinical-shadow group">
<div class="relative h-64 md:h-80 w-full overflow-hidden">
<img alt="Laser Resurfacing" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="A close-up of a premium dermatology treatment in progress. Focus on clean, precise tools and clear, glowing skin. The setting is a sterile yet luxurious clinic room with bright, even lighting and soft white and sage green tones. The atmosphere conveys medical expertise and indulgent care." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBizpJ3jZh3XGY1U7dwJJ0QcKu4cHvEF5xsE4tHSq2J4eXB1sGbOiXn_pz7rR8vSMKqZbrTHRmHoZYGV-iLJeoImmncKeYS3XZtUAtcpYV8TkspI6nLxhXDm-UliaIO1MdJu3WX3kBfjRnIiCdHobxS8dxz849zvFMWH_NuKj4IhgnLVK2wE2PQITwep7q32gczPcvscla63N1Xgy-URyomcW-4XMUf3PD32Pf_pFCu6sJdv3Oat6oKw3uiOl8ZeJTpSgIpYmPkCc0')}"/>
<div class="absolute top-4 left-4 bg-surface/90 backdrop-blur px-3 py-1 rounded text-primary font-label-md text-label-md">Most Popular</div>
</div>
<div class="p-8">
<h3 class="font-headline-sm text-headline-sm text-primary mb-3">${htmlEscape(salon.service_category_1 || 'Hair Cut & Styling')}</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-6 max-w-2xl">A comprehensive resurfacing treatment that stimulates collagen production, reducing fine lines, textural irregularities, and pigmentation for a renewed complexion.</p>
<div class="flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-outline-variant/30 pt-6">
<div class="flex gap-4 w-full sm:w-auto">
<div class="text-center">
<span class="block font-caption text-caption text-outline mb-1 uppercase tracking-widest">Duration</span>
<span class="font-title-lg text-title-lg text-primary">60 Min</span>
</div>
<div class="w-px bg-outline-variant/30 h-10"></div>
<div class="text-center">
<span class="block font-caption text-caption text-outline mb-1 uppercase tracking-widest">Recovery</span>
<span class="font-title-lg text-title-lg text-primary">3-5 Days</span>
</div>
</div>
<a class="bg-primary text-on-primary font-label-md text-label-md h-12 px-6 flex items-center justify-center rounded hover:bg-primary-container transition-colors uppercase tracking-wider w-full sm:w-auto" href="/">
                                    Inquire Now
                                </a>
</div>
</div>
</div>
<!-- Secondary Cards Column -->
<div class="md:col-span-4 flex flex-col gap-gutter">
<!-- Card 2 -->
<div class="flex-1 clinical-border bg-surface rounded-lg overflow-hidden clinical-shadow group flex flex-col">
<div class="p-6 flex-grow">
<div class="w-10 h-10 rounded bg-primary-fixed flex items-center justify-center mb-4">
<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 0;">water_drop</span>
</div>
<h3 class="font-title-lg text-title-lg text-primary mb-2">${htmlEscape(salon.service_category_2 || 'Hair Color & Highlights')}</h3>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-3">Deep dermal infusion of hyaluronic acid and essential nutrients to restore optimal hydration levels and cellular health.</p>
</div>
<div class="px-6 pb-6 pt-4 border-t border-outline-variant/30 mt-auto">
<a class="text-primary font-label-md text-label-md hover:opacity-80 transition-opacity uppercase tracking-wider flex items-center justify-between group-hover:pl-2 duration-300" href="/">
                                    View Details <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
<!-- Card 3 -->
<div class="flex-1 clinical-border bg-surface rounded-lg overflow-hidden clinical-shadow group flex flex-col">
<div class="p-6 flex-grow">
<div class="w-10 h-10 rounded bg-secondary-container flex items-center justify-center mb-4">
<span class="material-symbols-outlined text-secondary" style="font-variation-settings: 'FILL' 0;">flare</span>
</div>
<h3 class="font-title-lg text-title-lg text-primary mb-2">${htmlEscape(salon.service_category_3 || 'Restorative Treatments')}</h3>
<p class="font-body-md text-body-md text-on-surface-variant line-clamp-3">Targeted clinical peels designed to accelerate cellular turnover, revealing brighter, more uniform skin tone.</p>
</div>
<div class="px-6 pb-6 pt-4 border-t border-outline-variant/30 mt-auto">
<a class="text-primary font-label-md text-label-md hover:opacity-80 transition-opacity uppercase tracking-wider flex items-center justify-between group-hover:pl-2 duration-300" href="/">
                                    View Details <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- Final CTA -->
<section class="py-section-gap bg-primary text-on-primary relative overflow-hidden" id="booking">
<div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(circle at 20% 150%, #ffffff 0%, transparent 50%);"></div>
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
<h2 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg mb-6">Start Your Skin Journey Today</h2>
<p class="font-body-lg text-body-lg max-w-2xl mx-auto mb-10 text-on-primary/80">Schedule a comprehensive clinical consultation to discuss your concerns and develop a personalized treatment protocol.</p>
<form class="max-w-xl mx-auto bg-surface rounded-lg p-8 clinical-shadow text-left">
<h3 class="font-title-lg text-title-lg text-primary mb-6 border-b border-outline-variant/30 pb-4">Request a Consultation</h3>
<div class="space-y-4 mb-6">
<div>
<label class="block font-label-md text-label-md text-primary mb-2">Full Name</label>
<input class="w-full clinical-border rounded h-12 px-4 bg-surface text-on-surface focus:border-primary focus:ring-0 transition-colors" placeholder="Jane Doe" type="text"/>
</div>
<div>
<label class="block font-label-md text-label-md text-primary mb-2">Primary Concern</label>
<select class="w-full clinical-border rounded h-12 px-4 bg-surface text-on-surface focus:border-primary focus:ring-0 transition-colors appearance-none">
<option>Select a concern...</option>
<option>Acne &amp; Blemishes</option>
<option>Anti-Aging</option>
<option>Pigmentation</option>
<option>General Consultation</option>
</select>
</div>
</div>
<button class="w-full bg-primary text-on-primary font-label-md text-label-md h-12 rounded hover:bg-primary-container transition-colors uppercase tracking-wider" type="submit">
                        Request Appointment
                    </button>
<p class="font-caption text-caption text-outline text-center mt-4">Our concierge team will contact you within 24 hours.</p>
</form>
</div>
</section>
</main>
<!-- Footer -->
<footer class="w-full py-section-gap border-t border-outline-variant/50 bg-surface-container-lowest dark:bg-on-background flat no shadows">
<div class="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter">
<div class="col-span-1 md:col-span-2">
<span class="flex items-center gap-2 font-display-lg text-headline-sm text-primary dark:text-primary-fixed mb-4 block">${buildLogoBlock(salon, 'sm')} <span>${htmlEscape(salon.business_name)}</span></span>
<p class="font-body-md text-body-md text-on-surface-variant max-w-sm mb-6">Clinical Precision. Luxury Care. Dedicated to achieving radiant, healthy skin through expert dermatological protocols.</p>
<p class="font-caption text-caption text-outline">© 2024 ${htmlEscape(salon.business_name)}. Clinical Excellence. Luxury Care.</p>
</div>
<div class="col-span-1">
<h4 class="font-title-lg text-title-lg text-primary mb-4">Legal</h4>
<ul class="space-y-2">
<li><a class="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary hover:text-secondary transition-colors duration-200" href="/">Privacy Policy</a></li>
<li><a class="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary hover:text-secondary transition-colors duration-200" href="/">Terms of Service</a></li>
</ul>
</div>
<div class="col-span-1">
<h4 class="font-title-lg text-title-lg text-primary mb-4">Company</h4>
<ul class="space-y-2">
<li><a class="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary hover:text-secondary transition-colors duration-200" href="/">Careers</a></li>
<li><a class="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary hover:text-secondary transition-colors duration-200" href="/">FAQs</a></li>
${salon.instagram_url ? `<li><a class="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary hover:text-secondary transition-colors duration-200" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">Instagram</a></li>` : ''}
${salon.facebook_url ? `<li><a class="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary hover:text-secondary transition-colors duration-200" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">Facebook</a></li>` : ''}
</ul>
</div>
</div>
</footer>
<!-- BottomNavBar (FAB Style for WhatsApp) -->
<div class="fixed bottom-8 right-8 z-50 bg-transparent flex items-center justify-center">
<a aria-label="WhatsApp" class="bg-secondary text-white rounded-full p-4 flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-xl transition-all animate-bounce-subtle duration-300 whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">chat</span>
</a>
</div>
</body></html>`;
}
