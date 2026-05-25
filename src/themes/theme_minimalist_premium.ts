/**
 * SalonGrowth D1 Worker — Theme Template: theme_minimalist_premium
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderMinimalistPremium(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Minimalist Premium Salon</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&amp;family=Inter:wght@100..900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-primary-fixed-variant": "#474646",
                      "tertiary-fixed-dim": "#d3c4b7",
                      "secondary": "${salon.secondary_color || '#5d5f5f'}",
                      "on-surface": "#1c1b1b",
                      "on-background": "#1c1b1b",
                      "on-tertiary-fixed": "#221a12",
                      "error": "#ba1a1a",
                      "primary-container": "#1c1b1b",
                      "surface-bright": "#fdf8f8",
                      "inverse-surface": "#313030",
                      "secondary-fixed-dim": "#c6c6c7",
                      "inverse-primary": "#c8c6c5",
                      "on-primary": "#ffffff",
                      "tertiary-fixed": "#f0e0d2",
                      "surface-container": "#f1edec",
                      "on-primary-container": "#858383",
                      "surface-container-lowest": "#ffffff",
                      "on-tertiary": "#ffffff",
                      "surface-dim": "#ddd9d8",
                      "inverse-on-surface": "#f4f0ef",
                      "on-primary-fixed": "#1c1b1b",
                      "on-secondary-fixed-variant": "#454747",
                      "tertiary": "#000000",
                      "surface-tint": "#5f5e5e",
                      "surface-container-high": "#ebe7e6",
                      "outline": "#747878",
                      "surface-container-highest": "#e5e2e1",
                      "error-container": "#ffdad6",
                      "on-surface-variant": "#444748",
                      "primary-fixed": "#e5e2e1",
                      "tertiary-container": "#221a12",
                      "on-error": "#ffffff",
                      "surface-container-low": "#f7f3f2",
                      "on-tertiary-container": "#8f8276",
                      "surface": "#fdf8f8",
                      "secondary-container": "#dfe0e0",
                      "outline-variant": "#c4c7c7",
                      "primary": "${salon.primary_color || '#000000'}",
                      "secondary-fixed": "#e2e2e2",
                      "on-secondary-container": "#616363",
                      "on-error-container": "#93000a",
                      "surface-variant": "#e5e2e1",
                      "background": "#fdf8f8",
                      "primary-fixed-dim": "#c8c6c5",
                      "on-tertiary-fixed-variant": "#4f453b",
                      "on-secondary": "#ffffff",
                      "on-secondary-fixed": "#1a1c1c"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "margin-mobile": "24px",
                      "stack-md": "24px",
                      "section-padding": "120px",
                      "container-max": "1440px",
                      "stack-sm": "8px",
                      "gutter": "32px",
                      "stack-lg": "64px"
              },
              "fontFamily": {
                      "headline-lg": [
                              "Playfair Display"
                      ],
                      "display-lg": [
                              "Playfair Display"
                      ],
                      "headline-lg-mobile": [
                              "Playfair Display"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "label-caps": [
                              "Inter"
                      ],
                      "body-md": [
                              "Inter"
                      ],
                      "label-sm": [
                              "Inter"
                      ],
                      "headline-md": [
                              "Playfair Display"
                      ]
              },
              "fontSize": {
                      "headline-lg": [
                              "48px",
                              {
                                      "lineHeight": "1.2",
                                      "fontWeight": "400"
                              }
                      ],
                      "display-lg": [
                              "84px",
                              {
                                      "lineHeight": "1.1",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "400"
                              }
                      ],
                      "headline-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "1.2",
                                      "fontWeight": "400"
                              }
                      ],
                      "body-lg": [
                              "18px",
                              {
                                      "lineHeight": "1.8",
                                      "letterSpacing": "0.01em",
                                      "fontWeight": "300"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "1.0",
                                      "letterSpacing": "0.15em",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-md": [
                              "16px",
                              {
                                      "lineHeight": "1.6",
                                      "fontWeight": "400"
                              }
                      ],
                      "label-sm": [
                              "14px",
                              {
                                      "lineHeight": "1.4",
                                      "fontWeight": "400"
                              }
                      ],
                      "headline-md": [
                              "32px",
                              {
                                      "lineHeight": "1.3",
                                      "fontWeight": "400"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
        body {
            background-color: theme('colors.background');
            color: theme('colors.on-background');
            margin: 0;
            padding: 0;
            overflow-x: hidden;
        }
        /* Custom scrollbar for webkit */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: theme('colors.background'); 
        }
        ::-webkit-scrollbar-thumb {
            background: theme('colors.surface-variant'); 
        }
        ::-webkit-scrollbar-thumb:hover {
            background: theme('colors.outline-variant'); 
        }
      </style>
</head>
<body class="antialiased selection:bg-primary/20">
<!-- TopNavBar -->
<header class="fixed top-0 w-full bg-surface/80 dark:bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 z-50 transition-all duration-300" id="main-header">
<div class="flex justify-between items-center px-margin-mobile md:px-section-padding h-20 w-full max-w-container-max mx-auto">
<!-- Brand -->
<a class="flex items-center gap-3 font-display-lg text-headline-md tracking-tighter text-primary dark:text-on-primary-fixed" href="#">
                ${buildLogoBlock(salon, 'sm')}
                <span>${htmlEscape(salon.business_name)}</span>
            </a>
<!-- CTA (Desktop) -->
<div class="hidden md:flex items-center">
<a class="bg-primary text-on-primary font-label-caps text-label-caps px-8 py-3 rounded-none hover:bg-surface-tint hover:text-on-primary transition-all duration-300" href="/book-now/${salon.slug}">
                    Reserve
                </a>
</div>
<!-- Mobile Menu Toggle -->
<button aria-label="Toggle menu" class="md:hidden text-primary focus:outline-none" id="mobile-menu-btn">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">menu</span>
</button>
</div>
</header>
<!-- Mobile Menu Overlay (Hidden by default) -->
<div class="fixed inset-0 bg-surface z-40 hidden flex-col justify-center items-center opacity-0 transition-opacity duration-300 pt-20" id="mobile-menu">
<nav class="flex flex-col items-center gap-8">
<a class="font-headline-lg-mobile text-headline-lg-mobile text-secondary hover:text-primary transition-colors" href="#services">Services</a>
<a class="font-headline-lg-mobile text-headline-lg-mobile text-secondary hover:text-primary transition-colors" href="#about">The Atelier</a>
<a class="mt-8 bg-primary text-on-primary font-label-caps text-label-caps px-8 py-4 rounded-none w-full text-center tracking-widest uppercase" href="/book-now/${salon.slug}">Reserve</a>
</nav>
</div>
<!-- Main Content -->
<main>
<!-- Hero Section -->
<section class="relative h-[921px] min-h-[600px] w-full flex flex-col justify-end px-margin-mobile md:px-section-padding pb-section-padding pt-32 box-border">
<!-- Background Image -->
<div class="absolute inset-0 z-[-1] overflow-hidden">
<img alt="Hero Background" class="w-full h-full object-cover object-center scale-105 filter grayscale-[20%] contrast-125 opacity-90 transition-transform duration-[20s] ease-out hover:scale-100" src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJMI4i8UP4NLC7xp-dVqlVsihTgajfXkKVoPIs_Bg2zcGLCb10WjkAfu_K1eFeuEVOpmOZDxFJLhItAcwl7WRPb9orlBMj9z-nHoYpl0U69yeuWx6e4GSDVQ1etPpepCzQlljAaOziFZ9zdQmg47vbtHbtjEuRLb7XbpxgA8peIkD_2Wh_U4FVPecOkuldzWTn23QaIL6dX0Fg46XoUXyuiHUTrCs82iCJomtuwiNhfa70KcDKuUbDG33UouzbLn-CsX1a1b5NBsQ')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
</div>
<div class="max-w-container-max mx-auto w-full grid grid-cols-4 md:grid-cols-12 gap-gutter">
<div class="col-span-4 md:col-span-8 md:col-start-1">
<h1 class="font-display-lg text-display-lg md:text-[120px] leading-none tracking-tighter text-primary mb-stack-md lowercase">
                        ${htmlEscape(salon.business_name)}
                    </h1>
<p class="font-body-lg text-body-lg text-secondary max-w-md">
                        An atmospheric sanctuary dedicated to the meticulous art of self-care. Where silence speaks volumes.
                    </p>
</div>
</div>
</section>
<!-- Trust Strip -->
<section class="py-stack-lg border-y border-outline-variant/20 bg-surface">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-section-padding flex flex-wrap justify-between items-center gap-8">
<span class="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Featured In</span>
<span class="font-headline-md text-[20px] text-primary-container opacity-60 hover:opacity-100 transition-opacity">Vogue</span>
<span class="font-headline-md text-[20px] text-primary-container opacity-60 hover:opacity-100 transition-opacity">Architectural Digest</span>
<span class="font-headline-md text-[20px] text-primary-container opacity-60 hover:opacity-100 transition-opacity">Monocle</span>
<span class="font-headline-md text-[20px] text-primary-container opacity-60 hover:opacity-100 transition-opacity">Harper's Bazaar</span>
</div>
</section>
<!-- Services (Bento/Asymmetric) -->
<section class="py-section-padding px-margin-mobile md:px-section-padding max-w-container-max mx-auto" id="services">
<div class="grid grid-cols-4 md:grid-cols-12 gap-gutter mb-section-padding">
<div class="col-span-4 md:col-span-4 flex flex-col justify-end">
<h2 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-stack-sm">Curated Services</h2>
<p class="font-body-md text-body-md text-secondary">A rigorous approach to essential beauty, stripping away the superfluous.</p>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[minmax(300px,auto)]">
<!-- Service 1: Nails (Large) -->
<div class="md:col-span-7 relative group overflow-hidden border border-outline-variant/30 flex flex-col justify-end p-8 min-h-[400px]">
<div class="absolute inset-0 z-0 bg-surface-container-low transition-colors duration-500 group-hover:bg-surface-container">
<img alt="Minimalist nail art setup" class="w-full h-full object-cover opacity-40 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" data-alt="A macro shot of pristine, minimalist nail art tools laid out on a smooth, grey concrete surface. The lighting is soft and diffused, creating subtle shadows that emphasize the texture of the tools and the surface. The composition is highly structured, adhering to an ultra-minimalist, editorial style with a muted color palette of cool grays, stark whites, and metallic accents." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMx-a0FFJSHESRCMCiNftn00zxaSidOrq4SXeiC_qvgeJP8YCZNqtfhuBEc9GD84bvWEc8fgVb878WXVKlKIQdW1kstuD5mdCyqYdZ48om5l6i7nDCye5rLV6Lf-MP8twGn7lRML9gEJhTlFH14cV1aZMhaFPgnYpaz3jvm0tG1v_mQ7e0sbSIRD3ywO_mOOrQ1pFRYHePXCSw6b8BV8yzST1z3ozdCEtagryC752O1RyvwFVK7361twPFwcERCXLDfC9xmSGmrPo')}"/>
</div>
<div class="relative z-10">
<div class="inline-block border border-primary px-3 py-1 mb-4">
<span class="font-label-caps text-label-caps text-primary tracking-widest uppercase">Nails</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary mb-2">Architectural Manicure</h3>
<p class="font-body-md text-body-md text-secondary max-w-sm">Precision shaping and structural reinforcement using advanced gel systems.</p>
</div>
</div>
<!-- Service 2: Skincare (Tall) -->
<div class="md:col-span-5 md:row-span-2 relative group overflow-hidden border border-outline-variant/30 flex flex-col justify-end p-8 min-h-[400px] md:min-h-full">
<div class="absolute inset-0 z-0 bg-surface-container-low transition-colors duration-500 group-hover:bg-surface-container">
<img alt="Minimalist skincare" class="w-full h-full object-cover opacity-60 mix-blend-multiply transition-transform duration-700 group-hover:scale-105 grayscale" data-alt="A close-up of a solitary, sleek glass bottle containing a clear skincare serum, resting on a textured, off-white plaster pedestal. The background is a vast, empty space bathed in bright, clinical white light. The image embodies a light-mode, architectural aesthetic, focusing purely on form, transparency, and a clinical sense of cleanliness." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPG30ve6Ld6NblZ1kyB2tLVIHKk_FfIjwu9gmhavGbpFg4H_wIhfu8hmBAoU4dx9FfijKEzrBYL9dMq1P6-CkPloZjhlGTXarTSZquCAN4Nyd-Ke_B26sFi2GW0-8c_VK5Q72b9LgfmG9w4u9VpipruP3l9SuN-hn6vNvsBQwu_ssUmfLTBgdGp4dZx09iAf_y-OG2eALE0D4XbxDA07mtyLSaFa7evwR2Xxdv4LsWyNfkkAKYsP5r8XGk9qjl6DE-s-Xb8fusX-g')}"/>
</div>
<div class="relative z-10">
<div class="inline-block border border-primary px-3 py-1 mb-4">
<span class="font-label-caps text-label-caps text-primary tracking-widest uppercase">Skincare</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary mb-2">Cellular Reset</h3>
<p class="font-body-md text-body-md text-secondary">A clinical approach to facial treatments, focusing on cellular regeneration and barrier repair without abrasive interventions.</p>
</div>
</div>
<!-- Service 3: Hair (Wide) -->
<div class="md:col-span-7 relative group overflow-hidden border border-outline-variant/30 flex flex-col justify-end p-8 min-h-[400px]">
<div class="absolute inset-0 z-0 bg-surface-container-low transition-colors duration-500 group-hover:bg-surface-container">
<img alt="Minimalist hair styling" class="w-full h-full object-cover opacity-40 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" data-alt="Abstract detail shot of perfectly straight, dark hair draped over a clean, white, minimalist chair back. The focus is entirely on the geometry and texture of the hair against the rigid lines of the furniture. The overall tone is desaturated, almost monochrome, conveying a sense of quiet elegance and rigorous control within a high-end salon environment." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkQ5nTzLzaXKWzgadyterTuhsH2ReF7_-YNLrNno7U15_CTtTu6IdJ8SX-QlkeGz-4Z2ugyiuIAPPlF9KlXMT_Xp65BMS0ncd_H9lmiXlRGKOzaUnteV70jQvKJ3K8WXkJ85IPNyMfMEiA7iBw8Zf1X7-MN5zNDgASWlAls1puyiMoCxi7vFAclON1J60xfqCYRM9krB6chYiwElqP_LUKm506cf_Y_NJE4TzbbdVSSzqslA6zYk-fE73nteJ5dxSTW_lObVn_aYI')}"/>
</div>
<div class="relative z-10">
<div class="inline-block border border-primary px-3 py-1 mb-4">
<span class="font-label-caps text-label-caps text-primary tracking-widest uppercase">Hair</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary mb-2">Structural Cutting</h3>
<p class="font-body-md text-body-md text-secondary max-w-sm">Bespoke geometric cutting techniques tailored to natural bone structure.</p>
</div>
</div>
</div>
</section>
<!-- Testimonial (Editorial typography) -->
<section class="py-section-padding bg-surface-container-lowest px-margin-mobile md:px-section-padding">
<div class="max-w-container-max mx-auto grid grid-cols-4 md:grid-cols-12 gap-gutter items-center">
<div class="col-span-4 md:col-span-8 md:col-start-3 text-center">
<span class="material-symbols-outlined text-outline/40 text-[48px] mb-8 block" style="font-variation-settings: 'FILL' 1;">format_quote</span>
<blockquote class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-8 leading-snug">
                        "An oasis of profound quiet. The meticulous attention to detail transforms a simple appointment into a meditative ritual."
                    </blockquote>
<cite class="font-label-caps text-label-caps text-secondary tracking-widest uppercase not-italic">
                        — E. L., Editor-in-Chief
                    </cite>
</div>
</div>
</section>
<!-- Booking CTA Section -->
<section class="py-[160px] bg-primary text-on-primary text-center px-margin-mobile" id="book">
<div class="max-w-2xl mx-auto flex flex-col items-center">
<h2 class="font-display-lg text-display-lg text-on-primary mb-stack-md tracking-tighter">Reserve Time</h2>
<p class="font-body-lg text-body-lg text-on-primary-fixed-variant mb-12">
                    Begin your ritual of silence. Appointments are highly limited.
                </p>
<a class="inline-flex items-center gap-4 bg-on-primary text-primary font-label-caps text-label-caps px-12 py-5 uppercase tracking-widest hover:bg-surface-variant transition-colors duration-300" href="#">
                    Book Now
                    <span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 0;">arrow_forward</span>
</a>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-surface dark:bg-surface-container-lowest border-t border-outline-variant/20 w-full">
<div class="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-section-padding py-stack-lg w-full max-w-container-max mx-auto gap-8">
<div class="font-display-lg text-headline-md text-primary lowercase tracking-tighter">
                silence
            </div>
<div class="text-secondary dark:text-on-surface-variant font-label-caps text-label-caps">
                © 2024 SILENCE ATELIER. ALL RIGHTS RESERVED.
            </div>
<div class="flex gap-8">
${salon.instagram_url ? `<a class="text-secondary font-label-caps text-label-caps hover:text-primary transition-colors duration-500 uppercase" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">Instagram</a>` : ''}
${salon.facebook_url ? `<a class="text-secondary font-label-caps text-label-caps hover:text-primary transition-colors duration-500 uppercase" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">Facebook</a>` : ''}
${salon.google_maps_url ? `<a class="text-secondary font-label-caps text-label-caps hover:text-primary transition-colors duration-500 uppercase" href="${htmlEscape(salon.google_maps_url)}" target="_blank" rel="noopener">Maps</a>` : ''}
</div>
</div>
</footer>
<!-- BottomNavBar (Mobile only, hidden as per requirements for non-destination pages, but kept for structural compliance if needed. Hiding on desktop) -->
<div class="fixed bottom-8 right-8 z-50 md:hidden hover:scale-105 transition-transform">
<a aria-label="WhatsApp" class="flex bg-primary text-on-primary p-4 rounded-full shadow-lg whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">chat</span>
</a>
</div>
<script>
        // Header scroll effect
        const header = document.getElementById('main-header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('shadow-sm');
                header.classList.replace('bg-surface/80', 'bg-surface');
            } else {
                header.classList.remove('shadow-sm');
                header.classList.replace('bg-surface', 'bg-surface/80');
            }
        });

        // Mobile Menu Toggle
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        let menuOpen = false;

        menuBtn.addEventListener('click', () => {
            menuOpen = !menuOpen;
            if (menuOpen) {
                mobileMenu.classList.remove('hidden');
                // Small delay to allow display:flex to apply before changing opacity
                setTimeout(() => {
                    mobileMenu.classList.remove('opacity-0');
                    mobileMenu.classList.add('opacity-100');
                    menuBtn.innerHTML = \`<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">close</span>\`;
                    document.body.style.overflow = 'hidden'; // Prevent scrolling
                }, 10);
            } else {
                mobileMenu.classList.remove('opacity-100');
                mobileMenu.classList.add('opacity-0');
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                    menuBtn.innerHTML = \`<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">menu</span>\`;
                    document.body.style.overflow = '';
                }, 300); // Match duration
            }
        });

        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if(menuOpen) menuBtn.click();
            });
        });
    </script>
</body></html>`;
}
