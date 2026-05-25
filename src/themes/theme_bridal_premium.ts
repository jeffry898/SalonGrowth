/**
 * SalonGrowth D1 Worker — Theme Template: theme_bridal_premium
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderBridalPremium(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="scroll-smooth" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Luxury Bridal Artistry</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&amp;family=Inter:wght@300;400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-primary-container": "#e0d2ff",
                        "surface-variant": "#e6e0e9",
                        "surface-container-lowest": "#ffffff",
                        "primary-fixed": "#e9ddff",
                        "surface-tint": "#6750a4",
                        "on-tertiary-container": "#503d00",
                        "secondary-container": "#e1d4fd",
                        "on-secondary-container": "#645a7d",
                        "on-tertiary-fixed-variant": "#594400",
                        "surface-bright": "#fdf7ff",
                        "on-primary": "#ffffff",
                        "primary": "${salon.primary_color || '#4f378a'}",
                        "on-primary-fixed": "#22005d",
                        "inverse-on-surface": "#f5eff7",
                        "secondary-fixed": "#e9ddff",
                        "on-tertiary": "#ffffff",
                        "tertiary-fixed-dim": "#e7c365",
                        "surface": "#fdf7ff",
                        "surface-container-high": "#ece6ee",
                        "inverse-primary": "#cfbcff",
                        "on-surface": "#1d1b20",
                        "on-primary-fixed-variant": "#4f378a",
                        "outline": "#7a7582",
                        "on-surface-variant": "#494551",
                        "primary-fixed-dim": "#cfbcff",
                        "surface-container-highest": "#e6e0e9",
                        "on-error-container": "#93000a",
                        "tertiary-fixed": "#ffdf93",
                        "surface-dim": "#ded8e0",
                        "on-secondary-fixed": "#1f1635",
                        "tertiary-container": "#c9a74d",
                        "background": "#fdf7ff",
                        "secondary": "${salon.secondary_color || '#63597c'}",
                        "secondary-fixed-dim": "#cdc0e9",
                        "error": "#ba1a1a",
                        "on-secondary-fixed-variant": "#4b4263",
                        "on-tertiary-fixed": "#241a00",
                        "on-background": "#1d1b20",
                        "inverse-surface": "#322f35",
                        "on-secondary": "#ffffff",
                        "outline-variant": "#cbc4d2",
                        "surface-container": "#f2ecf4",
                        "tertiary": "#765b00",
                        "primary-container": "#6750a4",
                        "on-error": "#ffffff",
                        "error-container": "#ffdad6",
                        "surface-container-low": "#f8f2fa"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "section-gap": "120px",
                        "stack-md": "16px",
                        "gutter": "24px",
                        "margin-desktop": "80px",
                        "stack-sm": "8px",
                        "margin-mobile": "24px",
                        "stack-lg": "32px"
                    },
                    "fontFamily": {
                        "display-lg": ["Playfair Display"],
                        "label-caps": ["Inter"],
                        "display-lg-mobile": ["Playfair Display"],
                        "headline-md": ["Playfair Display"],
                        "body-md": ["Inter"],
                        "body-lg": ["Inter"]
                    },
                    "fontSize": {
                        "display-lg": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "400" }],
                        "label-caps": ["12px", { "lineHeight": "1.0", "letterSpacing": "0.15em", "fontWeight": "500" }],
                        "display-lg-mobile": ["40px", { "lineHeight": "1.2", "fontWeight": "400" }],
                        "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "400" }],
                        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "300" }],
                        "body-lg": ["18px", { "lineHeight": "1.6", "letterSpacing": "0.01em", "fontWeight": "300" }]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
        }
        .material-symbols-outlined.fill {
            font-variation-settings: 'FILL' 1;
        }
        .hero-mask {
            mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%);
            -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%);
        }
    </style>
</head>
<body class="bg-background text-on-background font-body-md antialiased overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
<!-- Urgency Banner -->
<div class="bg-tertiary-container text-on-tertiary-container py-3 px-margin-mobile md:px-margin-desktop text-center font-label-caps z-[60] relative">
<p>Limited bridal dates available for 2024/2025. <a class="underline underline-offset-4 ml-2 hover:opacity-80 transition-opacity" href="/book-now/${salon.slug}">Inquire Now</a></p>
</div>
<!-- TopNavBar (Web) -->
<nav class="hidden md:block bg-surface/90 dark:bg-surface-dim/90 backdrop-blur-md fixed top-12 w-full z-50 shadow-[0_10px_40px_rgba(79,55,138,0.05)] transition-all duration-500 ease-in-out border-b-0">
<div class="flex justify-between items-center px-margin-desktop py-6 w-full max-w-[1440px] mx-auto">
<a class="flex items-center gap-3 font-display-lg text-display-lg text-primary dark:text-primary-fixed tracking-tighter" href="#" style="font-size: 32px; line-height: 1;">
  ${buildLogoBlock(salon, 'sm')}
  <span>${htmlEscape(salon.business_name)}</span>
</a>
<ul class="flex items-center gap-8">
<li><a class="font-label-caps text-label-caps text-primary dark:text-primary-fixed border-b border-primary/30 pb-1" href="#">Home</a></li>
<li><a class="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#services">Services</a></li>
<li><a class="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#services">Portfolio</a></li>
<li><a class="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#about">About</a></li>
<li><a class="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#about">Testimonials</a></li>
<li><a class="font-label-caps text-label-caps text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed transition-colors duration-300" href="#contact">Contact</a></li>
</ul>
<div class="flex items-center gap-6">
<a class="bg-primary text-on-primary font-label-caps text-label-caps px-6 py-3 rounded-DEFAULT hover:bg-primary/90 transition-colors" href="/book-now/${salon.slug}">Book Consultation</a>
</div>
</div>
</nav>
<!-- Main Content Canvas -->
<main class="pt-[140px] md:pt-[180px] pb-section-gap">
<!-- Hero Section -->
<section id="home" class="relative w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
<div class="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center min-h-[716px]">
<div class="md:col-span-5 z-10 flex flex-col justify-center order-2 md:order-1 pt-12 md:pt-0">
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-stack-md leading-tight">
                        ${htmlEscape(salon.business_name)}
                    </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-md">
                        ${htmlEscape(salon.hero_headline || salon.hero_subheadline || '')}
                    </p>
<div class="flex flex-col sm:flex-row gap-4">
<a class="bg-primary text-on-primary font-label-caps text-label-caps px-8 py-4 rounded-DEFAULT text-center hover:bg-primary/90 transition-colors w-fit" href="/book-now/${salon.slug}">
                            Book a Consultation
                        </a>
<a class="border border-outline-variant text-on-surface font-label-caps text-label-caps px-8 py-4 rounded-DEFAULT text-center hover:bg-surface-container transition-colors w-fit" href="#services">
                            View Portfolio
                        </a>
</div>
</div>
<div class="md:col-span-7 relative h-[512px] md:h-[819px] w-full order-1 md:order-2 rounded-xl overflow-hidden shadow-[0_30px_60px_rgba(79,55,138,0.08)]">
<img alt="Bridal preparation" class="w-full h-full object-cover" data-alt="A cinematic, softly lit portrait of a bride getting her makeup done on her wedding morning. The scene is bathed in natural, ethereal light coming from a large window. The color palette is composed of soft ivory, blush, and warm taupe tones, embodying a minimalist-editorial and highly romantic aesthetic. The focus is on the delicate details of the bride's features and the artisan's careful touch, conveying serenity and once-in-a-lifetime luxury." src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDH5k8sQotFioLlYjlOD1KXwlB-Fauh9Wvwt7XrpwwShTjYPmNta6ulHW__H-8sSr-hiZTlo-t5g8V4NbSMgeNCL2dfiinKTmqfr1I4zWHeSeybDDn97DrHz5-FDsOuHuw70lIc--dRtT7Wztlh9iFa1cIQ6ECUaqDyxrvbzYVFuVw1fPZt6jqDd5B1zUhwgF9C-AyBgTWbI-thMnuv6BTw2cNy0PcLNxiJgy_RvDuuzAcmxoseEmSMcy99-StWknyZPX9RKar9mQQ')}"/>
</div>
</div>
</section>
<!-- Trust Stats Strip -->
<section id="about" class="bg-surface-container-low py-16 px-margin-mobile md:px-margin-desktop mb-section-gap">
<div class="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
<div class="flex flex-col items-center justify-center p-6">
<span class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-2">500+</span>
<span class="font-label-caps text-label-caps text-on-surface-variant">Brides Served</span>
</div>
<div class="flex flex-col items-center justify-center p-6 border-l border-outline-variant/30">
<span class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-2">10</span>
<span class="font-label-caps text-label-caps text-on-surface-variant">Years of Artistry</span>
</div>
<div class="flex flex-col items-center justify-center p-6 border-l border-outline-variant/30">
<span class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-2">5★</span>
<span class="font-label-caps text-label-caps text-on-surface-variant">Client Rating</span>
</div>
<div class="flex flex-col items-center justify-center p-6 border-l border-outline-variant/30">
<span class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-2">3</span>
<span class="font-label-caps text-label-caps text-on-surface-variant">Industry Awards</span>
</div>
</div>
</section>
<!-- Bridal Packages Teaser (Bento Grid) -->
<section class="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap" id="services">
<div class="text-center mb-16">
<h2 class="font-headline-md text-headline-md text-on-surface mb-4">Curated Experiences</h2>
<p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">Discover our bespoke bridal styling packages, designed to ensure you radiate confidence and timeless beauty on your most important day.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<!-- Package 1 -->
<div class="group relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer">
<img alt="The Signature Package" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A close-up, elegant shot of a bride's intricate updo hairstyle, adorned with delicate pearl pins. The lighting is soft and flattering, highlighting the texture and artistry of the hair. The background is a blurred, light blush tone, maintaining the minimalist-editorial style. The overall feel is sophisticated, classic, and luxurious." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPpAdIXNpL-DTx-pUxMgnLhuulHkbCy0d3LaFNuw1B-802v8UE3Nl_wWeX3egGNC93Hh1QTXPy070zLT-6ODFuAavfwOYPTziKW6iLenx7tNVhLS_h9iOxMhC-kPnPpqLww-73rlYLWwJM8bavt0Bo6q6DfMYgbz1_hQfQZJ8Cnbt6sAqVASbXiU_LA2G-yz9UOckh8P2CFqOk7IWIZRehqxCj0Mdv76Hh4jk-_3XoKjQBKFyXEUYixuU8t6PiX4Aq0zn-Kj6uWy0')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-8">
<span class="bg-surface-container/90 backdrop-blur-sm text-on-surface font-label-caps text-label-caps px-3 py-1 rounded-full w-fit mb-4">The Essential</span>
<h3 class="font-headline-md text-headline-md text-white mb-2">Signature Styling</h3>
<p class="font-body-md text-body-md text-white/90 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">Perfect for the intimate celebration. Includes trial and day-of styling.</p>
<a class="text-white font-label-caps text-label-caps flex items-center gap-2 group-hover:gap-4 transition-all" href="#services"><span class="material-symbols-outlined text-sm">arrow_forward</span> Explore</a>
</div>
</div>
<!-- Package 2 -->
<div class="group relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer md:-translate-y-8">
<img alt="The Luxury Package" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A stunning, editorial-style portrait of a bride with flawless, luminous makeup and loose, romantic waves. She is looking slightly off-camera with a serene expression. The lighting mimics natural golden hour sunlight filtering into a luxury bridal suite. The aesthetic relies on warm ivory and soft taupe colors, conveying high-end bridal beauty." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAqxtQ7S18xqvfsQ_BBxStckzo12ihNk1SM7oZVAbQDDk9Si93yx3Fnrl7Tny58zBIMrVTijf6rSzAG3Vbcg4VQDw0eLXg1exWd3dy3AUuSWtrARbneWbEnIdUolXdl8PwhYaT8BdZkQiOWPlmQ-FkVGkt5ig6WycCPseEE9p8nylJ7Z6pbnm2tI7fnYttIJ6SU-tHTqdGr62Vo6Wm9YiEhYRogvJLuOLvYGJCIHsW9YWWmSjRwqUYPq6krROtcgo7g6PVUynhP68')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-8">
<span class="bg-primary/90 backdrop-blur-sm text-on-primary font-label-caps text-label-caps px-3 py-1 rounded-full w-fit mb-4">Most Popular</span>
<h3 class="font-headline-md text-headline-md text-white mb-2">The Editorial</h3>
<p class="font-body-md text-body-md text-white/90 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">Comprehensive care for you and your bridal party, lasting all day.</p>
<a class="text-white font-label-caps text-label-caps flex items-center gap-2 group-hover:gap-4 transition-all" href="#services"><span class="material-symbols-outlined text-sm">arrow_forward</span> Explore</a>
</div>
</div>
<!-- Package 3 -->
<div class="group relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer">
<img alt="The Destination Package" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="An atmospheric, wide shot capturing the delicate details of a wedding dress hanging in a beautiful, minimalist room alongside a curated layout of makeup brushes and beauty products. The setting feels luxurious, spacious, and bathed in bright, soft white light. The image embodies the once-in-a-lifetime anticipation of a luxury destination wedding." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjQ66TAULF4iIySUK3NR2tfYo_COHhFf6EQCFusC0jPx3IuL8hihCQ5Q0Ms3lpfzyGyp45g5p-mNFQF3Vj1XOfHCyA8WE4PAx-u8POaqAQySXy8zm6ezwJaGN-s39vmWVBiVItgRRIJAMzX1Jv4Z80TNSzROPA1txdY4IX1je4ZfXQCbDgJmoB3OrAZzhCy2AXitMBAEmx7cWa0yd1C8It5l5gRVwfvsL6IyAQuqfKhyTWNPvOeWAXpwd5O3q2xZiMvDKw6JNVx0g')}"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-8">
<span class="bg-surface-container/90 backdrop-blur-sm text-on-surface font-label-caps text-label-caps px-3 py-1 rounded-full w-fit mb-4">Bespoke</span>
<h3 class="font-headline-md text-headline-md text-white mb-2">Destination Beauty</h3>
<p class="font-body-md text-body-md text-white/90 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">Exclusive on-location artistry for your luxury destination wedding.</p>
<a class="text-white font-label-caps text-label-caps flex items-center gap-2 group-hover:gap-4 transition-all" href="#services"><span class="material-symbols-outlined text-sm">arrow_forward</span> Explore</a>
</div>
</div>
</div>
</section>
</main>
<!-- BottomNavBar (Mobile) -->
<nav class="md:hidden fixed bottom-0 w-full z-50 bg-surface/95 dark:bg-surface-dim/95 backdrop-blur-lg border-t-0 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] scale-100 active:scale-90 transition-transform">
<div class="flex justify-around items-center py-4 px-margin-mobile">
<a class="text-on-surface-variant dark:text-surface-variant flex flex-col items-center gap-1 active:scale-95" href="#services">
<span class="material-symbols-outlined" data-icon="auto_awesome">auto_awesome</span>
<span class="font-label-caps text-label-caps">Services</span>
</a>
<a class="text-on-surface-variant dark:text-surface-variant flex flex-col items-center gap-1 active:scale-95" href="#services">
<span class="material-symbols-outlined" data-icon="photo_library">photo_library</span>
<span class="font-label-caps text-label-caps">Gallery</span>
</a>
<a class="text-primary dark:text-primary-fixed flex flex-col items-center gap-1 active:scale-95 whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}">
<span class="material-symbols-outlined fill" data-icon="calendar_month">calendar_month</span>
<span class="font-label-caps text-label-caps">Book</span>
</a>
<a class="text-on-surface-variant dark:text-surface-variant flex flex-col items-center gap-1 active:scale-95" href="#contact">
<span class="material-symbols-outlined" data-icon="mail">mail</span>
<span class="font-label-caps text-label-caps">Contact</span>
</a>
</div>
</nav>

<!-- Luxury Contact Footer -->
<footer id="contact" class="bg-surface-container-low py-16 px-margin-mobile md:px-margin-desktop border-t border-outline-variant/30 text-center">
  <div class="max-w-[1200px] mx-auto">
    <h2 class="flex items-center justify-center gap-3 font-display-lg text-primary mb-4" style="font-size: 28px; line-height: 1;">
      ${buildLogoBlock(salon, 'sm')}
      <span>${htmlEscape(salon.business_name)}</span>
    </h2>
    <p class="text-on-surface-variant max-w-md mx-auto mb-8 font-body-md">Located in ${htmlEscape(salon.city || '')}. Elevating bridal beauty and premium styling services.</p>
    <div class="flex justify-center gap-8 mb-8 text-xs font-label-caps tracking-widest uppercase">
      <a href="#" class="hover:text-primary transition-colors">Home</a>
      <a href="#services" class="hover:text-primary transition-colors">Services</a>
      <a href="/book-now/${salon.slug}" class="hover:text-primary transition-colors">Book Now</a>
    </div>
    <div class="flex justify-center gap-6 mb-8 text-xs font-label-caps tracking-widest uppercase">
      ${salon.instagram_url ? `<a href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener" class="hover:text-primary transition-colors">Instagram</a>` : ''}
      ${salon.facebook_url ? `<a href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener" class="hover:text-primary transition-colors">Facebook</a>` : ''}
    </div>
    <p class="text-xs text-slate-500">© ${new Date().getFullYear()} ${htmlEscape(salon.business_name)}. Powered by SalonGrowth.</p>
  </div>
</footer>

</body></html>`;
}
