/**
 * SalonGrowth D1 Worker — Theme Template: theme_local_beauty_modern
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderLocalBeautyModern(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="scroll-smooth" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Homepage</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&amp;family=Montserrat:wght@400;600;700&amp;family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "inverse-primary": "#cfbcff",
                        "secondary-container": "#e1d4fd",
                        "on-secondary": "#ffffff",
                        "tertiary-fixed": "#ffdf93",
                        "on-primary": "#ffffff",
                        "surface-bright": "#fdf7ff",
                        "surface-container-highest": "#e6e0e9",
                        "inverse-on-surface": "#f5eff7",
                        "on-tertiary-fixed-variant": "#594400",
                        "on-tertiary-fixed": "#241a00",
                        "surface-container-high": "#ece6ee",
                        "surface-tint": "#6750a4",
                        "on-tertiary-container": "#503d00",
                        "tertiary-fixed-dim": "#e7c365",
                        "outline-variant": "#cbc4d2",
                        "primary": "${salon.primary_color || '#4f378a'}",
                        "on-surface": "#1d1b20",
                        "on-primary-container": "#e0d2ff",
                        "on-secondary-fixed-variant": "#4b4263",
                        "primary-fixed": "#e9ddff",
                        "on-secondary-fixed": "#1f1635",
                        "on-surface-variant": "#494551",
                        "on-error": "#ffffff",
                        "secondary-fixed-dim": "#cdc0e9",
                        "tertiary-container": "#c9a74d",
                        "error-container": "#ffdad6",
                        "on-primary-fixed-variant": "#4f378a",
                        "surface-container-lowest": "#ffffff",
                        "surface-container-low": "#f8f2fa",
                        "on-tertiary": "#ffffff",
                        "on-error-container": "#93000a",
                        "primary-fixed-dim": "#cfbcff",
                        "on-primary-fixed": "#22005d",
                        "surface-variant": "#e6e0e9",
                        "on-background": "#1d1b20",
                        "on-secondary-container": "#645a7d",
                        "surface-dim": "#ded8e0",
                        "inverse-surface": "#322f35",
                        "error": "#ba1a1a",
                        "primary-container": "#6750a4",
                        "outline": "#7a7582",
                        "tertiary": "#765b00",
                        "secondary-fixed": "#e9ddff",
                        "surface": "#fdf7ff",
                        "secondary": "${salon.secondary_color || '#63597c'}",
                        "surface-container": "#f2ecf4",
                        "background": "#fdf7ff"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "grid-gutter": "24px",
                        "base": "8px",
                        "section-gap-desktop": "120px",
                        "section-gap-mobile": "64px",
                        "container-max-width": "1200px"
                    },
                    "fontFamily": {
                        "body-lg": ["DM Sans"],
                        "interactive": ["Montserrat"],
                        "headline-md": ["Playfair Display"],
                        "body-md": ["DM Sans"],
                        "headline-sm": ["Montserrat"],
                        "display-lg": ["Playfair Display"],
                        "display-lg-mobile": ["Playfair Display"],
                        "label-caps": ["Montserrat"]
                    },
                    "fontSize": {
                        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "interactive": ["14px", { "lineHeight": "1", "letterSpacing": "0.02em", "fontWeight": "600" }],
                        "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "600" }],
                        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "headline-sm": ["20px", { "lineHeight": "1.4", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg-mobile": ["36px", { "lineHeight": "1.2", "fontWeight": "700" }],
                        "label-caps": ["12px", { "lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "700" }]
                    }
                }
            }
        }
    </script>
<style>
        .glass-panel {
            background: rgba(253, 247, 255, 0.85);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(203, 196, 210, 0.3);
        }
        .soft-shadow {
            box-shadow: 0 20px 40px -15px rgba(79, 55, 138, 0.08);
        }
        /* Custom staggered animation for load */
        @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
            animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
    </style>
</head>
<body class="bg-background text-on-background font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container">
<!-- TopNavBar -->
<header class="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md shadow-sm transition-all duration-300" id="main-nav">
<div class="max-w-[1200px] mx-auto px-grid-gutter flex justify-between items-center h-20">
<!-- Brand -->
<a class="flex items-center gap-3 font-headline-md text-headline-md text-primary dark:text-primary-fixed tracking-tight hover:opacity-80 transition-opacity" href="#">
                ${buildLogoBlock(salon, 'sm')}
                <span>${htmlEscape(salon.business_name)}</span>
            </a>
<!-- Desktop Navigation -->
<nav class="hidden md:flex items-center gap-8">
<a aria-current="page" class="font-interactive text-interactive text-primary dark:text-primary-fixed border-b-2 border-primary dark:border-primary-fixed pb-1 opacity-80 scale-95 transition-transform" href="#">Home</a>
<a class="font-interactive text-interactive text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#services">Services</a>
<a class="font-interactive text-interactive text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#contact">Gallery</a>
<a class="font-interactive text-interactive text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#about">About</a>
<a class="font-interactive text-interactive text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#contact">Contact</a>
</nav>
<!-- Actions -->
<div class="flex items-center gap-4">
<a class="hidden md:inline-flex bg-primary text-on-primary px-6 py-3 rounded-full font-interactive text-interactive uppercase tracking-wider hover:bg-primary/90 transition-colors shadow-md whatsapp-float" href="/book-now/${salon.slug}">
                    Book Now
                </a>
<!-- Mobile Menu Toggle -->
<button aria-label="Open Menu" class="md:hidden text-primary p-2">
<span class="material-symbols-outlined text-3xl">menu</span>
</button>
</div>
</div>
</header>
<main class="pt-20">
<!-- Hero Section -->
<section id="home" class="relative min-h-[921px] flex items-center justify-center overflow-hidden">
<!-- Background Image -->
<div class="absolute inset-0 w-full h-full">
<img alt="Hero Image" class="w-full h-full object-cover object-center" data-alt="A high-end, modern minimalist salon interior bathed in soft, natural light coming through large windows. The scene features a sleek styling station with a large, frameless mirror reflecting a warm, inviting aesthetic. The color palette revolves around off-whites, creams, and subtle warm wood tones, perfectly aligning with a premium, neighborhood gem atmosphere. There are hints of lush green plants in the background, adding life without clutter. The lighting is editorial and soft, highlighting the pristine cleanliness and luxury of the space." src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBYfxB_QWKc0QxekcSUKo8aEmQmVj4w3TLkF53ReggT3LYHOJP69wfAmsgRZX4h8Q6kBIoHLozwo2vRA0fGKMqIP95bIuBjy_DPQZ43-5Q4rErsQDMthfPGhkuJV9xWvnlbS7uC34jvLhHWDw1EyGdIOxeLvmvPu2ppDo0TjSRncqebsh-8He8bnGQccU8ZZEbtdj3-5a5g6LEPajM-8-DiCWmPHCq14_kgGj9b_KrKsB5H1pqaM4skgYQ8S6MIBkxoum-dQPQ9vM')}"/>
<!-- Gradient Overlay for Text Legibility -->
<div class="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/70 to-transparent"></div>
</div>
<div class="relative z-10 max-w-[1200px] w-full mx-auto px-grid-gutter grid grid-cols-1 md:grid-cols-12 gap-8">
<div class="md:col-span-8 lg:col-span-7 flex flex-col justify-center py-20 animate-fade-up">
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6 drop-shadow-sm">
                        ${htmlEscape(salon.business_name)}
                    </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl delay-100 animate-fade-up">
                        ${htmlEscape(salon.hero_headline || salon.hero_subheadline || '')}
                    </p>
<div class="flex flex-wrap items-center gap-4 delay-200 animate-fade-up">
<a class="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-interactive text-interactive uppercase tracking-widest hover:bg-primary-container hover:text-on-primary-container transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 whatsapp-float" href="/book-now/${salon.slug}">
<span>Book via WhatsApp</span>
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
<a class="inline-flex items-center justify-center px-8 py-4 rounded-full font-interactive text-interactive text-primary border border-primary/30 hover:bg-primary/5 transition-colors duration-300" href="#services">
                            Explore Services
                        </a>
</div>
</div>
</div>
</section>
<!-- Trust Strip -->
<section id="about" class="bg-surface-container-low py-12 border-y border-outline-variant/30">
<div class="max-w-[1200px] mx-auto px-grid-gutter">
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
<div class="flex flex-col items-center justify-center text-center py-4 md:py-0 group">
<span class="material-symbols-outlined text-4xl text-tertiary-container mb-3 group-hover:scale-110 transition-transform duration-300">verified</span>
<h3 class="font-headline-sm text-headline-sm text-primary mb-1">10+ Years of Excellence</h3>
<p class="font-body-md text-body-md text-on-surface-variant text-sm">Refining the art of beauty</p>
</div>
<div class="flex flex-col items-center justify-center text-center py-4 md:py-0 group">
<span class="material-symbols-outlined text-4xl text-tertiary-container mb-3 group-hover:scale-110 transition-transform duration-300">favorite</span>
<h3 class="font-headline-sm text-headline-sm text-primary mb-1">5000+ Happy Clients</h3>
<p class="font-body-md text-body-md text-on-surface-variant text-sm">Trusted by the neighborhood</p>
</div>
<div class="flex flex-col items-center justify-center text-center py-4 md:py-0 group">
<span class="material-symbols-outlined text-4xl text-tertiary-container mb-3 group-hover:scale-110 transition-transform duration-300">workspace_premium</span>
<h3 class="font-headline-sm text-headline-sm text-primary mb-1">Award-Winning Service</h3>
<p class="font-body-md text-body-md text-on-surface-variant text-sm">Recognized for quality</p>
</div>
</div>
</div>
</section>
<!-- Service Teaser -->
<section class="py-section-gap-mobile md:py-section-gap-desktop bg-surface" id="services">
<div class="max-w-[1200px] mx-auto px-grid-gutter">
<div class="text-center mb-16">
<span class="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-4 block">Our Expertise</span>
<h2 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">Curated Services</h2>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<!-- Service 1 -->
<a class="group block glass-panel rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500 soft-shadow" href="#">
<div class="aspect-[4/5] overflow-hidden relative">
<img alt="Service 1" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A close-up, editorial-style photograph of a stylist's hands expertly applying a treatment to a client's pristine, healthy hair. The lighting is soft and flattering, highlighting the texture and shine of the hair. The background is a beautifully blurred, warm-toned salon environment, emphasizing the high-end, personalized service." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5JBW0u-0wIZC5ea5K348UOrK6PxazcaIEnlKMqBGljQibAW6jBK8yqXd0AKQCSQaDaubICqEOGyr6C7HHGfeKJPYZ2OPLWIxhGaCkA4iIf4FyiC8BcwBCLOxnMwz_4A4bmMsp-a-mbdAxGEnUxks3S5s61zuG8MpCFIs81QwYk7099-Fkbt8UV9NFRftx9TfoGlIdiD7aJZupmyuVxtmJfD4_-BbskePmViBlMUNvOhxg0GtLewBpL5WWac5vTTx-U4jJJBIMxfI')}"/>
</div>
<div class="p-8 text-center bg-surface-container-lowest">
<h3 class="font-headline-md text-headline-md text-primary mb-2">${htmlEscape(salon.service_category_1 || 'Hair Cut & Styling')}</h3>
<p class="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider mb-4 border-b border-outline-variant/30 pb-4 inline-block">From $120</p>
<span class="block font-interactive text-interactive text-primary group-hover:text-tertiary-container transition-colors">Discover More →</span>
</div>
</a>
<!-- Service 2 -->
<a class="group block glass-panel rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500 soft-shadow md:mt-12" href="#">
<div class="aspect-[4/5] overflow-hidden relative">
<img alt="Service 2" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A minimalist, top-down shot of high-quality salon products and tools arranged neatly on a clean, light marble surface. A soft shadow falls across the arrangement, giving it a premium, magazine-like aesthetic. The colors are muted, focusing on creams, soft browns, and metallic accents, creating a calm and inviting mood." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH275gSJ9cwv4JgexhJmI1SqrCSqAimTjLQrHp1lZP1NHBh6pZ5oiBjZ0hkNyzqMt1khKrEjDxx-ajCEWDcMX929LS1Z0_jgmKYRSS2qXhCWvjPr3KDcDDlsya3v2ftmRXgpIYBTfN1cHCnAFJ1jp7BTCI_O_Rt5otRTE_rI0h39kA4OKhhUmr1DSTSwLvRQXw41Bt75eh65cCJ6evswN88hImRk_Xcns0OR7H7qFZtqDWQhLgS6IBAYd_FmTIpNoyIIphDZXKBpQ')}"/>
</div>
<div class="p-8 text-center bg-surface-container-lowest">
<h3 class="font-headline-md text-headline-md text-primary mb-2">${htmlEscape(salon.service_category_2 || 'Hair Color & Highlights')}</h3>
<p class="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider mb-4 border-b border-outline-variant/30 pb-4 inline-block">From $85</p>
<span class="block font-interactive text-interactive text-primary group-hover:text-tertiary-container transition-colors">Discover More →</span>
</div>
</a>
<!-- Service 3 -->
<a class="group block glass-panel rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500 soft-shadow" href="#">
<div class="aspect-[4/5] overflow-hidden relative">
<img alt="Service 3" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="An artistic shot of a client relaxing during a premium spa-like salon treatment. The focus is on the client's peaceful expression and the soft, glowing skin. The lighting is warm and ambient, avoiding stark brightness to convey a sense of intimate, personal care and rejuvenation typical of a neighborhood gem." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsx2c2X_hyZ7A_Xi6LsARZcaZk1A4cnQhUZNVONLWOqPhs0RNrgxwXKZEEF9QDmrEhC90F_FhUjATW9B8Tl9LUjomI3vlpAH5uBV9vnfOGqYB_9uKGeDPq4D0z-_5wIR-l_aZcDyQbQEXuBmwDNT-VbcjN9C1KQsOrmaqDvQ2HrnhOCs4zV2nl9SW7tKodIK42Kbn8O0PHerjVNL0G9qq5adei66ZFh2fF2AH0mf1tl05Cv0YkA8rSy28VQJI8Zx_I7ClVZG5QODE')}"/>
</div>
<div class="p-8 text-center bg-surface-container-lowest">
<h3 class="font-headline-md text-headline-md text-primary mb-2">${htmlEscape(salon.service_category_3 || 'Restorative Treatments')}</h3>
<p class="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider mb-4 border-b border-outline-variant/30 pb-4 inline-block">From $150</p>
<span class="block font-interactive text-interactive text-primary group-hover:text-tertiary-container transition-colors">Discover More →</span>
</div>
</a>
</div>
</div>
</section>
</main>
<!-- Global Footer -->
<footer id="contact" class="w-full py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low dark:bg-surface-container-lowest border-t border-outline-variant">
<div class="max-w-[1200px] mx-auto px-grid-gutter grid grid-cols-1 md:grid-cols-4 gap-8">
<!-- Brand Column -->
<div class="col-span-1 md:col-span-1">
<div class="flex items-center gap-2 font-headline-sm text-headline-sm text-primary dark:text-primary-fixed mb-4">
      ${buildLogoBlock(salon, 'sm')}
      <span>${htmlEscape(salon.business_name)}</span>
    </div>
<p class="font-body-md text-body-md text-on-surface-variant mb-6">Located in ${htmlEscape(salon.city || '')}.</p>
<p class="font-body-md text-body-md text-on-surface-variant text-sm">© 2024 ${htmlEscape(salon.business_name)}. All rights reserved. Located in ${htmlEscape(salon.city || '')}.</p>
</div>
<!-- Links Columns -->
<div class="col-span-1 flex flex-col gap-3">
<span class="font-label-caps text-label-caps text-on-surface dark:text-on-surface mb-2">Legal</span>
<a class="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface transition-colors hover:translate-x-1 duration-200 focus:ring-2 focus:ring-primary focus:ring-offset-2 outline-none rounded-sm" href="#">Privacy Policy</a>
<a class="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface transition-colors hover:translate-x-1 duration-200 focus:ring-2 focus:ring-primary focus:ring-offset-2 outline-none rounded-sm" href="#">Terms of Service</a>
</div>
<div class="col-span-1 flex flex-col gap-3">
<span class="font-label-caps text-label-caps text-on-surface dark:text-on-surface mb-2">Support</span>
<a class="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface transition-colors hover:translate-x-1 duration-200 focus:ring-2 focus:ring-primary focus:ring-offset-2 outline-none rounded-sm" href="#">FAQ</a>
<a class="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface transition-colors hover:translate-x-1 duration-200 focus:ring-2 focus:ring-primary focus:ring-offset-2 outline-none rounded-sm" href="#">Careers</a>
</div>
<!-- Social Links -->
<div class="col-span-1 flex items-start gap-4 justify-start md:justify-end">
${salon.instagram_url ? `
<a aria-label="Instagram" class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all duration-300" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">
<span class="material-symbols-outlined">photo_camera</span>
</a>` : ''}
${salon.facebook_url ? `
<a aria-label="Facebook" class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all duration-300" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">
<span class="material-symbols-outlined">public</span>
</a>` : ''}
</div>
</div>
</footer>
<!-- Sticky WhatsApp Button -->
<a aria-label="Book via WhatsApp" class="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center group focus:ring-4 focus:ring-[#25D366]/50 outline-none whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}">
<span class="material-symbols-outlined text-3xl">chat</span>
<span class="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out font-interactive text-interactive ml-0 group-hover:ml-2">Book Now</span>
</a>
<script>
        // Simple scroll effect for navbar
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('main-nav');
            if (window.scrollY > 20) {
                nav.classList.add('shadow-md');
                nav.classList.replace('bg-surface/80', 'bg-surface/95');
            } else {
                nav.classList.remove('shadow-md');
                nav.classList.replace('bg-surface/95', 'bg-surface/80');
            }
        });
    </script>
</body></html>`;
}
