/**
 * SalonGrowth D1 Worker — Theme Template: theme_multi_branch_chain
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderMultiBranchChain(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Homepage</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&amp;family=Plus+Jakarta+Sans:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "background": "#f7f9fb",
                        "on-error-container": "#93000a",
                        "surface-variant": "#e0e3e5",
                        "on-secondary-container": "#785a1a",
                        "on-secondary-fixed": "#261900",
                        "on-secondary": "#ffffff",
                        "on-tertiary-fixed-variant": "#38485d",
                        "primary-fixed-dim": "#bec6e0",
                        "tertiary-container": "#0b1c30",
                        "on-error": "#ffffff",
                        "on-surface-variant": "#45464d",
                        "primary-fixed": "#dae2fd",
                        "error-container": "#ffdad6",
                        "surface-container-highest": "#e0e3e5",
                        "outline": "#76777d",
                        "surface-container-high": "#e6e8ea",
                        "secondary-fixed": "#ffdea5",
                        "primary": "${salon.primary_color || '#000000'}",
                        "outline-variant": "#c6c6cd",
                        "secondary-container": "#fed488",
                        "surface": "#f7f9fb",
                        "on-tertiary-container": "#75859d",
                        "surface-container-low": "#f2f4f6",
                        "surface-container": "#eceef0",
                        "tertiary-fixed": "#d3e4fe",
                        "on-primary": "#ffffff",
                        "surface-tint": "#565e74",
                        "tertiary": "#000000",
                        "on-secondary-fixed-variant": "#5d4201",
                        "on-primary-fixed": "#131b2e",
                        "inverse-on-surface": "#eff1f3",
                        "surface-dim": "#d8dadc",
                        "on-tertiary": "#ffffff",
                        "surface-container-lowest": "#ffffff",
                        "on-primary-container": "#7c839b",
                        "on-surface": "#191c1e",
                        "secondary": "${salon.secondary_color || '#775a19'}",
                        "tertiary-fixed-dim": "#b7c8e1",
                        "on-primary-fixed-variant": "#3f465c",
                        "inverse-primary": "#bec6e0",
                        "inverse-surface": "#2d3133",
                        "secondary-fixed-dim": "#e9c176",
                        "surface-bright": "#f7f9fb",
                        "primary-container": "#131b2e",
                        "error": "#ba1a1a",
                        "on-tertiary-fixed": "#0b1c30",
                        "on-background": "#191c1e"
                    },
                    borderRadius: {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    spacing: {
                        "base": "8px",
                        "container-max": "1280px",
                        "margin-mobile": "16px",
                        "section-padding": "80px",
                        "gutter": "24px"
                    },
                    fontFamily: {
                        "display-lg": ["Plus Jakarta Sans"],
                        "display-lg-mobile": ["Plus Jakarta Sans"],
                        "body-lg": ["Hanken Grotesk"],
                        "body-md": ["Hanken Grotesk"],
                        "label-sm": ["Hanken Grotesk"],
                        "headline-md": ["Plus Jakarta Sans"]
                    },
                    fontSize: {
                        "display-lg": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                        "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
                        "label-sm": ["12px", { "lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }]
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
            font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .ghost-border {
            border: 1px solid #E2E8F0;
        }
        .hover-lift {
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-lift:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px -5px rgba(15, 23, 42, 0.04);
        }
    </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex flex-col antialiased">
<!-- TopNavBar -->
<nav class="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-md border-b border-outline-variant shadow-sm transition-all duration-300 h-20" id="main-nav">
<div class="flex justify-between items-center w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto h-full">
<div class="font-display-lg text-headline-md font-bold tracking-tight text-primary flex items-center gap-2">
                ${buildLogoBlock(salon, 'sm')}
                <span>${htmlEscape(salon.business_name)}</span>
            </div>
<div class="hidden md:flex items-center space-x-8">
<a class="text-primary border-b-2 border-secondary-fixed pb-1 font-semibold hover:bg-surface-container-low transition-all" href="#">Home</a>
<a class="text-on-surface-variant hover:text-primary transition-colors duration-200 hover:bg-surface-container-low px-2 py-1 rounded" href="#">Branches</a>
<a class="text-on-surface-variant hover:text-primary transition-colors duration-200 hover:bg-surface-container-low px-2 py-1 rounded" href="#services">Services</a>
<a class="text-on-surface-variant hover:text-primary transition-colors duration-200 hover:bg-surface-container-low px-2 py-1 rounded" href="#gallery">Gallery</a>
<a class="text-on-surface-variant hover:text-primary transition-colors duration-200 hover:bg-surface-container-low px-2 py-1 rounded" href="#about">About</a>
<a class="text-on-surface-variant hover:text-primary transition-colors duration-200 hover:bg-surface-container-low px-2 py-1 rounded" href="#contact">Contact</a>
</div>
<div class="flex items-center space-x-4">
<button class="hidden md:block font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">Select Branch</button>
<button class="bg-secondary text-on-secondary px-6 py-2.5 rounded hover:opacity-90 transition-opacity font-label-sm text-label-sm shadow-sm active:scale-95 duration-150 ease-in-out">
                    Book Now
                </button>
</div>
</div>
</nav>
<!-- Main Content Canvas -->
<main class="flex-grow pt-20">
<!-- Hero Section -->
<section id="home" class="relative w-full h-[819px] min-h-[600px] flex items-center bg-surface-container-lowest">
<div class="absolute inset-0 z-0">
<img alt="Hero Image" class="w-full h-full object-cover object-center opacity-90" data-alt="A luxurious, high-end hair salon interior bathed in warm, soft natural light. The space features modern minimalist design with sleek styling stations, large clean mirrors, and subtle gold accents. The atmosphere conveys corporate elegance and professional excellence, aligning with a light-mode, premium aesthetic." src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXcpxYu218cPMcqLkQz7QRDr7PcOJMQjsFVfHfem6JBd9E_6Hc26tNUQku8b0OhxrqLhWlo1fjPV4oqth-PF11JPQsLkUx5GPI8j_56IZOsl4lo9wG10V1jmSnude_5tFqaGuzRF3sYXDPAZ5IX2P9Y8Uc1PBz6dRTU6R-13tA0AhoaULF6kqTeLhv2AXX7oVpSup4nslWQrO9fv6hAZEv0N9YX0r8o10fw0jeGk516WFxZakgEB7WNW62f7iOlCgffJaLFswlK68')}"/>
<div class="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent"></div>
</div>
<div class="relative z-10 w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto">
<div class="max-w-2xl">
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
                        ${htmlEscape(salon.hero_headline || salon.hero_subheadline || '')}
                    </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-xl">
                        Experience unparalleled service and corporate elegance across our premium locations. We set the standard for professional grooming and refined aesthetics.
                    </p>
<div class="flex flex-col sm:flex-row gap-4">
<button class="bg-primary text-on-primary px-8 py-4 rounded font-label-sm text-label-sm hover:opacity-90 transition-opacity shadow-sm flex items-center justify-center gap-2">
<span>Book an Appointment</span>
<span class="material-symbols-outlined text-[18px]">calendar_today</span>
</button>
<button class="border border-secondary text-secondary bg-surface/50 backdrop-blur-sm px-8 py-4 rounded font-label-sm text-label-sm hover:bg-secondary/5 transition-colors flex items-center justify-center gap-2">
<span>Explore Branches</span>
<span class="material-symbols-outlined text-[18px]">location_on</span>
</button>
</div>
</div>
</div>
</section>
<!-- Social Proof & Stats Strip -->
<section id="about" class="border-y border-outline-variant bg-surface py-12">
<div class="w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto">
<div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-outline-variant/50">
<div>
<div class="font-display-lg text-headline-md text-primary mb-1">15+</div>
<div class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Premium Locations</div>
</div>
<div>
<div class="font-display-lg text-headline-md text-primary mb-1">50k+</div>
<div class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Satisfied Clients</div>
</div>
<div>
<div class="font-display-lg text-headline-md text-primary mb-1">100+</div>
<div class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Expert Stylists</div>
</div>
<div>
<div class="font-display-lg text-headline-md text-primary mb-1">4.9</div>
<div class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Average Rating</div>
</div>
</div>
</div>
</section>
<!-- Branch Discovery (Bento Grid Style) -->
<section id="services" class="py-section-padding bg-background">
<div class="w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto">
<div class="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6">
<div>
<h2 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-headline-md text-primary mb-3">Discover Our Locations</h2>
<p class="font-body-md text-body-md text-on-surface-variant max-w-2xl">Find the ${htmlEscape(salon.business_name)} branch nearest to you. Each location is designed to offer a consistent, luxurious experience.</p>
</div>
<div class="w-full md:w-auto relative max-w-md flex-grow">
<span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input class="w-full bg-surface-container-lowest border border-outline-variant rounded py-3 pl-12 pr-4 font-body-md text-body-md text-primary focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" placeholder="Search by city or area..." type="text"/>
<button class="absolute right-3 top-1/2 -translate-y-1/2 text-secondary p-1 hover:bg-secondary/10 rounded transition-colors" title="Locate Me">
<span class="material-symbols-outlined">my_location</span>
</button>
</div>
</div>
<!-- Bento Grid Layout for Branches -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
<!-- Large Map Area -->
<div class="md:col-span-8 bg-surface-container-highest rounded-xl ghost-border overflow-hidden relative">
<img alt="Branch Map" class="w-full h-full object-cover opacity-80 mix-blend-multiply" data-alt="A stylized, clean, minimalist map interface showing various premium salon locations across a city. The map uses a light-mode color palette with subtle gray roads, soft white backgrounds, and elegant dark pin markers indicating the branch locations. The aesthetic is highly professional and corporate." data-location="Sri Lanka" src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-dKF8mEj-zT8WjXP74uCg6S5WuBs1-N-plmM0-sgsXBD8daMRoHX8Q_asOzOCjla0SloGBdrZNYWDfOZirhCOAmBtNgXvXGWmm4mRuw348mE6IPrWlKk0dnIDCa_FkUu66chO4abtP3rGQiQvoGJGMK_9n9GHIR3hh6P-j59tZ1zjTqj-SBce69V88i65kYFLq4g1X5Qm431QCk8h9FA3MJ4iJ08gcrH96IIjGFEH4j0PU3ij0x2g_sz1ez-kB4M5IiTMtS8mSlk')}"/>
<div class="absolute bottom-6 left-6 right-6 bg-surface-container-lowest/90 backdrop-blur-md p-4 rounded-lg ghost-border shadow-sm flex items-center justify-between">
<div>
<h3 class="font-headline-md text-body-lg text-primary">Colombo Flagship</h3>
<p class="font-body-md text-label-sm text-on-surface-variant">0.5 km away • Open until 8 PM</p>
</div>
<button class="bg-primary text-on-primary px-4 py-2 rounded font-label-sm text-label-sm hover:opacity-90 transition-opacity">Select</button>
</div>
</div>
<!-- Branch Card 1 -->
<div class="md:col-span-4 bg-surface-container-lowest rounded-xl ghost-border p-6 hover-lift flex flex-col">
<div class="flex justify-between items-start mb-4">
<h3 class="font-headline-md text-body-lg text-primary">Kandy Studio</h3>
<span class="bg-secondary-fixed/20 text-on-secondary-container px-2 py-1 rounded font-label-sm text-[10px] uppercase tracking-wider flex items-center gap-1">
<span class="material-symbols-outlined text-[12px] fill-icon">verified</span> Verified
                            </span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mb-4 flex-grow">A serene retreat offering our full suite of premium hair and spa services in a spacious setting.</p>
<div class="flex flex-wrap gap-2 mb-4">
<span class="bg-surface-container-low px-2 py-1 rounded font-label-sm text-label-sm text-on-surface-variant">Hair</span>
<span class="bg-surface-container-low px-2 py-1 rounded font-label-sm text-label-sm text-on-surface-variant">Nails</span>
<span class="bg-surface-container-low px-2 py-1 rounded font-label-sm text-label-sm text-on-surface-variant">Spa</span>
</div>
<a class="text-secondary font-label-sm text-label-sm hover:underline flex items-center gap-1 mt-auto" href="#">
                            View Details <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
<!-- Branch Card 2 -->
<div class="md:col-span-4 bg-surface-container-lowest rounded-xl ghost-border p-6 hover-lift flex flex-col">
<div class="flex justify-between items-start mb-4">
<h3 class="font-headline-md text-body-lg text-primary">Galle Boutique</h3>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mb-4 flex-grow">Intimate and exclusive, focusing on personalized styling and precision cuts.</p>
<div class="flex flex-wrap gap-2 mb-4">
<span class="bg-surface-container-low px-2 py-1 rounded font-label-sm text-label-sm text-on-surface-variant">Hair</span>
<span class="bg-surface-container-low px-2 py-1 rounded font-label-sm text-label-sm text-on-surface-variant">Bridal</span>
</div>
<a class="text-secondary font-label-sm text-label-sm hover:underline flex items-center gap-1 mt-auto" href="#">
                            View Details <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</a>
</div>
<!-- Branch Card 3 -->
<div class="md:col-span-4 bg-surface-container-lowest rounded-xl ghost-border p-6 hover-lift flex flex-col relative overflow-hidden group">
<div class="absolute inset-0 z-0">
<img alt="Negombo Branch" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A modern salon reception area with a sleek desk, soft warm lighting, and a neutral color palette. The aesthetic is clean, professional, and luxurious, matching a high-end corporate identity." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGUX9EMSpl3CyZShFWaMeWEF4NqleV5lnPZ-mRlcMSjo4ipLCo_sRKcejmc-_trJYdu14L49hICSSjdzQvJ5dC4seU5sxACZatTclECXZc6aDVXKw0ZyeNy50L94QCQ1BRsRldRSACX8HXfWaLx3G4rDg9pkx5qgUvJahAw_BByocp2NcW8IYbovosWA2hpUhym3czkrkQZmGPYuSe4AY7SNxn43R4Va85zrcpHcw-8xXojdXBxDoM6Mv7YAlHID4o151R-ZunUnc')}"/>
<div class="absolute inset-0 bg-primary/70"></div>
</div>
<div class="relative z-10 flex flex-col h-full text-on-primary">
<h3 class="font-headline-md text-body-lg mb-2">Negombo Hub</h3>
<p class="font-body-md text-body-md text-on-primary/80 mb-4 flex-grow">Experience our newest flagship location featuring advanced treatment rooms.</p>
<button class="bg-on-primary text-primary px-4 py-2 rounded font-label-sm text-label-sm hover:bg-surface-container-lowest transition-colors mt-auto w-fit">
                                Explore Branch
                            </button>
</div>
</div>
<!-- CTA Block -->
<div class="md:col-span-4 bg-secondary-fixed rounded-xl p-6 flex flex-col justify-center items-center text-center">
<span class="material-symbols-outlined text-[32px] text-on-secondary-container mb-4">storefront</span>
<h3 class="font-headline-md text-body-lg text-on-secondary-fixed mb-2">View All 15+ Locations</h3>
<p class="font-body-md text-label-sm text-on-secondary-fixed-variant mb-6">Find the perfect branch for your needs.</p>
<button class="border border-on-secondary-fixed text-on-secondary-fixed px-6 py-2 rounded font-label-sm text-label-sm hover:bg-on-secondary-fixed/5 transition-colors">
                            Directory
                        </button>
</div>
</div>
</div>
</section>
<!-- Premier Services (Glassmorphism & Asymmetric Layout) -->
<section id="gallery" class="py-section-padding bg-surface-container-low relative overflow-hidden">
<!-- Decorative background element -->
<div class="absolute top-0 right-0 w-1/2 h-full bg-surface-container-highest/50 -skew-x-12 transform origin-top-right"></div>
<div class="w-full px-margin-mobile md:px-gutter max-w-container-max mx-auto relative z-10">
<div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
<div>
<h2 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-headline-md text-primary mb-6">Signature Services</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-8">Curated treatments delivered with uncompromising quality. Our service menus are standardized across all branches to ensure excellence.</p>
<!-- Clean List format for services -->
<div class="space-y-4">
<div class="flex justify-between items-center py-4 border-b border-outline-variant/30 hover:bg-surface-container-highest/20 px-2 rounded transition-colors group">
<span class="font-headline-md text-body-lg text-primary group-hover:translate-x-2 transition-transform">Precision Styling &amp; Cut</span>
<span class="font-label-sm text-label-sm text-secondary">From Rs. 4,500</span>
</div>
<div class="flex justify-between items-center py-4 border-b border-outline-variant/30 hover:bg-surface-container-highest/20 px-2 rounded transition-colors group">
<span class="font-headline-md text-body-lg text-primary group-hover:translate-x-2 transition-transform">Advanced Color Correction</span>
<span class="font-label-sm text-label-sm text-secondary">Consultation Required</span>
</div>
<div class="flex justify-between items-center py-4 border-b border-outline-variant/30 hover:bg-surface-container-highest/20 px-2 rounded transition-colors group">
<span class="font-headline-md text-body-lg text-primary group-hover:translate-x-2 transition-transform">Executive Grooming Package</span>
<span class="font-label-sm text-label-sm text-secondary">From Rs. 8,000</span>
</div>
<div class="flex justify-between items-center py-4 border-b border-outline-variant/30 hover:bg-surface-container-highest/20 px-2 rounded transition-colors group">
<span class="font-headline-md text-body-lg text-primary group-hover:translate-x-2 transition-transform">Therapeutic Scalp Treatment</span>
<span class="font-label-sm text-label-sm text-secondary">From Rs. 6,500</span>
</div>
</div>
<button class="mt-8 text-primary font-label-sm text-label-sm border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors inline-flex items-center gap-2">
                            View Full Menu <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</button>
</div>
<div class="relative">
<!-- Glassmorphism Card Overlay -->
<div class="absolute -left-8 top-1/4 bg-surface-container-lowest/80 backdrop-blur-xl p-6 rounded-xl ghost-border shadow-[0_8px_30px_rgb(0,0,0,0.04)] z-20 max-w-xs hidden md:block">
<div class="flex items-center gap-4 mb-4">
<div class="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-container">
<span class="material-symbols-outlined">workspace_premium</span>
</div>
<div>
<h4 class="font-headline-md text-body-md text-primary">Master Stylists</h4>
<p class="font-body-md text-label-sm text-on-surface-variant">Internationally trained</p>
</div>
</div>
<p class="font-body-md text-label-sm text-on-surface-variant italic">"The consistency in quality across branches is unmatched. Highly recommended for professionals."</p>
</div>
<div class="rounded-2xl overflow-hidden ghost-border relative z-10 aspect-[4/5] shadow-sm">
<img alt="Service Showcase" class="w-full h-full object-cover" data-alt="A close-up shot of a professional hair styling tool resting on a clean, minimal white marble surface next to a high-end product bottle. The lighting is soft and natural, emphasizing the textures and creating a serene, luxurious, and highly professional corporate salon aesthetic." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYXSpjK-LaY9rpFBTTaJINAq7rnZ_b_kRBNrQMFueV6GaclhxsWobvyhoE9mzyxWtzOxB_YOpIz0wgqE2cc6yN0cCELzLERNk31XI9RlqLOMqrQVkC49-l4j7uOTXwQjYEYI111mk4GORCn2Qi0F6O2jaHoljMVMus4Qr6ZHJRF6A2DXMy68_ayn6zjyhiIuiaiFzzDWdOduRpZcL7AOgogcV40bvgjaa4k0_gfT7s0X1ZlD0ilIE9b-XxnWUBQPcKcfPZxfZuSzI')}"/>
</div>
</div>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer id="contact" class="bg-primary text-on-primary grid grid-cols-1 md:grid-cols-4 gap-gutter w-full py-section-padding px-margin-mobile md:px-gutter max-w-container-max mx-auto border-t border-outline/20">
<div class="md:col-span-1">
<div class="font-display-lg text-headline-md font-bold text-secondary-fixed mb-6">
                ${htmlEscape(salon.business_name)}
            </div>
<p class="font-body-md text-body-md text-surface-variant/80 mb-6 max-w-xs">
                Setting the benchmark for professional excellence in grooming and aesthetic services across multiple locations.
            </p>
</div>
<div class="md:col-span-2 grid grid-cols-2 gap-8">
<div>
<h4 class="font-label-sm text-label-sm text-on-primary mb-4 uppercase tracking-wider">Quick Links</h4>
<ul class="space-y-3">
<li><a class="font-body-md text-body-md text-surface-variant/80 hover:text-on-primary transition-colors hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-secondary-fixed rounded" href="#">Services</a></li>
<li><a class="font-body-md text-body-md text-surface-variant/80 hover:text-on-primary transition-colors hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-secondary-fixed rounded" href="#">Branch Locator</a></li>
<li><a class="font-body-md text-body-md text-surface-variant/80 hover:text-on-primary transition-colors hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-secondary-fixed rounded" href="#">Careers</a></li>
${salon.instagram_url ? `<li><a class="font-body-md text-body-md text-surface-variant/80 hover:text-on-primary transition-colors hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-secondary-fixed rounded" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">Instagram</a></li>` : ''}
${salon.facebook_url ? `<li><a class="font-body-md text-body-md text-surface-variant/80 hover:text-on-primary transition-colors hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-secondary-fixed rounded" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">Facebook</a></li>` : ''}
</ul>
</div>
<div>
<h4 class="font-label-sm text-label-sm text-on-primary mb-4 uppercase tracking-wider">Legal</h4>
<ul class="space-y-3">
<li><a class="font-body-md text-body-md text-surface-variant/80 hover:text-on-primary transition-colors hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-secondary-fixed rounded" href="#">Privacy Policy</a></li>
<li><a class="font-body-md text-body-md text-surface-variant/80 hover:text-on-primary transition-colors hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-secondary-fixed rounded" href="#">Terms of Service</a></li>
</ul>
</div>
</div>
<div class="md:col-span-1">
<h4 class="font-label-sm text-label-sm text-on-primary mb-4 uppercase tracking-wider">Contact</h4>
<button class="bg-secondary-fixed text-on-secondary-container px-6 py-3 rounded font-label-sm text-label-sm hover:opacity-90 transition-opacity w-full mb-4">
                Book Appointment
             </button>
</div>
<div class="col-span-1 md:col-span-4 mt-12 pt-8 border-t border-outline/20 text-center font-body-md text-label-sm text-surface-variant/60">
            © 2024 ${htmlEscape(salon.business_name)}. Professional Excellence in Grooming.
        </div>
</footer>
<!-- Sticky WhatsApp Button -->
<a aria-label="Contact us on WhatsApp" class="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-105 transition-transform z-50 flex items-center justify-center whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}" rel="noopener noreferrer" target="_blank">
<svg class="w-6 h-6" fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24">
<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
</svg>
</a>
<script>
        // Simple script for nav background change on scroll
        const nav = document.getElementById('main-nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                nav.classList.add('shadow-md');
                nav.classList.remove('shadow-sm');
            } else {
                nav.classList.remove('shadow-md');
                nav.classList.add('shadow-sm');
            }
        });
    </script>
</body></html>`;
}
