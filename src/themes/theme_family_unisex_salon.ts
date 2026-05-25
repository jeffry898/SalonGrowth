/**
 * SalonGrowth D1 Worker — Theme Template: theme_family_unisex_salon
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderFamilyUnisexSalon(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="scroll-smooth" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Sophisticated Serenity</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;600&amp;family=Playfair+Display:wght@400&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface-dim": "#dbdad5",
                        "on-background": "#1b1c19",
                        "error": "#ba1a1a",
                        "tertiary": "#222019",
                        "tertiary-fixed": "#e8e2d6",
                        "surface-container-low": "#f5f4ef",
                        "surface-bright": "#faf9f4",
                        "secondary": "${salon.secondary_color || '#755a34'}",
                        "on-tertiary-fixed": "#1e1c14",
                        "surface-tint": "#4c6457",
                        "primary-fixed": "#cee9d9",
                        "primary-container": "#233a2f",
                        "on-primary": "#ffffff",
                        "tertiary-container": "#38352d",
                        "surface-container-high": "#e9e8e3",
                        "primary": "${salon.primary_color || '#0d241a'}",
                        "outline": "#727974",
                        "on-surface-variant": "#424844",
                        "on-surface": "#1b1c19",
                        "on-secondary-fixed": "#291800",
                        "on-primary-fixed": "#082016",
                        "inverse-on-surface": "#f2f1ec",
                        "on-error-container": "#93000a",
                        "background": "#faf9f4",
                        "surface-container-highest": "#e3e3de",
                        "on-error": "#ffffff",
                        "surface-variant": "#e3e3de",
                        "inverse-surface": "#30312e",
                        "on-tertiary": "#ffffff",
                        "tertiary-fixed-dim": "#cbc6ba",
                        "primary-fixed-dim": "#b2cdbd",
                        "secondary-container": "#fdd7a7",
                        "on-secondary-fixed-variant": "#5b421f",
                        "secondary-fixed": "#ffddb3",
                        "on-secondary": "#ffffff",
                        "inverse-primary": "#b2cdbd",
                        "surface-container-lowest": "#ffffff",
                        "on-primary-container": "#8aa496",
                        "on-tertiary-container": "#a29e93",
                        "outline-variant": "#c2c8c2",
                        "surface": "#faf9f4",
                        "secondary-fixed-dim": "#e5c192",
                        "on-tertiary-fixed-variant": "#4a473e",
                        "on-primary-fixed-variant": "#344c40",
                        "surface-container": "#efeee9",
                        "on-secondary-container": "#785c36",
                        "error-container": "#ffdad6"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "section-gap": "120px",
                        "unit": "8px",
                        "margin-mobile": "24px",
                        "margin-desktop": "80px",
                        "gutter": "32px",
                        "container-max": "1280px"
                    },
                    "fontFamily": {
                        "headline-lg-mobile": ["Playfair Display"],
                        "label-sm": ["Manrope"],
                        "headline-lg": ["Playfair Display"],
                        "body-md": ["Manrope"],
                        "body-lg": ["Manrope"],
                        "headline-xl": ["Playfair Display"],
                        "headline-md": ["Playfair Display"]
                    },
                    "fontSize": {
                        "headline-lg-mobile": ["32px", { "lineHeight": "1.2", "fontWeight": "400" }],
                        "label-sm": ["12px", { "lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "600" }],
                        "headline-lg": ["48px", { "lineHeight": "1.2", "fontWeight": "400" }],
                        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "body-lg": ["18px", { "lineHeight": "1.8", "letterSpacing": "0.01em", "fontWeight": "300" }],
                        "headline-xl": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "400" }],
                        "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .fill-icon {
            font-variation-settings: 'FILL' 1;
        }
    </style>
</head>
<body class="bg-background text-on-background font-body-md antialiased overflow-x-hidden">
<!-- TopNavBar -->
<nav class="fixed w-full top-0 z-50 bg-surface/70 dark:bg-surface-container/70 backdrop-blur-xl border-b-0 bg-surface-container-low/70 backdrop-blur-md">
<div class="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-unit max-w-container-max mx-auto h-20">
<a class="flex items-center gap-3 font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim uppercase tracking-tighter shrink-0" href="/book-now/${salon.slug}">
                ${buildLogoBlock(salon, 'sm')}
                <span>${htmlEscape(salon.business_name)}</span>
            </a>
<div class="hidden md:flex items-center space-x-8">
<a class="text-secondary dark:text-secondary-fixed-dim border-b-2 border-secondary pb-1 font-body-md text-body-md tracking-wide hover:opacity-80 transition-all duration-300" href="/book-now/${salon.slug}">Home</a>
<a class="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md tracking-wide hover:opacity-80 transition-all duration-300" href="/book-now/${salon.slug}">Services</a>
<a class="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md tracking-wide hover:opacity-80 transition-all duration-300" href="/book-now/${salon.slug}">Gallery</a>
<a class="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md tracking-wide hover:opacity-80 transition-all duration-300" href="#">About</a>
<a class="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md tracking-wide hover:opacity-80 transition-all duration-300" href="#">Contact</a>
</div>
<button class="hidden md:block bg-primary text-on-primary px-6 py-3 rounded-full font-label-sm text-label-sm uppercase hover:opacity-80 transition-all duration-300 shrink-0">
                Book Now
            </button>
<button class="md:hidden text-primary">
<span class="material-symbols-outlined text-3xl">menu</span>
</button>
</div>
</nav>
<main class="pt-20">
<!-- Hero Section -->
<section class="relative min-h-[921px] flex items-center justify-center overflow-hidden px-margin-mobile md:px-margin-desktop py-section-gap">
<!-- Background Image -->
<div class="absolute inset-0 z-0">
<img class="w-full h-full object-cover" data-alt="A serene, high-end salon interior with warm natural light filtering through large windows. The space features minimalist design elements, lush green plants, and elegant warm stone and ivory tones. A family of diverse individuals is relaxing comfortably in plush seating areas. The overall aesthetic is calm, luxurious, and welcoming, embodying sophisticated serenity." src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuABKtwEkLuUgrrMvsq1Gy0VNIdb-pQ99a6AdhQHYZciwUnOgt_td2L7CAzwLTXFZZZjI_rZ-i1F9IWB0SqdhY0sqswJw2ghwSxfXrrQbaFU4RAnFs203UZL69pjVvVE7G-24PLYsh9-vjSaWFW-sdp4QEqbPAQZSH96bxp7cpWkTbLF6qBEosJyhjnuam5a1g6hM4XtK4Oh0_7-6wHnC0a6EYJibeQWhHldOG32PIMiurodBJ__MwJajtfa9stMXqYQy6Clf1pKjZM')}"/>
<!-- Overlay for readability -->
<div class="absolute inset-0 bg-surface/40 backdrop-blur-[4px]"></div>
</div>
<div class="relative z-10 max-w-container-max mx-auto w-full text-center md:text-left flex flex-col md:flex-row items-center gap-gutter">
<div class="md:w-1/2 p-8 md:p-12 bg-surface/80 backdrop-blur-xl rounded-2xl border border-tertiary-fixed/30 shadow-[0_20px_40px_rgba(13,36,26,0.05)]">
<span class="inline-block px-4 py-2 bg-surface-container-high rounded-full font-label-sm text-label-sm text-primary uppercase tracking-widest mb-6">
                        Welcome to ${htmlEscape(salon.business_name)}
                    </span>
<h1 class="font-headline-xl text-headline-lg-mobile md:text-headline-xl text-primary mb-6">
                        ${htmlEscape(salon.hero_headline || salon.hero_subheadline || '')}
                    </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-lg">
                        Grooming for the whole family. Experience a sanctuary of refined care where nature meets human craft.
                    </p>
<div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
<button class="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm text-label-sm uppercase hover:opacity-80 transition-all duration-300">
                            Book an Appointment
                        </button>
<button class="border border-secondary text-secondary px-8 py-4 rounded-full font-label-sm text-label-sm uppercase hover:bg-secondary/5 transition-all duration-300">
                            Explore Services
                        </button>
</div>
</div>
</div>
</section>
<!-- Services Tri-Split -->
<section class="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low">
<div class="max-w-container-max mx-auto">
<div class="text-center mb-16">
<h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4">Tailored Experiences</h2>
<div class="h-px w-24 bg-secondary mx-auto"></div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<!-- Gents -->
<div class="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer">
<img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A sophisticated men's grooming station in a luxury salon. Soft, warm lighting highlights premium leather chairs and elegant, minimal tools laid out on a stone counter. The mood is refined and calm, utilizing a palette of deep greens and warm bronzes. The setting feels exclusive and relaxed." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUmC0X2Od86vHNN0RB7IPltH9ABSN8eaGfoI3S4DnDJY_Q59-8IryDzoi9pzMawtBxaeSC5LQqGkFnnUnDlygpb1imPuIjALnHj-TVP3J_IRHIiOR0_9nYzJTjAIC0e48tIA3mLSSy4ND7uNncC66cpyiA5Kvbaj4gWXX__LOpxIwzZJtiwRgapOV4OArcEgg3y7uhqsSiicYdmo5BYMfZEpmpw0mLYiadhaSb76QNeKfAgbGP4oAxu1W6kQnna5ycRExvtXxdX8M')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-500 group-hover:-translate-y-2">
<h3 class="font-headline-md text-headline-md text-on-primary mb-2">Gents</h3>
<p class="font-body-md text-body-md text-primary-fixed-dim mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Precision cuts &amp; classic shaves.</p>
<span class="inline-flex items-center gap-2 font-label-sm text-label-sm text-on-primary uppercase tracking-widest">
                                Discover <span class="material-symbols-outlined text-sm">arrow_forward</span>
</span>
</div>
</div>
<!-- Ladies -->
<div class="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer md:-mt-8">
<img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A serene women's styling area in a high-end salon. Sunlight streams in, illuminating soft ivory walls and minimal, organic shaped mirrors. A stylist gently works on elegant, flowing hair. The atmosphere is calming and restorative, emphasizing natural beauty and tactile luxury." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrWXUe-ryB32OjBRb0hTp5BZHIS8PQeyzDgaAxy60m4zYf9lFvYLcs1WMH7lYslXqc6iOU9_X6lkXzqgA2z332pTMSL02QOZkJ72wOQI0tKQ6ig1JfSyBeLPwxdxZAZny98g13k3y97UW2iiL7_ld_8dkFbaYwPtlJ7jBGm-aiKboG6R_kWKu3qyjoYIhp8BIPdUwyv7RlwXQ7mwiGDPy3snDQewObDPU3u6KoZzoYnaDC0XFzrEydhuFhpMFM_FPjqft4Gc8yT5E')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-500 group-hover:-translate-y-2">
<h3 class="font-headline-md text-headline-md text-on-primary mb-2">Ladies</h3>
<p class="font-body-md text-body-md text-primary-fixed-dim mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Bespoke styling &amp; treatments.</p>
<span class="inline-flex items-center gap-2 font-label-sm text-label-sm text-on-primary uppercase tracking-widest">
                                Discover <span class="material-symbols-outlined text-sm">arrow_forward</span>
</span>
</div>
</div>
<!-- Kids -->
<div class="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer">
<img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A gentle, inviting children's haircutting corner in a premium salon. The space features soft, warm lighting, natural wood textures, and subtle, calming green accents. A child sits calmly in a specially designed, comfortable chair. The mood is patient, safe, and sophisticated." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV4MYEbngVvoapqFUScOtegNNyGt7z3e1eAciw2sLlcesocLh28Kq5iKX79p_fmkFGYL4S27MY7cEvJ6f1C1ILjVtfnWP8GLLeEbX8QblMuMW3v9tZvl0pEoTfResw8mvPYNRPn_Xx11OPMibEA7rYZrIHgN026E-lTKB7q0ZtP7oWt_vuUlXI8SYF6j9eFAj5R27bvPdpvuxBXW8G8uXFsOSoVATYWvzK__w4mJvhxCRUuw3lh_arrP1YyDIoKuZXh91kL-KOjDE')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-500 group-hover:-translate-y-2">
<h3 class="font-headline-md text-headline-md text-on-primary mb-2">Kids</h3>
<p class="font-body-md text-body-md text-primary-fixed-dim mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Gentle care for little ones.</p>
<span class="inline-flex items-center gap-2 font-label-sm text-label-sm text-on-primary uppercase tracking-widest">
                                Discover <span class="material-symbols-outlined text-sm">arrow_forward</span>
</span>
</div>
</div>
</div>
</div>
</section>
<!-- Social Proof Strip -->
<section class="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface">
<div class="max-w-container-max mx-auto">
<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
<!-- Testimonial 1 -->
<div class="p-8 bg-surface-bright rounded-2xl border border-surface-dim/30">
<div class="flex text-secondary mb-4">
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
</div>
<p class="font-body-lg text-body-lg text-on-surface-variant italic mb-6">
                            "${htmlEscape(salon.testimonial_1 || salon.faq_1 || 'Absolutely loved my experience!')}"
                        </p>
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-surface-dim flex items-center justify-center text-primary font-headline-md text-sm">
                                E
                            </div>
<span class="font-label-sm text-label-sm text-on-surface uppercase">Elena R.</span>
</div>
</div>
<!-- Testimonial 2 -->
<div class="p-8 bg-surface-bright rounded-2xl border border-surface-dim/30 md:translate-y-8">
<div class="flex text-secondary mb-4">
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
</div>
<p class="font-body-lg text-body-lg text-on-surface-variant italic mb-6">
                            "${htmlEscape(salon.testimonial_2 || salon.faq_2 || 'Highly recommended salon!')}"
                        </p>
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-surface-dim flex items-center justify-center text-primary font-headline-md text-sm">
                                M
                            </div>
<span class="font-label-sm text-label-sm text-on-surface uppercase">Marcus T.</span>
</div>
</div>
<!-- Testimonial 3 -->
<div class="p-8 bg-surface-bright rounded-2xl border border-surface-dim/30">
<div class="flex text-secondary mb-4">
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
<span class="material-symbols-outlined fill-icon">star</span>
</div>
<p class="font-body-lg text-body-lg text-on-surface-variant italic mb-6">
                            "${htmlEscape(salon.testimonial_3 || salon.faq_3 || 'Professional work and friendly staff.')}"
                        </p>
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-surface-dim flex items-center justify-center text-primary font-headline-md text-sm">
                                S
                            </div>
<span class="font-label-sm text-label-sm text-on-surface uppercase">Sarah &amp; Family</span>
</div>
</div>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="w-full mt-section-gap bg-surface-container-highest dark:bg-tertiary-container text-on-surface dark:text-on-tertiary-container font-body-md text-body-md grid grid-cols-1 md:grid-cols-3 gap-gutter px-margin-desktop py-16 max-w-container-max mx-auto flat no shadows">
<div class="space-y-4">
<div class="flex items-center gap-2 font-headline-md text-headline-md text-primary dark:text-primary-fixed-dim">
                ${buildLogoBlock(salon, 'sm')}
                <span>${htmlEscape(salon.business_name)}</span>
            </div>
<p class="text-on-surface-variant dark:text-on-tertiary-container max-w-xs">
                A sanctuary of refined care where nature meets human craft.
            </p>
</div>
<div class="space-y-4">
<h4 class="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-4">Location &amp; Hours</h4>
<p class="text-on-surface-variant dark:text-on-tertiary-container">${htmlEscape(salon.address || 'Address coming soon')}</p>
<ul class="text-on-surface-variant dark:text-on-tertiary-container space-y-2 mt-4">
<li>Mon - Fri: 9am - 8pm</li>
<li>Sat: 10am - 6pm</li>
<li>Sun: Closed</li>
</ul>
<div class="space-y-4">
<h4 class="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-4">Connect</h4>
<div class="flex flex-col space-y-3">
${salon.instagram_url ? `<a class="text-on-surface-variant dark:text-on-tertiary-container hover:text-secondary hover:underline transition-all w-fit" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">Instagram</a>` : ''}
${salon.facebook_url ? `<a class="text-on-surface-variant dark:text-on-tertiary-container hover:text-secondary hover:underline transition-all w-fit" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">Facebook</a>` : ''}
${salon.google_maps_url ? `<a class="text-on-surface-variant dark:text-on-tertiary-container hover:text-secondary hover:underline transition-all w-fit" href="${htmlEscape(salon.google_maps_url)}" target="_blank" rel="noopener">Google Maps</a>` : ''}
<a class="text-on-surface-variant dark:text-on-tertiary-container hover:text-secondary hover:underline transition-all w-fit mt-4" href="#">Privacy Policy</a>
<a class="text-on-surface-variant dark:text-on-tertiary-container hover:text-secondary hover:underline transition-all w-fit" href="#">Terms of Service</a>
</div>
</div>
<div class="col-span-1 md:col-span-3 mt-12 pt-8 border-t border-surface-dim/30 text-center text-sm text-on-surface-variant dark:text-on-tertiary-container">
            © 2024 Elixir Premium Salon. All rights reserved.
        </div>
</footer>
<!-- Floating WhatsApp CTA -->
<a class="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-110 transition-transform duration-300 flex items-center justify-center whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}">
<!-- SVG used inline for brand specific icon, adhering to constraints for standard icons normally -->
<svg fill="currentColor" height="24" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
</svg>
</a>
</body></html>`;
}
