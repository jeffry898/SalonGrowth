/**
 * SalonGrowth D1 Worker — Theme Template: theme_nails_boutique
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderNailsBoutique(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="scroll-smooth" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Modern Nail Boutique</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&amp;family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-secondary-container": "#7a532a",
                        "on-error": "#ffffff",
                        "primary-fixed-dim": "#c8c6c6",
                        "on-background": "#1b1c19",
                        "surface-dim": "#dbdad5",
                        "on-error-container": "#93000a",
                        "on-secondary": "#ffffff",
                        "on-tertiary": "#ffffff",
                        "on-tertiary-container": "#97939a",
                        "outline": "#747878",
                        "on-tertiary-fixed-variant": "#48464c",
                        "tertiary-fixed": "#e6e1e8",
                        "secondary-fixed": "#ffdcbd",
                        "secondary-container": "#ffca98",
                        "tertiary-container": "#2e2c32",
                        "on-primary-fixed-variant": "#474747",
                        "surface-container-low": "#f5f4ef",
                        "secondary": "${salon.secondary_color || '#7d562d'}",
                        "on-primary-fixed": "#1b1c1c",
                        "primary": "${salon.primary_color || '#181919'}",
                        "error-container": "#ffdad6",
                        "surface-container": "#efeee9",
                        "tertiary": "#19181d",
                        "surface-container-highest": "#e3e3de",
                        "on-secondary-fixed": "#2c1600",
                        "inverse-primary": "#c8c6c6",
                        "surface-container-high": "#e9e8e3",
                        "tertiary-fixed-dim": "#cac5cc",
                        "on-surface": "#1b1c19",
                        "surface-variant": "#e3e3de",
                        "surface-bright": "#faf9f4",
                        "outline-variant": "#c4c7c7",
                        "on-secondary-fixed-variant": "#623f18",
                        "on-primary-container": "#959494",
                        "on-primary": "#ffffff",
                        "background": "#faf9f4",
                        "inverse-surface": "#30312e",
                        "error": "#ba1a1a",
                        "secondary-fixed-dim": "#f0bd8b",
                        "surface": "#faf9f4",
                        "on-tertiary-fixed": "#1d1b20",
                        "primary-container": "#2d2d2d",
                        "inverse-on-surface": "#f2f1ec",
                        "surface-container-lowest": "#ffffff",
                        "on-surface-variant": "#444748",
                        "primary-fixed": "#e4e2e1",
                        "surface-tint": "#5f5e5e"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "margin-mobile": "20px",
                        "gutter": "24px",
                        "section-gap": "120px",
                        "section-gap-mobile": "64px",
                        "base": "8px",
                        "container-max": "1280px"
                    },
                    "fontFamily": {
                        "headline-sm": ["Bricolage Grotesque"],
                        "button-text": ["Plus Jakarta Sans"],
                        "display-lg-mobile": ["Bricolage Grotesque"],
                        "display-lg": ["Bricolage Grotesque"],
                        "headline-md": ["Bricolage Grotesque"],
                        "label-caps": ["Plus Jakarta Sans"],
                        "body-md": ["Plus Jakarta Sans"],
                        "body-lg": ["Plus Jakarta Sans"]
                    },
                    "fontSize": {
                        "headline-sm": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
                        "button-text": ["14px", { "lineHeight": "1.0", "fontWeight": "600" }],
                        "display-lg-mobile": ["40px", { "lineHeight": "1.1", "fontWeight": "800" }],
                        "display-lg": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800" }],
                        "headline-md": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
                        "label-caps": ["12px", { "lineHeight": "1.0", "letterSpacing": "0.1em", "fontWeight": "700" }],
                        "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
                        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .glass-panel {
            background: rgba(250, 249, 244, 0.8);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
        }
        .text-gradient {
            background: linear-gradient(to right, #181919, #7d562d);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    </style>
</head>
<body class="bg-surface text-on-surface antialiased overflow-x-hidden selection:bg-secondary selection:text-on-secondary">
<!-- TopNavBar (Shared Component) -->
<nav class="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-none shadow-[0_20px_40px_rgba(212,163,115,0.12)] transition-all duration-300" id="navbar">
<div class="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-gutter py-4">
<a class="font-headline-sm text-headline-sm font-bold tracking-tight text-primary uppercase" href="#">
                ${htmlEscape(salon.business_name)}
            </a>
<div class="hidden md:flex items-center gap-8">
<a class="font-label-caps text-label-caps text-primary border-b-2 border-primary pb-1 uppercase tracking-widest hover:scale-105 transition-transform duration-200" href="#">Home</a>
<a class="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase tracking-widest hover:scale-105 transition-transform duration-200" href="#">Menu</a>
<a class="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase tracking-widest hover:scale-105 transition-transform duration-200" href="#gallery">Gallery</a>
<a class="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase tracking-widest hover:scale-105 transition-transform duration-200" href="#about">About</a>
<a class="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase tracking-widest hover:scale-105 transition-transform duration-200" href="#contact">Contact</a>
</div>
<div class="flex items-center gap-4">
<button class="hidden md:block px-6 py-3 bg-primary text-on-primary rounded-full font-button-text text-button-text hover:bg-secondary transition-colors duration-300 uppercase tracking-wider active:scale-95">
                    Book Now
                </button>
<button aria-label="Open Menu" class="md:hidden text-primary">
<span class="material-symbols-outlined" style="font-size: 28px;">menu</span>
</button>
</div>
</div>
</nav>
<!-- 1. Editorial Hero -->
<header class="relative min-h-[921px] flex items-center pt-20 overflow-hidden">
<div class="absolute inset-0 w-full h-full">
<img alt="High fashion photography of a woman's hands with intricate, glossy long stiletto nails resting against soft draped silk. The lighting is editorial and soft, casting gentle shadows that highlight the pristine manicure. The overall color palette is warm, featuring sophisticated blush, beige, and cream tones, evoking a high-end luxury nail salon aesthetic." class="w-full h-full object-cover object-center opacity-90 scale-105 transform origin-center animate-[kenburns_20s_ease-out_infinite_alternate]" data-alt="High fashion photography of a woman's hands with intricate, glossy long stiletto nails resting against soft draped silk. The lighting is editorial and soft, casting gentle shadows that highlight the pristine manicure. The overall color palette is warm, featuring sophisticated blush, beige, and cream tones, evoking a high-end luxury nail salon aesthetic." src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBF3MUCLiMUniTlY0Pi_Nmbhf55xbfdxqjyhwRfm2GXwX9xrCKg35g96_y7BE4bS2oE2W-3Vnqi2pNNWfEBVyetXzvjPI9800LP_cbtFMMiMbpyeFlp7GbrR9EgXMZBItIIOLIfYZObO4vmgwyCbafP_d6P90V8bVAGsLAKgyCs-z5kmgcJkSZjtsGuJSX759mbT6Tff4awhOuTBlnMyez-_TFgn-KVTIfdHaZNGBlKcD0tOICX81XaduBt2dLglLBqN_X-P_S8buk')}"/>
<div class="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/50 to-transparent"></div>
</div>
<div class="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-gutter w-full">
<div class="max-w-2xl">
<h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-6 animate-[fade-in-up_1s_ease-out]">
                    ${htmlEscape(salon.business_name)}
                </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-lg animate-[fade-in-up_1s_ease-out_0.2s_both]">
                    ${htmlEscape(salon.hero_headline || salon.hero_subheadline || '')}
                </p>
<div class="flex flex-col sm:flex-row gap-4 animate-[fade-in-up_1s_ease-out_0.4s_both]">
<a class="inline-flex justify-center items-center px-8 py-4 bg-primary text-on-primary rounded-full font-button-text text-button-text hover:bg-secondary transition-all duration-300 uppercase tracking-widest shadow-lg hover:shadow-xl active:scale-95 group" href="#menu">
                        View Nail Menu
                        <span class="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
</div>
</div>
</div>
</header>
<!-- 2. Trust Strip -->
<section id="about" class="py-12 border-b border-surface-variant bg-surface">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
<div class="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center divide-x-0 md:divide-x divide-surface-variant">
<div class="p-4">
<p class="font-headline-md text-headline-md text-primary mb-2">10+</p>
<p class="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Years Experience</p>
</div>
<div class="p-4">
<p class="font-headline-md text-headline-md text-primary mb-2">5k+</p>
<p class="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Happy Clients</p>
</div>
<div class="p-4">
<p class="font-headline-md text-headline-md text-primary mb-2">15</p>
<p class="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Master Artists</p>
</div>
<div class="p-4">
<p class="font-headline-md text-headline-md text-primary mb-2">Award</p>
<p class="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Winning Salon</p>
</div>
</div>
</div>
</section>
<!-- 3. Category Grid -->
<section class="py-section-gap-mobile md:py-section-gap bg-surface-bright" id="menu">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
<div class="text-center mb-16">
<h2 class="font-headline-md text-headline-md text-primary mb-4">Our Expertise</h2>
<p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">Curated services for the modern aesthetic.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<!-- Card 1 -->
<div class="group relative overflow-hidden rounded-xl bg-surface shadow-[0_20px_40px_rgba(212,163,115,0.05)] hover:shadow-[0_20px_40px_rgba(212,163,115,0.12)] transition-all duration-500 transform hover:-translate-y-2">
<div class="aspect-[4/5] overflow-hidden">
<img alt="Close up of a perfect, glossy nude gel manicure. The lighting is soft and flattering, highlighting the smooth curve of the nail and the healthy cuticles. The background is a soft, out-of-focus beige, emphasizing a clean, minimalist, high-end salon look." class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="Close up of a perfect, glossy nude gel manicure. The lighting is soft and flattering, highlighting the smooth curve of the nail and the healthy cuticles. The background is a soft, out-of-focus beige, emphasizing a clean, minimalist, high-end salon look." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMTUhX6aiuS0_KkNr2Y5Y4OTSlzzPIVMz2MGZvt1K1t5sd1-IIQlfM2oPl5ISOn2pk_4PHl5BH88LwJBpiImg-NAKi_5AZa19y-FHRMPXEj3DdATK4XK8VsSkZAzcETuCBWYvSZBIGCCFGB76OnGutFXTBNCYi66kAhICc8QwaHienaHSxcfk-HCOagR-Yzq9S9NMqC0CICY1RoKXjhABwnPcEJ1kH6MLCXp0Z7JCIsnrbx2ZCyC9Gl0AyTNzxJehokFZYfBkbgK8')}"/>
</div>
<div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<div class="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col justify-end h-full">
<h3 class="font-headline-sm text-headline-sm text-on-primary mb-2 drop-shadow-md">${htmlEscape(salon.service_category_1 || 'Hair Cut & Styling')}</h3>
<p class="font-body-md text-body-md text-on-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Flawless, long-lasting color with a mirror-like finish.</p>
<button class="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 inline-flex items-center text-secondary-container font-button-text text-button-text uppercase tracking-widest hover:text-secondary-fixed">
                            Explore <span class="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
</button>
</div>
</div>
<!-- Card 2 -->
<div class="group relative overflow-hidden rounded-xl bg-surface shadow-[0_20px_40px_rgba(212,163,115,0.05)] hover:shadow-[0_20px_40px_rgba(212,163,115,0.12)] transition-all duration-500 transform hover:-translate-y-2 md:translate-y-8">
<div class="aspect-[4/5] overflow-hidden">
<img alt="Dramatic, sculpted acrylic nail extensions in a striking almond shape. The nails are painted in a deep, glossy oxblood red. The hands are posed elegantly against a textured, warm neutral backdrop. The lighting is moody and editorial, creating a sophisticated and bold statement." class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="Dramatic, sculpted acrylic nail extensions in a striking almond shape. The nails are painted in a deep, glossy oxblood red. The hands are posed elegantly against a textured, warm neutral backdrop. The lighting is moody and editorial, creating a sophisticated and bold statement." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZjfqsREDKBDLBnK6EUR1QMcJmAT2xjaM8eEeeuuPxewPc-g1wsSuk7DWRSjpvo0Z0xKWevbPXJjN2_VjPezDwiKt0mOgUbbeDKY4CjPQrJFSa2yWIXPjfoR3Zm28S0lx8ZFgJREkZADFKuQObZmTj2PuFe-iHScEJsWAuL6Tr25fqKr6CpU9R9871SjNdu3CtV18z094gF6B8tTRaDEmTDL70AiyRCxkhWH4nPhojTQKAjiyvFeKjJMjDJaPX_gA4sPPyDRK6p6c')}"/>
</div>
<div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<div class="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col justify-end h-full">
<h3 class="font-headline-sm text-headline-sm text-on-primary mb-2 drop-shadow-md">${htmlEscape(salon.service_category_2 || 'Hair Color & Highlights')}</h3>
<p class="font-body-md text-body-md text-on-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Custom length and shape for a dramatic, structural look.</p>
<button class="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 inline-flex items-center text-secondary-container font-button-text text-button-text uppercase tracking-widest hover:text-secondary-fixed">
                            Explore <span class="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
</button>
</div>
</div>
<!-- Card 3 -->
<div class="group relative overflow-hidden rounded-xl bg-surface shadow-[0_20px_40px_rgba(212,163,115,0.05)] hover:shadow-[0_20px_40px_rgba(212,163,115,0.12)] transition-all duration-500 transform hover:-translate-y-2">
<div class="aspect-[4/5] overflow-hidden">
<img alt="Intricate luxury nail art featuring delicate gold foil accents and minimalist geometric linework over a sheer pink base. The photo is a macro shot, focusing tightly on the artistry and precision. The lighting is bright and clean, enhancing the reflective quality of the gold foil against a soft pastel background." class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="Intricate luxury nail art featuring delicate gold foil accents and minimalist geometric linework over a sheer pink base. The photo is a macro shot, focusing tightly on the artistry and precision. The lighting is bright and clean, enhancing the reflective quality of the gold foil against a soft pastel background." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmIFHQcz9VLU4yYbaN95mT7OXGKyUPRPdM9zymcxAppqoeqnEWqPGbeNHIL_-Fdi8pFIB56E17yqiZ-il672fn-_BXxEPMhHB3WxnyLqPtVs1K_rhj10wBSPrdam-X-Q_7t_ZwFKCSP64_a4w2Et3sLYQvbQQKbhAvfP-rAC4hDLGly9I2SXfO0EJzm3Bm3qUzzB0AsVaodE9UbWZAIZTzZeq0-BXrEiLV8zlIn1PbOLETfPe1_REpfvAfMbdLBWh3ZhsnH5jvElQ')}"/>
</div>
<div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<div class="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col justify-end h-full">
<h3 class="font-headline-sm text-headline-sm text-on-primary mb-2 drop-shadow-md">${htmlEscape(salon.service_category_3 || 'Restorative Treatments')}</h3>
<p class="font-body-md text-body-md text-on-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Bespoke designs, from minimalist lines to intricate embellishments.</p>
<button class="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 inline-flex items-center text-secondary-container font-button-text text-button-text uppercase tracking-widest hover:text-secondary-fixed">
                            Explore <span class="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
</button>
</div>
</div>
</div>
</div>
</section>
<!-- Footer (Shared Component) -->
<footer id="contact" class="bg-surface-container-low w-full pt-section-gap-mobile pb-8 md:pt-section-gap">
<div class="grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto px-margin-mobile md:px-gutter mb-12">
<div class="col-span-1 md:col-span-1">
<h4 class="flex items-center gap-2 font-headline-md text-headline-md font-extrabold text-primary mb-4 uppercase">
      ${buildLogoBlock(salon, 'sm')}
      <span>${htmlEscape(salon.business_name)}</span>
    </h4>
<p class="font-body-md text-body-md text-on-surface-variant mb-6">Artistry in every detail.</p>
</div>
<div>
<h5 class="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-4">Visit Us</h5>
<ul class="space-y-3">
<li><a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-200 focus:ring-2 focus:ring-secondary-container" href="#">${htmlEscape(salon.address || '')}</a></li>
<li><a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-200 focus:ring-2 focus:ring-secondary-container" href="#">${htmlEscape(salon.hours || 'Mon - Sat: 9:00 AM - 7:00 PM | Sun: Closed')}</a></li>
</ul>
</div>
<div>
<h5 class="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-4">Contact</h5>
<ul class="space-y-3">
<li><a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-200 focus:ring-2 focus:ring-secondary-container" href="#">${htmlEscape(salon.phone_primary || '')}</a></li>
<li><a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-200 focus:ring-2 focus:ring-secondary-container" href="#">Email Us</a></li>
</ul>
</div>
<div>
<h5 class="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-4">Social</h5>
<ul class="space-y-3">
${salon.instagram_url ? `<li><a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-200 focus:ring-2 focus:ring-secondary-container" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">Instagram</a></li>` : ''}
${salon.facebook_url ? `<li><a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-200 focus:ring-2 focus:ring-secondary-container" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">Facebook</a></li>` : ''}
${salon.google_maps_url ? `<li><a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-200 focus:ring-2 focus:ring-secondary-container" href="${htmlEscape(salon.google_maps_url)}" target="_blank" rel="noopener">Google Maps</a></li>` : ''}
</ul>
</div>
</div>
<div class="max-w-container-max mx-auto px-margin-mobile md:px-gutter pt-8 border-t border-surface-variant flex flex-col md:flex-row justify-between items-center">
<p class="font-body-md text-body-md text-on-surface-variant text-sm">© 2024 ${htmlEscape(salon.business_name)}. Artistry in every detail.</p>
<div class="flex gap-4 mt-4 md:mt-0">
<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary text-sm" href="#">Privacy Policy</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary text-sm" href="#">Terms of Service</a>
</div>
</div>
</footer>
<!-- Floating WhatsApp CTA -->
<a class="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-surface rounded-full shadow-[0_10px_30px_rgba(212,163,115,0.3)] hover:scale-110 transition-transform duration-300 group border border-surface-variant whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}">
<span class="material-symbols-outlined text-[#25D366]" style="font-size: 28px;">chat</span>
<!-- Tooltip -->
<span class="absolute right-full mr-4 bg-surface-container-high text-on-surface px-4 py-2 rounded-lg font-label-caps text-label-caps whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md">
            Chat with a Stylist
        </span>
</a>
<style>
        @keyframes fade-in-up {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        @keyframes kenburns {
            from { transform: scale(1.05); }
            to { transform: scale(1.1); }
        }
    </style>
<script>
        // Subtle nav shadow on scroll
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.classList.add('shadow-[0_20px_40px_rgba(212,163,115,0.12)]');
                navbar.classList.remove('shadow-sm');
            } else {
                navbar.classList.remove('shadow-[0_20px_40px_rgba(212,163,115,0.12)]');
                navbar.classList.add('shadow-sm');
            }
        });
    </script>
</body></html>`;
}
