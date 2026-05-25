/**
 * SalonGrowth D1 Worker — Theme Template: theme_academy_authority
 * Generated automatically from Google Stitch HTML export.
 */

import type { SalonData } from '../types.js';
import { htmlEscape, cleanPhone, getHeroBg, getAboutImg, getGalleryImg, buildLogoBlock, buildSalonWhatsAppLink } from './base.js';

export function renderAcademyAuthority(salon: SalonData): string {
  return `<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${htmlEscape(salon.business_name)} - Excellence in Beauty</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Playfair+Display:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "secondary-container": "#fed488",
                    "on-primary-fixed-variant": "#3f465c",
                    "on-tertiary-fixed": "#0d1c2f",
                    "on-primary-fixed": "#131b2e",
                    "tertiary-container": "#0d1c2f",
                    "secondary": "${salon.secondary_color || '#775a19'}",
                    "on-secondary": "#ffffff",
                    "on-background": "#191c1e",
                    "primary-fixed-dim": "#bec6e0",
                    "surface-bright": "#f7f9fb",
                    "outline": "#76777d",
                    "surface-dim": "#d8dadc",
                    "tertiary-fixed-dim": "#b9c7e0",
                    "surface-container-high": "#e6e8ea",
                    "on-secondary-fixed": "#261900",
                    "on-secondary-container": "#785a1a",
                    "background": "#f7f9fb",
                    "inverse-on-surface": "#eff1f3",
                    "inverse-surface": "#2d3133",
                    "on-surface": "#191c1e",
                    "secondary-fixed-dim": "#e9c176",
                    "secondary-fixed": "#ffdea5",
                    "outline-variant": "#c6c6cd",
                    "on-primary-container": "#7c839b",
                    "on-error": "#ffffff",
                    "on-secondary-fixed-variant": "#5d4201",
                    "surface-variant": "#e0e3e5",
                    "surface-tint": "#565e74",
                    "error-container": "#ffdad6",
                    "surface-container": "#eceef0",
                    "primary": "${salon.primary_color || '#000000'}",
                    "on-surface-variant": "#45464d",
                    "tertiary-fixed": "#d5e3fd",
                    "on-primary": "#ffffff",
                    "surface": "#f7f9fb",
                    "tertiary": "#000000",
                    "on-tertiary-container": "#76859b",
                    "surface-container-low": "#f2f4f6",
                    "on-tertiary-fixed-variant": "#3a485c",
                    "inverse-primary": "#bec6e0",
                    "error": "#ba1a1a",
                    "on-tertiary": "#ffffff",
                    "surface-container-lowest": "#ffffff",
                    "on-error-container": "#93000a",
                    "primary-fixed": "#dae2fd",
                    "surface-container-highest": "#e0e3e5",
                    "primary-container": "#131b2e"
            },
            "borderRadius": {
                    "DEFAULT": "0.125rem",
                    "lg": "0.25rem",
                    "xl": "0.5rem",
                    "full": "0.75rem"
            },
            "spacing": {
                    "section-gap-mobile": "64px",
                    "base": "8px",
                    "container-max-width": "1280px",
                    "grid-margin-desktop": "80px",
                    "section-gap-desktop": "120px",
                    "grid-gutter": "24px"
            },
            "fontFamily": {
                    "display-lg": ["Playfair Display"],
                    "body-lg": ["Inter"],
                    "title-lg": ["Inter"],
                    "display-lg-mobile": ["Playfair Display"],
                    "headline-md": ["Playfair Display"],
                    "caption": ["Inter"],
                    "headline-lg-mobile": ["Playfair Display"],
                    "headline-lg": ["Playfair Display"],
                    "label-md": ["Inter"],
                    "body-md": ["Inter"]
            },
            "fontSize": {
                    "display-lg": ["64px", {"lineHeight": "72px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "title-lg": ["20px", {"lineHeight": "28px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                    "display-lg-mobile": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                    "headline-md": ["32px", {"lineHeight": "40px", "fontWeight": "600"}],
                    "caption": ["12px", {"lineHeight": "16px", "fontWeight": "500"}],
                    "headline-lg-mobile": ["32px", {"lineHeight": "40px", "fontWeight": "600"}],
                    "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "600"}],
                    "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
            }
          }
        }
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
    </style>
</head>
<body class="bg-surface text-on-surface font-body-lg antialiased selection:bg-secondary-container selection:text-on-secondary-container">
<!-- TopNavBar -->
<nav class="fixed docked full-width top-0 z-50 bg-surface/95 dark:bg-surface-container/95 backdrop-blur-sm border-b border-secondary/20 dark:border-secondary/10">
<div class="max-w-[1280px] mx-auto px-[20px] md:px-[80px] flex justify-between items-center h-20 w-full">
<a class="flex items-center gap-3 font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-on-primary-fixed" href="#">
                ${buildLogoBlock(salon, 'sm')}
                <span>${htmlEscape(salon.business_name)}</span>
            </a>
<div class="hidden md:flex items-center gap-8 font-label-md text-label-md">
<a class="text-secondary border-b border-secondary pb-1 font-bold" href="#">Academy</a>
<a class="text-on-surface-variant hover:text-secondary font-semibold transition-colors duration-300 cursor-pointer" href="#">Salon</a>
<a class="text-on-surface-variant hover:text-secondary font-semibold transition-colors duration-300 cursor-pointer" href="#gallery">Gallery</a>
<a class="text-on-surface-variant hover:text-secondary font-semibold transition-colors duration-300 cursor-pointer" href="#about">About</a>
<a class="text-on-surface-variant hover:text-secondary font-semibold transition-colors duration-300 cursor-pointer" href="/book-now/${salon.slug}">Contact</a>
</div>
<div class="hidden md:block">
<button class="bg-tertiary-container text-on-tertiary-fixed font-label-md text-label-md px-6 py-3 rounded scale-95 active:opacity-80 transition-all hover:bg-on-primary-fixed-variant">
                    Enroll Now
                </button>
</div>
<!-- Mobile Menu Toggle -->
<button class="md:hidden text-primary">
<span class="material-symbols-outlined">menu</span>
</button>
</div>
</nav>
<main class="pt-24">
<!-- Hero Section -->
<section id="about" class="max-w-[1280px] mx-auto px-[20px] md:px-[80px] py-[64px] md:py-[120px]">
<div class="grid grid-cols-1 md:grid-cols-12 gap-[24px] items-center">
<div class="md:col-span-6 space-y-8 pr-0 md:pr-12">
<div class="flex items-center gap-2 mb-4">
<span class="w-8 h-[1px] bg-secondary"></span>
<span class="font-label-md text-label-md text-secondary uppercase tracking-widest">The Gold Standard</span>
</div>
<h1 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary-fixed">
                        Master the Art of Professional Beauty
                    </h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                        Elevate your career with industry-leading certification programs. Learn from acclaimed masters in a state-of-the-art facility designed for academic excellence.
                    </p>
<div class="flex flex-wrap gap-4 pt-4">
<button class="bg-tertiary-container text-on-tertiary-fixed font-label-md text-label-md px-8 py-4 rounded hover:bg-on-primary-fixed-variant transition-colors shadow-[0px_20px_40px_rgba(15,23,42,0.08)]">
                            Explore Programs
                        </button>
<button class="bg-transparent border border-outline text-on-primary-fixed font-label-md text-label-md px-8 py-4 rounded hover:border-secondary hover:text-secondary transition-colors">
                            Book a Tour
                        </button>
</div>
</div>
<div class="md:col-span-6 relative mt-12 md:mt-0">
<div class="aspect-[4/5] relative bg-surface-container-low rounded-lg overflow-hidden border border-outline-variant shadow-[0px_20px_40px_rgba(15,23,42,0.08)]">
<img alt="" class="w-full h-full object-cover" src="${getHeroBg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBuGprMrYgKaZ4j8l0hKHSsT8YJe8k2jqetlygYt6obLDYc8DUKt71gAM38cNI1_IGLA3YlDVK6jKsnnjkEA_6_gxFFz-qgGhHAJ8lZbVlcbYrKx3KrznD7vVAfe8BnLqlm7QxHv1hp9lOMaXAbEJ9fJaJ5q6DlA_vC8MRgRJTPTWUIJHx9R0Wg9LGhByVxFhH9kd0zZ-fa-tCQAn-UNvFKXN47us-cyQeApOQtr6H6MfMdFLcvImW2YRPbFCFdXPlCyoTb9fFHv0')}"/>
<!-- Credential Badge -->
<div class="absolute bottom-[-20px] left-[-20px] bg-surface-container-lowest p-6 rounded shadow-[0px_20px_40px_rgba(15,23,42,0.12)] border border-outline-variant flex items-center gap-4 hidden md:flex">
<div class="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span class="material-symbols-outlined">workspace_premium</span>
</div>
<div>
<div class="font-title-lg text-title-lg text-on-primary-fixed">Accredited</div>
<div class="font-caption text-caption text-on-surface-variant">Global Excellence</div>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- Trust Badge Strip -->
<section class="border-y border-outline-variant bg-surface-container-lowest py-12">
<div class="max-w-[1280px] mx-auto px-[20px] md:px-[80px]">
<div class="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
<div class="flex flex-col items-center text-center gap-2">
<span class="material-symbols-outlined text-secondary text-4xl mb-2" style="font-variation-settings: 'FILL' 1;">hotel_class</span>
<h3 class="font-title-lg text-title-lg text-on-primary-fixed">15+ Years Excellence</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Industry pioneers in beauty education.</p>
</div>
<div class="hidden md:block w-[1px] h-16 bg-outline-variant"></div>
<div class="flex flex-col items-center text-center gap-2">
<span class="material-symbols-outlined text-secondary text-4xl mb-2" style="font-variation-settings: 'FILL' 1;">groups</span>
<h3 class="font-title-lg text-title-lg text-on-primary-fixed">5000+ Students Trained</h3>
<p class="font-body-md text-body-md text-on-surface-variant">A vast network of successful alumni.</p>
</div>
<div class="hidden md:block w-[1px] h-16 bg-outline-variant"></div>
<div class="flex flex-col items-center text-center gap-2">
<span class="material-symbols-outlined text-secondary text-4xl mb-2" style="font-variation-settings: 'FILL' 1;">verified</span>
<h3 class="font-title-lg text-title-lg text-on-primary-fixed">Certified Excellence</h3>
<p class="font-body-md text-body-md text-on-surface-variant">Internationally recognized diplomas.</p>
</div>
</div>
</div>
</section>
<!-- Course Highlights -->
<section id="courses" class="max-w-[1280px] mx-auto px-[20px] md:px-[80px] py-[64px] md:py-[120px]">
<div class="text-center mb-16">
<h2 class="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-primary-fixed mb-4">Elite Curriculum</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Specialized tracks designed to build mastery through rigorous practical training and theoretical deep dives.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
<!-- Hair Mastery -->
<div class="bg-surface-container-lowest rounded border border-outline-variant group hover:shadow-[0px_20px_40px_rgba(15,23,42,0.08)] transition-shadow duration-300">
<div class="aspect-[3/2] overflow-hidden rounded-t bg-surface-container">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A professional hair stylist meticulously working on a client's hair in a brightly lit, high-end, minimalist salon setting. The environment features a sterile, academic white and slate grey color palette, emphasizing precision and cleanliness. The lighting is crisp, daylight-balanced, casting soft shadows that highlight the texture of the hair and the stylist's expert hand movements. The overall mood conveys focus, professionalism, and the high standards of an elite academy." src="${getAboutImg(salon, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCPMYe3b4IGmnG7kEAcR_7fqJbZNKaf0h7vB2SsHraawb6sntcj0WCMZ1ZnlmdiG5Sg884H_j0YgmjGCz6wcquPe_D79iGNv8fcm34tN1BfMuSMOYrncEACkd3DkY2vGG7yXH0T1RiufJ1xO5qw0HMJTYT0c0ziupWUgeubd6L27fCZlip5E1OXp2CZhpGRPCm3uf-ijXyFXOJleK9vBhoI5pxcoVeaGlOfLFzSlVwxlYF_XHrLxMQY9x1tVaAS6gNyCc6wU6P84w')}"/>
</div>
<div class="p-8">
<div class="font-label-md text-label-md text-secondary uppercase tracking-widest mb-3">Certification</div>
<h3 class="font-headline-md text-headline-md text-on-primary-fixed mb-4">Hair Mastery</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-8 line-clamp-3">From foundational cuts to advanced color chemistry. Master the architecture of hair with our comprehensive curriculum.</p>
<a class="inline-flex items-center gap-2 font-label-md text-label-md text-on-primary-fixed group-hover:text-secondary transition-colors" href="#">
                            View Syllabus <span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>
<!-- Makeup Artistry -->
<div class="bg-surface-container-lowest rounded border border-outline-variant group hover:shadow-[0px_20px_40px_rgba(15,23,42,0.08)] transition-shadow duration-300">
<div class="aspect-[3/2] overflow-hidden rounded-t bg-surface-container">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A close-up shot of professional makeup brushes and high-end cosmetic palettes neatly arranged on a pristine white marble surface. The composition is highly structured, echoing an editorial aesthetic with a clear focus on the tools of the trade. Soft, diffused studio lighting accentuates the textures of the bristles and the rich pigments. The color palette revolves around cool whites, sleek blacks, and subtle gold accents, projecting a modern, sophisticated authority." src="${getGalleryImg(salon, 0, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRko9iDz1Z04YJdgoz0ne8YvpLGisGsq2h_G2gV0kDTHj112ECkK_io7XDGJLsTlEV-ALcIoVIIUtLSQ9fIBCxNrplhAlkCNaV-7RwBGqHeZUVY5REHpwTWKq7D0KdwJNwAme3D8yh8gfGeeAprx5ntZwt4AdCRbzKaRmMllUMmpP2YbM1jyFpBC1G_3oQn618Gikpdr94CwEsF6njMvQyCPgeNFkugc4_WpflBZNbCebQoAo7-6kftSdvJtic39oUo6m_D-3hs4E')}"/>
</div>
<div class="p-8">
<div class="font-label-md text-label-md text-secondary uppercase tracking-widest mb-3">Certification</div>
<h3 class="font-headline-md text-headline-md text-on-primary-fixed mb-4">Makeup Artistry</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-8 line-clamp-3">Explore color theory, facial anatomy, and editorial techniques to build a versatile portfolio for any industry demand.</p>
<a class="inline-flex items-center gap-2 font-label-md text-label-md text-on-primary-fixed group-hover:text-secondary transition-colors" href="#">
                            View Syllabus <span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>
<!-- Bridal Specialist -->
<div class="bg-surface-container-lowest rounded border border-outline-variant group hover:shadow-[0px_20px_40px_rgba(15,23,42,0.08)] transition-shadow duration-300">
<div class="aspect-[3/2] overflow-hidden rounded-t bg-surface-container">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A refined, elegant bridal preparation scene captured in a bright, modern studio. A stylist is delicately adjusting a veil on a mannequin or model, focusing on intricate details. The lighting is ethereal and soft, creating a serene and luxurious atmosphere. The color scheme is dominated by pristine whites, soft creams, and touches of classic navy blue in the background, perfectly aligning with a premium, timeless brand identity." src="${getGalleryImg(salon, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgqsGmLSf_Wo7hlaV-hGHADGRl6yPJ5Bu-2jyfzWb8t6FBwul5K4xH_L_jJe9pkM3NDMJYnF2DZXWfauKgAdVAvN6RcrlxC6DbSwQJWLCOQlhnJ6YCEwPkb75e56MHKNTNRbFsctuXLj8dD1ICXX81JD_Msv-EDKuvx3OhJG-pah91JcEF-u7NFp4xTaD7oCSEeJmSy2w0I1uo6eGOXcs-BjZm9Vut5-h7Qp11Zfdb46vxA4O9MZ7blLjSA0yZFTUWMir3VNtiAUo')}"/>
</div>
<div class="p-8">
<div class="font-label-md text-label-md text-secondary uppercase tracking-widest mb-3">Specialization</div>
<h3 class="font-headline-md text-headline-md text-on-primary-fixed mb-4">Bridal &amp; Event</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-8 line-clamp-3">A specialized intensive focusing on high-pressure environments, long-lasting applications, and elite client consultation.</p>
<a class="inline-flex items-center gap-2 font-label-md text-label-md text-on-primary-fixed group-hover:text-secondary transition-colors" href="#">
                            View Syllabus <span class="material-symbols-outlined text-sm">arrow_forward</span>
</a>
</div>
</div>
</div>
</section>
<!-- CTA Section -->
<section id="gallery" class="bg-tertiary-container py-[120px]">
<div class="max-w-[1280px] mx-auto px-[20px] md:px-[80px] text-center">
<h2 class="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-tertiary-fixed mb-6">Begin Your Legacy</h2>
<p class="font-body-lg text-body-lg text-on-tertiary-fixed/80 max-w-2xl mx-auto mb-10">
                    Applications for the next cohort are now open. Secure your place at the premier institution for beauty professionals.
                </p>
<button class="bg-secondary text-on-secondary font-label-md text-label-md px-10 py-5 rounded hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors">
                    Enroll in Academy
                </button>
</div>
</section>
</main>
<!-- Footer -->
<footer class="full-width bg-tertiary-container dark:bg-tertiary-container border-t border-secondary/30 pt-[64px] pb-[40px]">
<div class="grid grid-cols-1 md:grid-cols-4 gap-[24px] max-w-[1280px] mx-auto px-[20px] md:px-[80px] mb-12">
<div class="col-span-1 md:col-span-1">
<div class="flex items-center gap-2 font-headline-md text-headline-md font-bold text-secondary-fixed-dim mb-6">${buildLogoBlock(salon, 'sm')} <span>${htmlEscape(salon.business_name)}</span></div>
<p class="font-body-md text-body-md text-on-tertiary-fixed-variant max-w-xs">
                    Setting the global standard in beauty education through academic rigor and practical mastery.
                </p>
</div>
<div class="col-span-1 md:col-span-3 flex flex-wrap gap-x-12 gap-y-8 md:justify-end">
<div class="flex flex-col gap-4">
<h4 class="font-title-lg text-title-lg text-on-tertiary-fixed mb-2">Institution</h4>
<a class="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-secondary-fixed transition-colors duration-300 cursor-pointer" href="#">About Us</a>
<a class="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-secondary-fixed transition-colors duration-300 cursor-pointer" href="#">Faculty</a>
${salon.instagram_url ? `<a class="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-secondary-fixed transition-colors duration-300 cursor-pointer" href="${htmlEscape(salon.instagram_url)}" target="_blank" rel="noopener">Instagram</a>` : ''}
${salon.facebook_url ? `<a class="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-secondary-fixed transition-colors duration-300 cursor-pointer" href="${htmlEscape(salon.facebook_url)}" target="_blank" rel="noopener">Facebook</a>` : ''}
</div>
<div class="flex flex-col gap-4">
<h4 class="font-title-lg text-title-lg text-on-tertiary-fixed mb-2">Legal</h4>
<a class="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-secondary-fixed transition-colors duration-300 cursor-pointer" href="#">Privacy Policy</a>
<a class="font-body-md text-body-md text-on-tertiary-fixed-variant hover:text-secondary-fixed transition-colors duration-300 cursor-pointer" href="#">Terms of Service</a>
</div>
</div>
</div>
<div class="max-w-[1280px] mx-auto px-[20px] md:px-[80px] pt-8 border-t border-on-tertiary-fixed/10 text-center md:text-left">
<p class="font-body-md text-body-md text-on-tertiary-fixed-variant opacity-90">
                © 2024 AURUM ACADEMY &amp; SALON. ESTABLISHED FOR EXCELLENCE.
            </p>
</div>
</footer>
<!-- Floating WhatsApp Button -->
<a class="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50 overflow-hidden whatsapp-float" href="${htmlEscape(buildSalonWhatsAppLink(salon, `Hi! I'd like to book at ${salon.business_name}.`))}">
<img alt="Chat on WhatsApp" class="w-8 h-8 object-contain filter invert" src="${getGalleryImg(salon, 2, 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-rbIYvjXHksrz7WfCA8-CdUU4qEAaD0C4ADcjjsBg2bYBWMPb6SM5LFXfWiuAEqIpDXx5uSfZtLUASndE6vbuhhxQa3IUWvncpUZFR3Lu90wNI7285QR_176bDSNb8VHqMXlntO16pzzxX1Ivb9LHnB3RGXL-vbUBgyLXAjoGSs-j2s3b-l24AP39AiCkoXOcCVgpZ3en8bvtLZOCNTvCzNQMB-UJKvkEPlKJ0U-SXQrLze5HRPgozInmS7RtQNWra3c79Dxnes4')}"/>
</a>
</body></html>`;
}
