/**
 * SalonGrowth D1 Worker — Proposal Route Handler (v3)
 *
 * Bilingual (Sinhala / English) premium sales page.
 * Features:
 *   - Language toggle (Sinhala-first)
 *   - Premium pricing anchor + real launch offer
 *   - Ethical real-deadline + weekly capacity limit
 *   - Invoice summary
 *   - Onboarding CTA
 *   - AI chat assistant (GPT-style context-aware Q&A)
 *   - Full Geniuzlab branding
 */

import type { Env, RouteHandler, SalonData } from '../types.js';
import { getSalonBySlug } from '../db.js';
import { buildGeniuzlabWhatsAppLink, buildLogoBlock } from '../themes/base.js';

// ── Helpers ──────────────────────────────────────────────────────────────────

function esc(s: string | null | undefined): string {
  if (!s) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugifyName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').substring(0, 28);
}

function buildDomainSuggestions(name: string, city: string): string[] {
  const base = slugifyName(name);
  const c = slugifyName(city);
  return [`${base}.lk`, `${base}salon.com`, `${base}.com`, `${base}-${c}.com`, `my${base}.com`].slice(0, 4);
}

// ── Deadline helpers ─────────────────────────────────────────────────────────

function getOfferDeadline(): string {
  // Real deadline: end of current calendar month
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  d.setDate(0); // last day of current month
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

function getWeeklySlots(): number {
  // Honest capacity: 8 setup slots per week
  return 8;
}

function translateHtmlSsr(html: string, defaultLang: string): string {
  if (defaultLang === 'si') return html;
  const pattern1 = /(<([a-zA-Z0-9\-]+)[^>]*\bdata-en="([^"]*)"\bdata-si="([^"]*)"[^>]*>)([\s\S]*?)(<\/\2>)/g;
  const pattern2 = /(<([a-zA-Z0-9\-]+)[^>]*\bdata-si="([^"]*)"\bdata-en="([^"]*)"[^>]*>)([\s\S]*?)(<\/\2>)/g;
  let result = html.replace(pattern1, (match, openingTagFull, tagName, dataEn, dataSi, innerHtml, closingTag) => {
    let replacement = dataEn
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
    return `${openingTagFull}${replacement}${closingTag}`;
  });
  result = result.replace(pattern2, (match, openingTagFull, tagName, dataSi, dataEn, innerHtml, closingTag) => {
    let replacement = dataEn
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
    return `${openingTagFull}${replacement}${closingTag}`;
  });
  return result;
}

// ── Main Handler ─────────────────────────────────────────────────────────────

export const handleProposal: RouteHandler = async (
  request: Request,
  env: Env,
  _ctx: ExecutionContext,
  params: Record<string, string>
): Promise<Response> => {
  const slug = params['slug'] ?? '';
  const url = new URL(request.url);

  // AI chat API endpoint
  if (url.pathname.endsWith('/chat') && request.method === 'POST') {
    return handleAiChat(request, env, slug);
  }

  // Acceptance POST
  if (request.method === 'POST' && slug) {
    return handleAcceptance(request, env, slug);
  }

  try {
    const salon = await getSalonBySlug(env.DB, slug);
    if (!salon) {
      return new Response(notFoundHtml(slug), {
        status: 404,
        headers: { 'Content-Type': 'text/html;charset=UTF-8' },
      });
    }
    const autoOpenChat = url.pathname.endsWith('/chat');
    const defaultLang = url.searchParams.get('lang') === 'en' ? 'en' : 'si';
    let html = renderProposalPage(salon, autoOpenChat, defaultLang);
    if (defaultLang === 'en') {
      html = translateHtmlSsr(html, 'en');
    }
    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html;charset=UTF-8', 'Cache-Control': 'no-store', 'X-Salon-Slug': slug },
    });
  } catch (err) {
    console.error('[handleProposal] Error:', err);
    const msg = err instanceof Error ? err.message : 'Server error';
    return new Response(`<html><body style="background:#070B18;color:#F87171;font-family:sans-serif;padding:40px"><h1>Error</h1><p>${esc(msg)}</p></body></html>`, {
      status: 500,
      headers: { 'Content-Type': 'text/html;charset=UTF-8' },
    });
  }
};

// ── AI Chat Handler ───────────────────────────────────────────────────────────

async function handleAiChat(request: Request, env: Env, slug: string): Promise<Response> {
  const corsHeaders = {
    'Content-Type': 'application/json;charset=UTF-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  try {
    const body = await request.json() as { question?: string; message?: string; lang: string };
    const question = (body.question || body.message || '').trim();
    const { lang } = body;

    if (!question) {
      return new Response(JSON.stringify({ answer: lang === 'si' ? 'කරුණාකර ප්‍රශ්නයක් ඇතුළත් කරන්න.' : 'Please enter a question.' }), {
        headers: corsHeaders,
      });
    }

    const salon = slug ? await getSalonBySlug(env.DB, slug) : null;
    const salonName = salon?.business_name || 'your salon';
    const city = salon?.city || 'Sri Lanka';
    const setupFee = salon?.suggested_setup_fee_lkr || 15000;
    const monthlyFee = salon?.suggested_monthly_fee_lkr || 3500;
    const deadline = getOfferDeadline();

    const systemPrompt = lang === 'si'
      ? `ඔබ Geniuzlab හි AI සහකාරයා වේ. ඔබ ${salonName} (${city}) වෙනුවෙන් සකස් කරන ලද වෙබ් අඩවි යෝජනාව (Website Proposal) පිළිබඳව ගනුදෙනුකරු අසන ප්‍රශ්නවලට ආචාරශීලීව සහ මිත්‍රශීලීව පිළිතුරු සපයයි. ආරම්භක setup ගාස්තුව රු. ${setupFee.toLocaleString()} (එක් වරක් පමණක් ගෙවිය යුතු) වන අතර, මාසික ගාස්තුව රු. ${monthlyFee.toLocaleString()} කි. මෙම විශේෂ දීමනාව ${deadline} දක්වා වලංගු වේ. ගෙවීම් කළ යුත්තේ වෙබ් අඩවිය නිර්මාණය කිරීමෙන් පසුව, ගනුදෙනුකරු සම්පූර්ණයෙන්ම සෑහීමකට පත් වුවහොත් පමණි. ඉතා කෙටි, පැහැදිලි, සහ ස්වභාවික ශ්‍රී ලාංකේය සිංහල භාෂාවෙන් පිළිතුරු දෙන්න. Geniuzlab යනු ශ්‍රී ලංකාවේ සැලෝන් ව්‍යාපාර සඳහා වන ප්‍රමුඛතම ඩිජිටල් සේවා පියස වේ.`
      : `You are an AI assistant for Geniuzlab. You answer questions about the website proposal for ${salonName} (${city}). Setup fee: Rs. ${setupFee.toLocaleString()}. Monthly fee: Rs. ${monthlyFee.toLocaleString()}. Launch offer valid until ${deadline}. Reply in clear, friendly English. Keep answers short and practical. Geniuzlab is Sri Lanka's premier salon digital platform.`;

    let answer = '';

    try {
      if (env.AI) {
        const aiResponse = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: question },
          ],
          max_tokens: 300,
        });
        answer = (aiResponse as { response?: string })?.response || '';
      }
    } catch {
      // Fallback: rule-based responses
      answer = getFallbackAnswer(question, lang, salonName, setupFee, monthlyFee, deadline);
    }

    if (!answer) {
      answer = getFallbackAnswer(question, lang, salonName, setupFee, monthlyFee, deadline);
    }

    return new Response(JSON.stringify({ answer }), {
      headers: corsHeaders,
    });
  } catch (err) {
    return new Response(JSON.stringify({ answer: 'Sorry, I could not process your question right now. Please ask via WhatsApp.' }), {
      headers: corsHeaders,
    });
  }
}

function getFallbackAnswer(question: string, lang: string, name: string, setup: number, monthly: number, deadline: string): string {
  const q = question.toLowerCase();
  const si = lang === 'si';

  if (q.includes('ගාස්තු') || q.includes('මිල') || q.includes('price') || q.includes('cost') || q.includes('fee')) {
    return si
      ? `${name} සඳහා ආරම්භක setup ගාස්තුව රු. ${setup.toLocaleString()} (එක් වරක් පමණයි) වන අතර මාසික නඩත්තු ගාස්තුව රු. ${monthly.toLocaleString()} කි. ${deadline} ට පෙර ස්ථිර කළහොත් විශේෂ දීමනාව හිමි වේ.`
      : `Setup fee is Rs. ${setup.toLocaleString()} (one-time) and Rs. ${monthly.toLocaleString()}/month. If you sign up before ${deadline}, you get our launch discount.`;
  }
  if (q.includes('domain') || q.includes('website url') || q.includes('web address')) {
    return si
      ? `ඔබගේ සැලෝන් නාමයට ගැලපෙන ඩොමේන් එකක් (උදා: yoursalon.lk) ලබා ගැනීමට අපට සහාය විය හැකිය. ඩොමේන් ලියාපදිංචි ගාස්තුව රු. 1,800ක් වන අතර සැකසුම් ගාස්තුව රු. 500කි. ඔබ සතුව දැනටමත් ඩොමේන් එකක් තිබේ නම් එය නොමිලේ සම්බන්ධ කර දෙනු ලැබේ.`
      : `We'll help you get a domain like yoursalon.lk. Domain registration is Rs. 1,800/year. If you already own a domain, we connect it for free.`;
  }
  if (q.includes('කොපමණ කාලය') || q.includes('how long') || q.includes('when') || q.includes('ready') || q.includes('launch')) {
    return si
      ? `යෝජනාව ස්ථිර කළ දින සිට සාමාන්‍යයෙන් වැඩ කරන දින 5-7ක් ඇතුළත වෙබ් අඩවිය නිර්මාණය කර අවසන් කෙරේ. ඔබ ලාංඡනය (Logo) සහ ඡායාරූප ලබා දෙන වේගය අනුව මෙය වඩාත් ඉක්මන් කළ හැකිය.`
      : `Your website will be ready within 5–7 working days of accepting this proposal. The faster you send us your logo and photos, the faster we launch.`;
  }
  if (q.includes('whatsapp') || q.includes('booking') || q.includes('book')) {
    return si
      ? `ඔව්, වෙබ් අඩවියේ විශේෂ WhatsApp Booking බොත්තමක් ඇතුළත් වේ. ගනුදෙනුකරුවන්ට සේවාව, දිනය සහ වේලාව තෝරාගෙන සෘජුවම ඔබට WhatsApp පණිවිඩයක් එවිය හැකිය.`
      : `Yes! Your website includes a WhatsApp booking button. Clients can select their service, date, and time, then send you a booking message directly via WhatsApp.`;
  }
  if (q.includes('google') || q.includes('seo') || q.includes('search')) {
    return si
      ? `ඔව්, ඔබේ නගරයේ සැලෝන් සේවාවන් සොයන අයට පහසුවෙන්ම සොයාගත හැකි වන ලෙස Google සෙවුම් සඳහා වෙබ් අඩවිය සකස් කරනු ලැබේ (SEO Optimized). Google Maps ද මේ සමඟ සම්බන්ධ කෙරේ.`
      : `Yes! Your website is fully SEO-optimised so clients searching for salons in your city can find you on Google. We include local keywords, meta tags, and Google Maps integration.`;
  }
  if (q.includes('cancel') || q.includes('ස්ථිර') || q.includes('contract') || q.includes('lock')) {
    return si
      ? `කිසිදු අනිවාර්ය ගිවිසුම් කාලසීමාවක් (No lock-in contracts) නොමැත. ඕනෑම මාසයකදී ඔබට සේවාව නතර කළ හැකිය.`
      : `No lock-in contracts. You can cancel anytime. The monthly subscription is on a month-to-month basis with no penalties.`;
  }
  if (q.includes('photo') || q.includes('image') || q.includes('gallery') || q.includes('logo')) {
    return si
      ? `අප ඔබේ සැබෑ සැලෝන් ඡායාරූප සහ ලාංඡනය භාවිතා කරමු. වෙබ් අඩවිය ස්ථිර කළ පසු ඔබටම පාලක පැනලයෙන් ඡායාරූප ඇතුළත් කළ හැකිය. ලාංඡනයක් නොමැති නම් වෘත්තීය මට්ටමේ Monogram ලාංඡනයක් අප සකස් කර දෙන්නෙමු.`
      : `We use your actual logo and salon photos. You can upload more photos anytime through your self-serve dashboard. If you don't have a logo, we create a professional monogram logo for you.`;
  }
  if (q.includes('trust') || q.includes('legit') || q.includes('real') || q.includes('scam') || q.includes('genuine')) {
    return si
      ? `Geniuzlab යනු ශ්‍රී ලංකාවේ ලියාපදිංචි ව්‍යාපාරයකි. අපි මේ වන විට සැලෝන් ව්‍යාපාර 2,200කට අධික සංඛ්‍යාවක තොරතුරු සලසා ඇත්තෙමු. යෝජනාව ස්ථිර කිරීමට මුදල් ගෙවිය යුතු නැත, ගෙවීම් සිදු කරන්නේ වෙබ් අඩවිය පිළිබඳව ඔබ සම්පූර්ණයෙන්ම සෑහීමකට පත් වූ පසුවය.`
      : `Geniuzlab is a registered Sri Lankan business. We have built 2,200+ salon profiles. You don't need to pay to accept — we'll discuss payment after you're happy with the website preview.`;
  }
  return si
    ? `මේ පිළිබඳව වැඩිදුර සාකච්ඡා කිරීමට අපගේ WhatsApp අංකය (+94 71 957 7777) හරහා සෘජුවම සම්බන්ධ වන්න. අප ඔබට ඉක්මනින් සහාය වන්නෙමු.`
    : `For this specific question, please ask us directly on WhatsApp for the fastest answer. We respond within minutes during business hours.`;
}

// ── Acceptance Handler ────────────────────────────────────────────────────────

async function handleAcceptance(request: Request, env: Env, slug: string): Promise<Response> {
  try {
    const salon = await getSalonBySlug(env.DB, slug);
    if (!salon) return new Response('Not found', { status: 404 });
    await env.DB.prepare(
      `UPDATE outreach SET status = 'Converted', reply_received = 1, notes = COALESCE(notes || ' | Proposal accepted via onboarding page ' || datetime('now') || '.', 'Proposal accepted via onboarding page.') WHERE lead_id = ?`
    ).bind(salon.lead_id).run();
    return new Response(null, { status: 302, headers: { Location: `/onboard/${slug}` } });
  } catch (err) {
    return new Response('Error processing acceptance', { status: 500 });
  }
}

// ── Main Page Renderer ────────────────────────────────────────────────────────

function renderProposalPage(salon: SalonData, autoOpenChat = false, defaultLang = 'si'): string {
  const primary = salon.primary_color || '#7C3AED';
  const name = salon.business_name;
  const city = salon.city ?? 'Sri Lanka';
  const setupFee = salon.suggested_setup_fee_lkr || 15000;
  const monthlyFee = salon.suggested_monthly_fee_lkr || 3500;
  const deadline = getOfferDeadline();
  const slots = getWeeklySlots();
  const urgencyOffer = salon.urgency_offer ?? `Setup fee dropped from Rs. 25,000 to Rs. ${setupFee.toLocaleString()} — this month only.`;
  const proposalSummary = salon.proposal_summary ?? `We have designed a complete professional website for ${name}. Your clients will find you on Google, book via WhatsApp in seconds, and trust your business from the first visit.`;
  const waContactMsg = `ආයුබෝවන්! ${name} සඳහා website proposal ගැන කතා කිරීමට කැමතියි. 🙏`;
  const waContactLink = buildGeniuzlabWhatsAppLink(waContactMsg);
  const waEnContactLink = buildGeniuzlabWhatsAppLink(`Hello! I'd like to discuss the website proposal for ${name}.`);
  const waReceiptLink = buildGeniuzlabWhatsAppLink(`Payment receipt — ${name} (${salon.slug})`);
  const telLink = salon.tel_link || (salon.phone_primary ? `tel:${salon.phone_primary}` : '');
  const previewLink = `/preview/${salon.slug}`;
  const chatEndpoint = `/proposal/${salon.slug}/chat`;

  const services = [salon.service_category_1, salon.service_category_2, salon.service_category_3].filter(Boolean) as string[];
  const domains = buildDomainSuggestions(name, city);

  const logoHtml = `<div class="salon-identity-logo">${buildLogoBlock(salon, 'lg')}</div>`;

  const year = new Date().getFullYear();
  const nowMonth = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });

  // Sinhala translations for key content
  const siName = esc(name);
  const siCity = esc(city);
  const setupFmtd = setupFee.toLocaleString();
  const monthlyFmtd = monthlyFee.toLocaleString();
  const origPrice = Math.round(setupFee * 1.67 / 1000) * 1000; // ~67% more = original
  const origPriceFmtd = origPrice.toLocaleString();
  const totalFirst = (setupFee + monthlyFee + 1800 + 500).toLocaleString();

  return `<!DOCTYPE html>
<html lang="${defaultLang}" data-lang="${defaultLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex,nofollow">
  <title>Website Proposal — ${esc(name)} | Geniuzlab</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Noto+Sans+Sinhala:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    /* ── Reset & Tokens ── */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --p: ${esc(primary)};
      --p-dim: ${esc(primary)}33;
      --p-border: ${esc(primary)}55;
      --bg: #060A14;
      --bg2: #0C1220;
      --surface: #111827;
      --surface2: #1C2942;
      --border: rgba(255,255,255,0.07);
      --text: #F0F4FF;
      --muted: #7B8DB0;
      --gold: #F59E0B;
      --gold-dim: rgba(245,158,11,0.12);
      --green: #10B981;
      --red: #EF4444;
    }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'Inter', system-ui, sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      line-height: 1.6;
    }
    /* ── Language Switcher ── */
    [data-lang="si"] .en, [data-lang="si"] .en-inline { display: none !important; }
    [data-lang="en"] .si, [data-lang="en"] .si-inline { display: none !important; }

    /* ── Top Bar ── */
    .topbar {
      background: rgba(6,10,20,0.96);
      backdrop-filter: blur(24px);
      border-bottom: 1px solid var(--border);
      padding: 12px 24px;
      display: flex; align-items: center; justify-content: space-between;
      position: sticky; top: 0; z-index: 200;
    }
    .topbar-brand {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none;
    }
    .brand-mark {
      width: 34px; height: 34px;
      background: linear-gradient(135deg, var(--p), #06B6D4);
      border-radius: 9px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 900; font-size: 1rem; color: white;
    }
    .brand-name {
      font-weight: 800; font-size: 1.05rem;
      background: linear-gradient(135deg, var(--p), #38BDF8);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .topbar-right { display: flex; align-items: center; gap: 10px; }

    /* ── Language Toggle ── */
    .lang-toggle {
      display: flex; align-items: center;
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 10px; padding: 3px; gap: 2px;
    }
    .lang-btn {
      padding: 6px 13px; border-radius: 7px; border: none;
      font-size: 0.82rem; font-weight: 700; cursor: pointer;
      transition: all 0.2s; background: transparent; color: var(--muted);
    }
    .lang-btn.active {
      background: var(--p); color: white;
    }
    .topbar-cta {
      padding: 9px 20px; border-radius: 9px;
      background: var(--p); color: white;
      font-weight: 700; font-size: 0.85rem; text-decoration: none;
      border: none; cursor: pointer;
      transition: all 0.2s;
      display: none;
    }
    @media (min-width: 640px) { .topbar-cta { display: inline-flex; align-items: center; gap: 6px; } }
    .topbar-cta:hover { opacity: 0.9; transform: translateY(-1px); }

    /* ── Hero ── */
    .hero {
      padding: 64px 24px 48px;
      text-align: center;
      background: radial-gradient(ellipse 120% 80% at 50% -10%, var(--p-dim), transparent 65%);
      position: relative; overflow: hidden;
    }
    .salon-identity {
      display: flex; align-items: center; justify-content: center; gap: 14px;
      margin-bottom: 28px;
    }
    .salon-identity-logo img { height: 56px; width: auto; object-fit: contain; border-radius: 10px; display: block; }
    .salon-identity-logo > div { flex-shrink: 0; }
    .salon-logo-img { height: 56px; width: auto; object-fit: contain; border-radius: 10px; }
    .salon-monogram {
      width: 56px; height: 56px; border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem; font-weight: 900; color: white;
    }
    .salon-meta { text-align: left; }
    .salon-meta-label { font-size: 0.7rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 3px; }
    .salon-meta-name { font-size: 1.3rem; font-weight: 800; }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--p-dim); border: 1px solid var(--p-border);
      color: var(--p); font-size: 0.72rem; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.1em;
      padding: 6px 16px; border-radius: 9999px; margin-bottom: 20px;
    }
    .hero-headline {
      font-size: clamp(1.9rem, 5vw, 3.2rem);
      font-weight: 900; line-height: 1.1; margin-bottom: 14px;
      background: linear-gradient(145deg, #FFFFFF 0%, var(--p) 120%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .hero-headline.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .hero-sub { color: var(--muted); font-size: 1.05rem; max-width: 580px; margin: 0 auto 24px; }
    .hero-sub.si-h { font-family: 'Noto Sans Sinhala', sans-serif; font-size: 0.98rem; }
    .hero-meta-row {
      display: flex; align-items: center; justify-content: center;
      gap: 18px; flex-wrap: wrap; margin-bottom: 32px;
    }
    .hero-chip {
      display: flex; align-items: center; gap: 6px;
      background: var(--surface); border: 1px solid var(--border);
      padding: 6px 14px; border-radius: 9999px;
      font-size: 0.82rem; color: var(--muted);
    }
    .hero-cta-row {
      display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;
    }
    .cta-primary {
      display: inline-flex; align-items: center; gap: 9px;
      padding: 15px 36px; border-radius: 13px;
      background: linear-gradient(135deg, var(--p), #06B6D4);
      color: white; font-weight: 800; font-size: 1.05rem;
      text-decoration: none; border: none; cursor: pointer;
      box-shadow: 0 8px 32px var(--p-dim);
      transition: all 0.25s;
    }
    .cta-primary:hover { transform: translateY(-3px); box-shadow: 0 14px 40px var(--p-border); }
    .cta-secondary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 15px 28px; border-radius: 13px;
      background: transparent; color: var(--text);
      font-weight: 600; font-size: 0.98rem;
      text-decoration: none; border: 1px solid var(--border);
      transition: all 0.2s;
    }
    .cta-secondary:hover { border-color: var(--p); color: var(--p); }

    /* ── Layout ── */
    .container { max-width: 880px; margin: 0 auto; padding: 0 20px 80px; }

    /* ── Cards ── */
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px; padding: 32px;
      margin-bottom: 18px; position: relative; overflow: hidden;
    }
    .card::after {
      content: ''; position: absolute; top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--p), transparent);
    }
    .card-eyebrow {
      font-size: 0.68rem; font-weight: 700; letter-spacing: 0.12em;
      text-transform: uppercase; color: var(--p); margin-bottom: 8px;
    }
    .card-eyebrow.si-h { font-family: 'Noto Sans Sinhala', sans-serif; letter-spacing: 0; }
    .card h2 { font-size: 1.3rem; font-weight: 800; margin-bottom: 10px; }
    .card h2.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .card p { color: var(--muted); font-size: 0.94rem; line-height: 1.75; }
    .card p.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }

    /* ── Urgency Banner ── */
    .urgency-banner {
      background: linear-gradient(135deg, rgba(245,158,11,0.1), rgba(239,68,68,0.06));
      border: 1px solid rgba(245,158,11,0.28);
      border-radius: 16px; padding: 18px 22px;
      display: flex; align-items: flex-start; gap: 14px; margin-bottom: 18px;
    }
    .urgency-icon { font-size: 1.5rem; flex-shrink: 0; line-height: 1; margin-top: 2px; }
    .urgency-body h3 { font-size: 1rem; font-weight: 700; color: var(--gold); margin-bottom: 4px; }
    .urgency-body h3.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .urgency-body p { font-size: 0.87rem; color: #D4B04A; }
    .urgency-body p.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }

    /* ── Capacity Meter ── */
    .capacity-card {
      background: var(--surface); border: 1px solid rgba(239,68,68,0.2);
      border-radius: 16px; padding: 22px 28px; margin-bottom: 18px;
      display: flex; align-items: center; gap: 18px; flex-wrap: wrap;
    }
    .cap-icon { font-size: 2rem; flex-shrink: 0; }
    .cap-body { flex: 1; min-width: 200px; }
    .cap-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted); margin-bottom: 8px; font-weight: 600; }
    .cap-label.si-h { font-family: 'Noto Sans Sinhala', sans-serif; letter-spacing: 0; }
    .cap-bar { height: 8px; background: var(--surface2); border-radius: 99px; overflow: hidden; margin-bottom: 6px; }
    .cap-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--green), var(--gold), var(--red)); width: 75%; }
    .cap-note { font-size: 0.82rem; color: var(--muted); }
    .cap-note strong { color: var(--red); }
    .cap-note.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .cap-deadline { font-size: 0.85rem; font-weight: 700; color: var(--gold); text-align: right; white-space: nowrap; }
    .cap-deadline.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }

    /* ── Value Props ── */
    .value-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-top: 18px; }
    .value-item {
      background: var(--surface2); border: 1px solid var(--border);
      border-radius: 14px; padding: 20px 18px;
    }
    .value-icon { font-size: 1.8rem; margin-bottom: 10px; }
    .value-title { font-size: 0.95rem; font-weight: 700; margin-bottom: 5px; }
    .value-title.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .value-desc { font-size: 0.82rem; color: var(--muted); line-height: 1.55; }
    .value-desc.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }

    /* ── Pricing ── */
    .pricing-header { margin-bottom: 18px; }
    .pricing-hero {
      display: flex; align-items: flex-start; gap: 20px;
      background: linear-gradient(135deg, var(--p-dim), transparent);
      border: 1px solid var(--p-border); border-radius: 18px;
      padding: 28px; margin-bottom: 16px; position: relative; overflow: hidden;
    }
    .pricing-hero::before {
      content: '🚀'; position: absolute; right: 20px; top: 16px;
      font-size: 3rem; opacity: 0.08;
    }
    .price-main-badge {
      background: var(--green); color: white;
      font-size: 0.72rem; font-weight: 800; text-transform: uppercase;
      letter-spacing: 0.1em; padding: 4px 12px; border-radius: 9999px;
      margin-bottom: 10px; display: inline-block;
    }
    .price-main-badge.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .price-big { font-size: 2.8rem; font-weight: 900; color: var(--text); line-height: 1; }
    .price-was { font-size: 1rem; color: var(--muted); text-decoration: line-through; margin-left: 10px; }
    .price-unit { font-size: 0.82rem; color: var(--muted); margin-top: 4px; }
    .price-unit.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .price-monthly { font-size: 1.1rem; color: var(--muted); margin-top: 12px; }
    .price-monthly strong { color: var(--text); font-size: 1.4rem; }
    .invoice-table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 0.9rem; }
    .invoice-table th { text-align: left; padding: 10px 14px; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); background: var(--surface2); }
    .invoice-table th.si-h { font-family: 'Noto Sans Sinhala', sans-serif; letter-spacing: 0; }
    .invoice-table th:last-child { text-align: right; }
    .invoice-table td { padding: 13px 14px; border-bottom: 1px solid var(--border); }
    .invoice-table td:last-child { text-align: right; font-weight: 700; }
    .invoice-table tr:last-child td { border-bottom: none; }
    .invoice-total-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 16px 18px; margin-top: 14px;
      background: var(--p-dim); border: 1px solid var(--p-border);
      border-radius: 12px;
    }
    .invoice-total-label { font-weight: 700; font-size: 0.95rem; }
    .invoice-total-label.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .invoice-total-amount { font-weight: 900; font-size: 1.4rem; color: var(--p); }
    .invoice-note { font-size: 0.78rem; color: var(--muted); margin-top: 10px; }
    .invoice-note.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }

    /* ── Features list ── */
    .features { list-style: none; margin-top: 14px; display: grid; gap: 9px; }
    .features li {
      display: flex; align-items: flex-start; gap: 12px;
      background: var(--surface2); border: 1px solid var(--border);
      border-radius: 10px; padding: 12px 14px;
      font-size: 0.9rem;
    }
    .features li.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .fi { color: var(--green); font-size: 0.9rem; flex-shrink: 0; margin-top: 2px; }

    /* ── Comparison Table ── */
    .comparison { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 0.88rem; }
    .comparison th { padding: 12px 14px; text-align: center; font-size: 0.78rem; font-weight: 700; }
    .comparison th:first-child { text-align: left; }
    .comparison th.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .comparison td { padding: 12px 14px; border-bottom: 1px solid var(--border); }
    .comparison td:not(:first-child) { text-align: center; }
    .comparison td.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .comparison tr:last-child td { border-bottom: none; }
    .comp-yes { color: var(--green); font-weight: 700; font-size: 1.1rem; }
    .comp-no { color: #374151; font-size: 1.1rem; }
    .comp-col-us { background: var(--p-dim); }
    .comp-head-us { background: var(--p); color: white; border-radius: 8px 8px 0 0; padding: 12px 20px; }
    .comp-head-us.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }

    /* ── Onboarding Steps ── */
    .steps { display: flex; gap: 12px; flex-wrap: wrap; margin: 20px 0 28px; }
    .step {
      flex: 1; min-width: 110px; display: flex; flex-direction: column;
      align-items: center; text-align: center; gap: 8px;
    }
    .step-num {
      width: 44px; height: 44px; border-radius: 12px;
      background: linear-gradient(135deg, var(--p), #06B6D4);
      display: flex; align-items: center; justify-content: center;
      font-weight: 900; font-size: 1.1rem; color: white;
      flex-shrink: 0;
    }
    .step-label { font-size: 0.82rem; color: var(--muted); line-height: 1.4; }
    .step-label.si-h { font-family: 'Noto Sans Sinhala', sans-serif; font-size: 0.78rem; }
    .accept-form { text-align: center; }
    .accept-btn {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 18px 52px; border-radius: 14px;
      background: linear-gradient(135deg, var(--p), #06B6D4);
      color: white; font-weight: 900; font-size: 1.1rem;
      border: none; cursor: pointer; text-decoration: none;
      box-shadow: 0 8px 40px var(--p-dim);
      transition: all 0.25s;
    }
    .accept-btn:hover { transform: translateY(-3px); box-shadow: 0 16px 48px var(--p-border); }
    .accept-btn.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .accept-note { font-size: 0.78rem; color: var(--muted); margin-top: 14px; }
    .accept-note.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }

    /* ── WA Buttons ── */
    .wa-row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px; }
    .wa-btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 13px 24px; border-radius: 12px;
      font-weight: 700; font-size: 0.9rem; text-decoration: none;
      transition: all 0.2s;
    }
    .wa-green {
      background: linear-gradient(135deg, #16A34A, #15803D);
      color: white; box-shadow: 0 4px 20px rgba(22,163,74,0.28);
    }
    .wa-green:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(22,163,74,0.42); }
    .wa-ghost {
      background: var(--surface2); border: 1px solid var(--border);
      color: var(--text);
    }
    .wa-ghost:hover { border-color: var(--p); color: var(--p); }

    /* ── Domain chips ── */
    .domain-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
    .d-chip {
      padding: 8px 16px; border-radius: 9999px;
      background: var(--surface2); border: 1px solid var(--border);
      font-family: monospace; font-size: 0.85rem; color: var(--text);
      transition: all 0.2s; cursor: default;
    }
    .d-chip.rec { border-color: var(--p); background: var(--p-dim); color: var(--p); }
    .cname-box {
      background: #050912; border: 1px solid var(--border);
      border-radius: 10px; padding: 16px; margin-top: 14px;
      font-family: monospace; font-size: 0.82rem; color: #7DD3FC; line-height: 2;
    }
    .cname-label { font-family: 'Inter', sans-serif; font-size: 0.72rem; color: var(--muted); margin-bottom: 8px; }

    /* ── Trust badges ── */
    .trust-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; margin-top: 18px; }
    .trust-item { background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; padding: 18px 14px; text-align: center; }
    .trust-icon { font-size: 1.7rem; margin-bottom: 7px; }
    .trust-val { font-size: 1.1rem; font-weight: 800; color: var(--text); }
    .trust-label { font-size: 0.76rem; color: var(--muted); margin-top: 3px; line-height: 1.4; }
    .trust-label.si-h { font-family: 'Noto Sans Sinhala', sans-serif; }

    /* ── Services chips ── */
    .svc-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    .svc-chip { padding: 6px 14px; border-radius: 9999px; background: var(--surface2); border: 1px solid var(--border); font-size: 0.82rem; }

    /* ── AI Chat ── */
    .chat-widget {
      position: fixed; bottom: 24px; right: 24px; z-index: 500;
    }
    .chat-btn {
      width: 60px; height: 60px; border-radius: 50%;
      background: linear-gradient(135deg, var(--p), #06B6D4);
      border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 8px 32px var(--p-border);
      transition: all 0.3s;
      color: white; font-size: 1.5rem;
    }
    .chat-btn:hover { transform: scale(1.1); }
    .chat-panel {
      position: absolute; bottom: 72px; right: 0;
      width: 340px; background: var(--surface);
      border: 1px solid var(--border); border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.6);
      overflow: hidden; display: none;
      flex-direction: column;
      max-height: 480px;
    }
    .chat-panel.open { display: flex; }
    .chat-header {
      padding: 16px 18px;
      background: linear-gradient(135deg, var(--p), #06B6D4);
      display: flex; align-items: center; gap: 12px;
    }
    .chat-avatar {
      width: 36px; height: 36px; border-radius: 50%;
      background: rgba(255,255,255,0.2);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem;
    }
    .chat-header-info h4 { font-size: 0.9rem; font-weight: 700; color: white; }
    .chat-header-info p { font-size: 0.75rem; color: rgba(255,255,255,0.75); }
    .chat-close {
      margin-left: auto; background: transparent; border: none;
      color: rgba(255,255,255,0.8); font-size: 1.2rem; cursor: pointer;
      line-height: 1; padding: 4px;
    }
    .chat-messages {
      flex: 1; overflow-y: auto; padding: 16px;
      display: flex; flex-direction: column; gap: 10px;
    }
    .msg {
      display: flex; gap: 8px; max-width: 88%;
    }
    .msg.user { align-self: flex-end; flex-direction: row-reverse; }
    .msg-bubble {
      padding: 10px 14px; border-radius: 14px;
      font-size: 0.85rem; line-height: 1.5;
    }
    .msg.bot .msg-bubble {
      background: var(--surface2); color: var(--text);
      border-radius: 4px 14px 14px 14px;
    }
    .msg.user .msg-bubble {
      background: linear-gradient(135deg, var(--p), #06B6D4);
      color: white; border-radius: 14px 4px 14px 14px;
    }
    .msg-avatar {
      width: 28px; height: 28px; border-radius: 50%;
      background: var(--p-dim); border: 1px solid var(--p-border);
      display: flex; align-items: center; justify-content: center;
      font-size: 0.75rem; flex-shrink: 0; margin-top: 2px;
    }
    .chat-typing {
      display: flex; gap: 4px; padding: 12px 14px;
      background: var(--surface2); border-radius: 14px; width: fit-content;
    }
    .typing-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--muted); animation: bounce 1.2s infinite; }
    .typing-dot:nth-child(2) { animation-delay: 0.2s; }
    .typing-dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes bounce { 0%,60%,100% { transform: translateY(0); } 30% { transform: translateY(-5px); } }
    .chat-input-row {
      display: flex; gap: 8px; padding: 12px 14px;
      border-top: 1px solid var(--border);
    }
    .chat-input {
      flex: 1; background: var(--surface2); border: 1px solid var(--border);
      color: var(--text); border-radius: 10px; padding: 10px 14px;
      font-size: 0.85rem; font-family: inherit;
    }
    .chat-input:focus { outline: none; border-color: var(--p); }
    .chat-send {
      width: 38px; height: 38px; border-radius: 10px;
      background: var(--p); border: none; color: white;
      cursor: pointer; font-size: 1rem; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      transition: opacity 0.2s;
    }
    .chat-send:hover { opacity: 0.85; }
    .chat-quick { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 14px 12px; }
    .quick-btn {
      padding: 5px 12px; border-radius: 9999px;
      background: var(--surface2); border: 1px solid var(--border);
      color: var(--muted); font-size: 0.76rem; cursor: pointer;
      transition: all 0.2s; font-family: inherit;
    }
    .quick-btn:hover { border-color: var(--p); color: var(--p); }

    /* ── Footer ── */
    .prop-footer {
      text-align: center; padding: 32px 24px;
      border-top: 1px solid var(--border);
      font-size: 0.78rem; color: var(--muted);
    }
    .prop-footer a { color: var(--p); text-decoration: none; }
    .powered-by { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 8px; }

    /* ── Utility ── */
    .pill {
      display: inline-block; padding: 3px 12px;
      border-radius: 9999px; font-size: 0.75rem; font-weight: 700;
    }
    .pill-gold { background: rgba(245,158,11,0.15); border: 1px solid rgba(245,158,11,0.3); color: var(--gold); }
    .pill-green { background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.25); color: var(--green); }
    .si-h { font-family: 'Noto Sans Sinhala', sans-serif; }
    .text-muted { color: var(--muted); }
    .text-gold { color: var(--gold); }

    @media (max-width: 640px) {
      .card { padding: 22px 18px; }
      .hero { padding: 48px 16px 36px; }
      .chat-panel { width: 300px; }
      .chat-widget { bottom: 16px; right: 16px; }
      .pricing-hero { flex-direction: column; }
      .steps { gap: 8px; }
      .topbar { padding: 10px 16px; }
    }
  </style>
</head>
<body>

<!-- ── Top Bar ── -->
<nav class="topbar" id="topbar">
  <a href="https://www.geniuzlab.com" target="_blank" class="topbar-brand" rel="noopener">
    <div class="brand-mark">G</div>
    <span class="brand-name">Geniuzlab</span>
  </a>
  <div class="topbar-right">
    <button id="lang-toggle" onclick="toggleLangClick()"></button>
    <a href="#accept-now" class="topbar-cta" data-en="Accept Proposal" data-si="යෝජනාව ස්ථිර කරන්න">යෝජනාව ස්ථිර කරන්න</a>
  </div>
</nav>

<!-- ── Hero ── -->
<section class="hero">
  <div class="salon-identity">
    ${logoHtml}
    <div class="salon-meta">
      <div class="salon-meta-label" data-en="Exclusive Proposal for" data-si="සුවිශේෂී වෙබ් අඩවි යෝජනාව">සුවිශේෂී වෙබ් අඩවි යෝජනාව</div>
      <div class="salon-meta-name">${siName}</div>
    </div>
  </div>

  <div class="hero-badge">✨ Geniuzlab · salon.geniuzlab.com</div>

  <h1 class="hero-headline si-h" data-en="Your Premium Website<br>Is Ready to Launch" data-si="ඔබේ ව්‍යාපාරයට ගැලපෙන<br>Premium වෙබ් අඩවිය සූදානම්!">ඔබේ ව්‍යාපාරයට ගැලපෙන<br>Premium වෙබ් අඩවිය සූදානම්!</h1>

  <p class="hero-sub si-h" data-en="We&#39;ve designed a conversion-optimised website for ${siName}. Clients find you on Google, book via WhatsApp in seconds, and trust your business from the first click." data-si="${siName} වෙනුවෙන් විශේෂයෙන් සැලසුම් කළ වෘත්තීය මට්ටමේ වෙබ් අඩවියක් Geniuzlab විසින් සූදානම් කර ඇත. මෙය Google සෙවුම් අතර ඉහළින්ම දිස්වන අතර, ගනුදෙනුකරුවන්ට පහසුවෙන්ම WhatsApp හරහා වේලාවන් වෙන්කරවා (Book) ගත හැකිය.">${siName} වෙනුවෙන් විශේෂයෙන් සැලසුම් කළ වෘත්තීය මට්ටමේ වෙබ් අඩවියක් Geniuzlab විසින් සූදානම් කර ඇත. මෙය Google සෙවුම් අතර ඉහළින්ම දිස්වන අතර, ගනුදෙනුකරුවන්ට පහසුවෙන්ම WhatsApp හරහා වේලාවන් වෙන්කරවා (Book) ගත හැකිය.</p>

  <div class="hero-meta-row">
    <span class="hero-chip">📍 ${siCity}</span>
    ${salon.niche_category ? `<span class="hero-chip">💼 ${esc(salon.niche_category)}</span>` : ''}
    ${salon.phone_primary ? `<span class="hero-chip">📞 ${esc(salon.phone_primary)}</span>` : ''}
  </div>

  <div class="hero-cta-row">
    <a href="#accept-now" class="cta-primary" data-en="🚀 Accept &amp; Get Started" data-si="🚀 යෝජනාව ස්ථිර කරන්න">🚀 යෝජනාව ස්ථිර කරන්න</a>
    <a href="${esc(previewLink)}" target="_blank" class="cta-secondary" data-en="👁 View Your Preview" data-si="👁 වෙබ් අඩවිය නරඹන්න">👁 වෙබ් අඩවිය නරඹන්න</a>
  </div>
</section>

<div class="container">

  <!-- ── Urgency Banner ── -->
  <div class="urgency-banner">
    <div class="urgency-icon">⚡</div>
    <div class="urgency-body">
      <h3 class="si-h" data-en="Launch Month Special Offer" data-si="මෙම මාසය සඳහා සීමිත දීමනාව">මෙම මාසය සඳහා සීමිත දීමනාව</h3>
      <p class="si-h" data-en="${esc(urgencyOffer)} Valid until ${deadline}." data-si="වෙබ් අඩවිය සාදා ගැනීමේ ආරම්භක ගාස්තුව (One-time Setup Fee) රු. ${origPriceFmtd} සිට රු. ${setupFmtd} දක්වා අඩු කර ඇත. මෙම විශේෂ දීමනාව ලබා ගැනීමට ${deadline} ට පෙර ස්ථිර කරන්න.">වෙබ් අඩවිය සාදා ගැනීමේ ආරම්භක ගාස්තුව (One-time Setup Fee) රු. ${origPriceFmtd} සිට රු. ${setupFmtd} දක්වා අඩු කර ඇත. මෙම විශේෂ දීමනාව ලබා ගැනීමට ${deadline} ට පෙර ස්ථිර කරන්න.</p>
    </div>
  </div>

  <!-- ── Capacity Meter ── -->
  <div class="capacity-card">
    <div class="cap-icon">🏷️</div>
    <div class="cap-body">
      <div class="cap-label si-h" data-en="This Week&#x27;s Remaining Setup Slots" data-si="මෙම සතිය සඳහා ඉතිරිව ඇති සීමිත අවස්ථා">මෙම සතිය සඳහා ඉතිරිව ඇති සීමිත අවස්ථා</div>
      <div class="cap-bar"><div class="cap-fill"></div></div>
      <div class="cap-note si-h" data-en="We accept only &lt;strong&gt;${slots} new setups per week&lt;/strong&gt; to ensure quality. Book your slot now." data-si="ගුණාත්මක සේවාවක් සැපයීම සඳහා අප සතියකට ලබා ගන්නේ නව වෙබ් අඩවි &lt;strong&gt;${slots}ක්&lt;/strong&gt; පමණි.">ගුණාත්මක සේවාවක් සැපයීම සඳහා අප සතියකට ලබා ගන්නේ නව වෙබ් අඩවි <strong>${slots}ක්</strong> පමණි.</div>
    </div>
    <div>
      <div class="cap-deadline si-h" data-en="Offer valid&lt;br&gt;until ${esc(deadline)}" data-si="දීමනාව වලංගු වන්නේ&lt;br&gt;${esc(deadline)} දක්වා පමණි">දීමනාව වලංගු වන්නේ<br>${esc(deadline)} දක්වා පමණි</div>
    </div>
  </div>

  <!-- ── Business Value ── -->
  <div class="card">
    <div class="card-eyebrow si-h" data-en="Why Your Salon Needs This" data-si="ව්‍යාපාරික වටිනාකම">ව්‍යාපාරික වටිනාකම</div>
    <h2 class="si-h" data-en="What a Website Does for Your Business" data-si="Website එකක් ඔබේ salon-ය කෙසේ වෙනස් කරයිද?">Website එකක් ඔබේ salon-ය කෙසේ වෙනස් කරයිද?</h2>
    <div class="value-grid">
      <div class="value-item">
        <div class="value-icon">🌐</div>
        <div class="value-title si-h" data-en="Found on Google" data-si="Google සෙවුම් අතරට එක් වේ">Google සෙවුම් අතරට එක් වේ</div>
        <div class="value-desc si-h" data-en="Clients searching &quot;salon in ${siCity}&quot; will find you — not just on Instagram, but on Google too." data-si="ගනුදෙනුකරුවන් Google හි &quot;${siCity} හි සැලෝන්&quot; ලෙස සෙවූ විට ඔබේ ව්‍යාපාරය පහසුවෙන්ම සොයාගත හැකිය.">ගනුදෙනුකරුවන් Google හි "${siCity} හි සැලෝන්" ලෙස සෙවූ විට ඔබේ ව්‍යාපාරය පහසුවෙන්ම සොයාගත හැකිය.</div>
      </div>
      <div class="value-item">
        <div class="value-icon">💬</div>
        <div class="value-title si-h" data-en="Instant WhatsApp Booking" data-si="පහසු WhatsApp Booking">පහසු WhatsApp Booking</div>
        <div class="value-desc si-h" data-en="Clients book without calling. One tap on the WhatsApp button and their appointment is requested instantly." data-si="ගනුදෙනුකරුවන්ට ඇමතුම් ලබා නොදී, එක් ක්ලික් කිරීමකින් පහසුවෙන්ම WhatsApp හරහා වේලාවන් වෙන්කරවා ගත හැකිය.">ගනුදෙනුකරුවන්ට ඇමතුම් ලබා නොදී, එක් ක්ලික් කිරීමකින් පහසුවෙන්ම WhatsApp හරහා වේලාවන් වෙන්කරවා ගත හැකිය.</div>
      </div>
      <div class="value-item">
        <div class="value-icon">🏆</div>
        <div class="value-title si-h" data-en="Premium Brand Image" data-si="විශ්වාසනීය ප්‍රතිරූපය">විශ්වාසනීය ප්‍රතිරූපය</div>
        <div class="value-desc si-h" data-en="Clients trust salons with a professional website far more than one with only an Instagram page." data-si="වෘත්තීය මට්ටමේ වෙබ් අඩවියක් තිබීම සැලෝන් ව්‍යාපාරයක විශ්වාසනීයත්වය සහ පිළිගැනීම බෙහෙවින් ඉහළ නංවයි.">වෘත්තීය මට්ටමේ වෙබ් අඩවියක් තිබීම සැලෝන් ව්‍යාපාරයක විශ්වාසනීයත්වය සහ පිළිගැනීම බෙහෙවින් ඉහළ නංවයි.</div>
      </div>
      <div class="value-item">
        <div class="value-icon">📱</div>
        <div class="value-title si-h" data-en="Mobile-First Design" data-si="ජංගම දුරකථන සඳහා මනාව ගැලපෙන">ජංගම දුරකථන සඳහා මනාව ගැලපෙන</div>
        <div class="value-desc si-h" data-en="85% of your clients browse on their phones. Your site is pixel-perfect on every screen size." data-si="85% කට වඩා ගනුදෙනුකරුවන් ජංගම දුරකථන භාවිතා කරන බැවින්, ඕනෑම දුරකථනයක ඉතා වේගයෙන් සහ පැහැදිලිව දිස්වන ලෙස වෙබ් අඩවිය සකසා ඇත.">85% කට වඩා ගනුදෙනුකරුවන් ජංගම දුරකථන භාවිතා කරන බැවින්, ඕනෑම දුරකථනයක ඉතා වේගයෙන් සහ පැහැදිලිව දිස්වන ලෙස වෙබ් අඩවිය සකසා ඇත.</div>
      </div>
      <div class="value-item">
        <div class="value-icon">✏️</div>
        <div class="value-title si-h" data-en="Edit It Yourself" data-si="පහසු පාලක පැනලය">පහසු පාලක පැනලය</div>
        <div class="value-desc si-h" data-en="Update services, prices, and photos yourself anytime via your private dashboard. No tech skills needed." data-si="වෙබ් අඩවියේ ඡායාරූප, සේවාවන් සහ මිල ගණන් ඕනෑම වේලාවක ඔබටම පහසුවෙන් යාවත්කාලීන (Update) කළ හැකිය.">වෙබ් අඩවියේ ඡායාරූප, සේවාවන් සහ මිල ගණන් ඕනෑම වේලාවක ඔබටම පහසුවෙන් යාවත්කාලීන (Update) කළ හැකිය.</div>
      </div>
      <div class="value-item">
        <div class="value-icon">📊</div>
        <div class="value-title si-h" data-en="See Who Visits" data-si="පාරිභෝගික දත්ත විශ්ලේෂණය">පාරිභෝගික දත්ත විශ්ලේෂණය</div>
        <div class="value-desc si-h" data-en="See how many clients viewed your page, clicked WhatsApp, or checked your services — all in your dashboard." data-si="වෙබ් අඩවියට පැමිණි පිරිස සහ WhatsApp ක්ලික් කළ ගණන වැනි තොරතුරු ඔබේ පාලක පැනලයෙන් පහසුවෙන්ම බලාගත හැකිය.">වෙබ් අඩවියට පැමිණි පිරිස සහ WhatsApp ක්ලික් කළ ගණන වැනි තොරතුරු ඔබේ පාලක පැනලයෙන් පහසුවෙන්ම බලාගත හැකිය.</div>
      </div>
    </div>
  </div>

  <!-- ── Proposal Content ── -->
  <div class="card">
    <div class="card-eyebrow si-h" data-en="What We Built for You" data-si="සුවිශේෂී සැලසුම">සුවිශේෂී සැලසුම</div>
    <h2 class="si-h" data-en="Your Custom Website — Already Built" data-si="ඔබේ website සකස් කළ ආකාරය">ඔබේ website සකස් කළ ආකාරය</h2>
    <p class="si-h" data-en="${esc(proposalSummary)}" data-si="${esc(proposalSummary.replace(name, siName))}">${esc(proposalSummary.replace(name, siName))}</p>
    ${services.length > 0 ? `<div class="svc-chips">${services.map(s => `<span class="svc-chip">✦ ${esc(s)}</span>`).join('')}</div>` : ''}
  </div>

  <!-- ── Geniuzlab Trust ── -->
  <div class="card">
    <div class="card-eyebrow si-h" data-en="About Geniuzlab" data-si="අපගේ සන්නාමය">අපගේ සන්නාමය</div>
    <h2 class="si-h" data-en="Sri Lanka's #1 Salon Digital Platform" data-si="ශ්‍රී ලංකාවේ #1 Salon Digital Platform">ශ්‍රී ලංකාවේ #1 Salon Digital Platform</h2>
    <p class="si-h" data-en="Geniuzlab specialises in helping salons and beauty businesses across Sri Lanka grow their client base with professional websites, online bookings, and smart digital marketing." data-si="Geniuzlab හරහා ශ්‍රී ලංකාවේ සැලෝන් ව්‍යාපාර සඳහා වෘත්තීය මට්ටමේ වෙබ් අඩවි, ඔන්ලයින් බුකින් පහසුකම් සහ ඩිජිටල් අලෙවිකරණ සේවාවන් සලසයි.">Geniuzlab හරහා ශ්‍රී ලංකාවේ සැලෝන් ව්‍යාපාර සඳහා වෘත්තීය මට්ටමේ වෙබ් අඩවි, ඔන්ලයින් බුකින් පහසුකම් සහ ඩිජිටල් අලෙවිකරණ සේවාවන් සලසයි.</p>
    <div class="trust-grid">
      <div class="trust-item">
        <div class="trust-icon">🏪</div>
        <div class="trust-val">2,200+</div>
        <div class="trust-label" data-en="Salon profiles" data-si="සැලෝන් පැතිකඩ">සැලෝන් පැතිකඩ</div>
      </div>
      <div class="trust-item">
        <div class="trust-icon">🌍</div>
        <div class="trust-val">Cloudflare</div>
        <div class="trust-label si-h" data-en="Global CDN — ultra-fast" data-si="Global CDN — ඉහළම වේගය">Global CDN — ඉහළම වේගය</div>
      </div>
      <div class="trust-item">
        <div class="trust-icon">🛡️</div>
        <div class="trust-val">SSL+DDoS</div>
        <div class="trust-label si-h" data-en="Enterprise security" data-si="ආරක්ෂිත සේවාදායක">Enterprise security</div>
      </div>
      <div class="trust-item">
        <div class="trust-icon">📱</div>
        <div class="trust-val">Mobile-First</div>
        <div class="trust-label si-h" data-en="Every device, perfect" data-si="සෑම device-කම">සෑම device-කම</div>
      </div>
      <div class="trust-item">
        <div class="trust-icon">🔍</div>
        <div class="trust-val">SEO Ready</div>
        <div class="trust-label si-h" data-en="Found on Google" data-si="Google සෙවුම්වල මුල් තැනට">Google සෙවුම්වල මුල් තැනට</div>
      </div>
      <div class="trust-item">
        <div class="trust-icon">✏️</div>
        <div class="trust-val">Self-Serve</div>
        <div class="trust-label si-h" data-en="Edit content yourself" data-si="පහසුවෙන් වෙනස් කළ හැකි">පහසුවෙන් වෙනස් කළ හැකි</div>
      </div>
    </div>
  </div>

  <!-- ── Comparison ── -->
  <div class="card">
    <div class="card-eyebrow si-h" data-en="Instagram vs. Professional Website" data-si="සංසන්දනය">සංසන්දනය</div>
    <h2 class="si-h" data-en="Why a Website Beats Instagram-Only" data-si="Instagram page-ම ඇතිද? Website-ය ගත යුතු ඇයි?">Instagram page-ම ඇතිද? Website-ය ගත යුතු ඇයි?</h2>
    <p class="si-h" data-en="Most salons only have Instagram. A website puts you ahead of 90% of your local competition." data-si="බොහෝ සැලෝන් ආයතන සමාජ මාධ්‍ය පමණක් භාවිතා කරයි. නමුත් වෘත්තීය මට්ටමේ වෙබ් අඩවියක් තිබීම ඔබේ ව්‍යාපාරය තරඟකරුවන් අතර ඉදිරියෙන්ම තබයි.">බොහෝ සැලෝන් ආයතන සමාජ මාධ්‍ය පමණක් භාවිතා කරයි. නමුත් වෘත්තීය මට්ටමේ වෙබ් අඩවියක් තිබීම ඔබේ ව්‍යාපාරය තරඟකරුවන් අතර ඉදිරියෙන්ම තබයි.</p>
    <table class="comparison" style="margin-top:18px">
      <thead>
        <tr>
          <th></th>
          <th>Instagram Only</th>
          <th class="comp-head-us si-h" data-en="Geniuzlab Website ✨" data-si="Geniuzlab වෙබ් අඩවිය ✨">Geniuzlab වෙබ් අඩවිය ✨</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="si-h" data-en="Shows on Google search" data-si="Google සෙවුම් අතර දිස්වීම">Google සෙවුම් අතර දිස්වීම</td>
          <td class="comp-no">✗</td>
          <td class="comp-yes comp-col-us">✓</td>
        </tr>
        <tr>
          <td class="si-h" data-en="WhatsApp booking button" data-si="WhatsApp බුකින් බොත්තම">WhatsApp බුකින් බොත්තම</td>
          <td class="comp-no">✗</td>
          <td class="comp-yes comp-col-us">✓</td>
        </tr>
        <tr>
          <td class="si-h" data-en="Service menu + prices" data-si="සේවා ලැයිස්තුව සහ මිල ගණන්">සේවා ලැයිස්තුව සහ මිල ගණන්</td>
          <td class="comp-no">✗</td>
          <td class="comp-yes comp-col-us">✓</td>
        </tr>
        <tr>
          <td class="si-h" data-en="Professional brand image" data-si="වෘත්තීය ප්‍රතිරූපය">වෘත්තීය ප්‍රතිරූපය</td>
          <td style="color:var(--muted);font-size:0.85rem">Partial</td>
          <td class="comp-yes comp-col-us">✓</td>
        </tr>
        <tr>
          <td class="si-h" data-en="Google Maps integration" data-si="Google සිතියම් සම්බන්ධතාව">Google සිතියම් සම්බන්ධතාව</td>
          <td class="comp-no">✗</td>
          <td class="comp-yes comp-col-us">✓</td>
        </tr>
        <tr>
          <td class="si-h" data-en="Client testimonials section" data-si="පාරිභෝගික අදහස් දැක්වීම්">පාරිභෝගික අදහස් දැක්වීම්</td>
          <td class="comp-no">✗</td>
          <td class="comp-yes comp-col-us">✓</td>
        </tr>
        <tr>
          <td class="si-h" data-en="Visitor analytics dashboard" data-si="පැමිණෙන පිරිස් නිරීක්ෂණය">පැමිණෙන පිරිස් නිරීක්ෂණය</td>
          <td class="comp-no">✗</td>
          <td class="comp-yes comp-col-us">✓</td>
        </tr>
        <tr>
          <td class="si-h" data-en="Update content without paying a dev" data-si="නොමිලේම තොරතුරු වෙනස් කිරීම">නොමිලේම තොරතුරු වෙනස් කිරීම</td>
          <td class="comp-no">N/A</td>
          <td class="comp-yes comp-col-us">✓</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- ── Pricing Invoice ── -->
  <div class="card" id="invoice">
    <div class="card-eyebrow" data-en="Pricing &amp; Invoice Summary" data-si="ගාස්තු සහ ඉන්වොයිසිය">ගාස්තු සහ ඉන්වොයිසිය</div>
    <h2 class="si-h" data-en="Transparent Pricing — No Hidden Fees" data-si="පැහැදිලි මිල ගණන් — සඟවන ලද ගාස්තු නොමැත">පැහැදිලි මිල ගණන් — සඟවන ලද ගාස්තු නොමැත</h2>
 
    <div class="pricing-hero">
      <div>
        <div class="price-main-badge si-h" data-en="🎉 Launch Offer — ${esc(nowMonth)}" data-si="🎉 දීමනාව — ${esc(nowMonth)}">🎉 දීමනාව — ${esc(nowMonth)}</div>
        <div>
          <span class="price-big">Rs. ${setupFmtd}</span>
          <span class="price-was">Rs. ${origPriceFmtd}</span>
        </div>
        <div class="price-unit si-h" data-en="One-time setup fee (design &amp; launch)" data-si="ආරම්භක සැකසුම් ගාස්තුව (එක් වරක් පමණක්)">ආරම්භක සැකසුම් ගාස්තුව (එක් වරක් පමණක්)</div>
        <div class="price-monthly si-h" data-en="Then: <strong>Rs. ${monthlyFmtd}/month</strong>" data-si="ඉන් පසු මාසිකව: <strong>රු. ${monthlyFmtd}</strong>">ඉන් පසු මාසිකව: <strong>රු. ${monthlyFmtd}</strong></div>
        <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:10px">
          <a href="https://wa.me/94719577777?text=Hello%20Geniuzlab%2C%20I%20want%20to%20discuss%20my%20salon%20website" target="_blank" rel="noopener" class="wa-btn wa-green" style="display:inline-flex">
            <span class="si-h" data-en="💬 Ask about pricing on WhatsApp" data-si="💬 මිල ගැන අසන්න (WhatsApp)">💬 මිල ගැන අසන්න (WhatsApp)</span>
          </a>
          <a href="#accept-now" class="cta-secondary" style="display:inline-flex;padding:12px 20px">
            <span class="si-h" data-en="Accept proposal" data-si="යෝජනාව ස්ථිර කරන්න">යෝජනාව ස්ථිර කරන්න</span>
          </a>
        </div>
      </div>
    </div>
 
    <table class="invoice-table">
      <thead>
        <tr>
          <th class="si-h" data-en="Service" data-si="සේවාව">සේවාව</th>
          <th class="si-h" data-en="Details" data-si="විස්තර">විස්තර</th>
          <th class="si-h" data-en="Amount" data-si="ගාස්තුව">ගාස්තුව</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <div class="si-h" data-en="<strong>Website Design &amp; Setup</strong>" data-si="<strong>වෙබ් අඩවි සැලසුම් කිරීම සහ සැකසීම</strong>"><strong>වෙබ් අඩවි සැලසුම් කිරීම සහ සැකසීම</strong></div>
          </td>
          <td>
            <div class="si-h" data-en="Custom theme, content &amp; launch (Launch Offer)" data-si="සුවිශේෂී තේමා, සැලසුම් සහ ඇතුළත් කිරීම් (හඳුන්වාදීමේ දීමනාව)">සුවිශේෂී තේමා, සැලසුම් සහ ඇතුළත් කිරීම් (හඳුන්වාදීමේ දීමනාව)</div>
          </td>
          <td>
            <span class="si-h" data-en="<span style='text-decoration:line-through;color:var(--muted);font-size:0.85rem'>Rs. ${origPriceFmtd}</span><strong style='color:var(--green)'> Rs. ${setupFmtd}</strong>" data-si="<span style='text-decoration:line-through;color:var(--muted);font-size:0.85rem'>රු. ${origPriceFmtd}</span><strong style='color:var(--green)'> රු. ${setupFmtd}</strong>"><span style="text-decoration:line-through;color:var(--muted);font-size:0.85rem">රු. ${origPriceFmtd}</span><strong style="color:var(--green)"> රු. ${setupFmtd}</strong></span>
          </td>
        </tr>
        <tr>
          <td>
            <div class="si-h" data-en="<strong>Monthly Hosting &amp; Support</strong>" data-si="<strong>මාසික Hosting සහ තාක්ෂණික සහාය</strong>"><strong>මාසික Hosting සහ තාක්ෂණික සහාය</strong></div>
          </td>
          <td>
            <div class="si-h" data-en="Cloudflare CDN servers, SSL security &amp; support" data-si="Cloudflare CDN සේවාදායක, SSL ආරක්ෂණය සහ තාක්ෂණික සහාය">Cloudflare CDN සේවාදායක, SSL ආරක්ෂණය සහ තාක්ෂණික සහාය</div>
          </td>
          <td class="si-h" data-en="Rs. ${monthlyFmtd}/mo" data-si="රු. ${monthlyFmtd}/මසකට">රු. ${monthlyFmtd}/මසකට</td>
        </tr>
        <tr>
          <td>
            <div class="si-h" data-en="<strong>Domain Registration <span style='font-weight:400;color:var(--muted)'>(Optional)</span></strong>" data-si="<strong>ඩොමේන් නාමය ලියාපදිංචි කිරීම <span style='font-weight:400;color:var(--muted)'>(අත්‍යවශ්‍ය නොවේ)</span></strong>"><strong>ඩොමේන් නාමය ලියාපදිංචි කිරීම <span style="font-weight:400;color:var(--muted)">(අත්‍යවශ්‍ය නොවේ)</span></strong></div>
          </td>
          <td>
            <div class="si-h" data-en="e.g. ${esc(domains[0])} — 1 year registry" data-si="උදා: ${esc(domains[0])} — වසර 1ක් සඳහා ලියාපදිංචිය">උදා: ${esc(domains[0])} — වසර 1ක් සඳහා ලියාපදිංචිය</div>
          </td>
          <td class="si-h" data-en="Rs. 1,800" data-si="රු. 1,800">රු. 1,800</td>
        </tr>
        <tr>
          <td>
            <div class="si-h" data-en="<strong>Domain Configuration <span style='font-weight:400;color:var(--muted)'>(Optional)</span></strong>" data-si="<strong>ඩොමේන් සැකසුම් ගාස්තු <span style='font-weight:400;color:var(--muted)'>(අත්‍යවශ්‍ය නොවේ)</span></strong>"><strong>ඩොමේන් සැකසුම් ගාස්තු <span style="font-weight:400;color:var(--muted)">(අත්‍යවශ්‍ය නොවේ)</span></strong></div>
          </td>
          <td>
            <div class="si-h" data-en="DNS, CNAME records &amp; SSL routing" data-si="DNS, CNAME සහ SSL ආරක්ෂණ සැකසුම්">DNS, CNAME සහ SSL ආරක්ෂණ සැකසුම්</div>
          </td>
          <td class="si-h" data-en="Rs. 500" data-si="රු. 500">රු. 500</td>
        </tr>
      </tbody>
    </table>
 
    <div class="invoice-total-row">
      <div>
        <div class="invoice-total-label si-h" data-en="First-Month Total" data-si="පළමු මාසයේ මුළු ගාස්තුව">පළමු මාසයේ මුළු ගාස්තුව</div>
        <div class="si-h" style="font-size:0.78rem;color:var(--muted);margin-top:3px" data-en="Setup + 1st month + optional domain" data-si="ආරම්භක ගාස්තුව + පළමු මාසයේ ගාස්තුව + ඩොමේන් ගාස්තු">
          ආරම්භක ගාස්තුව + පළමු මාසයේ ගාස්තුව + ඩොමේන් ගාස්තු
        </div>
      </div>
      <div class="invoice-total-amount si-h" data-en="Rs. ${totalFirst}" data-si="රු. ${totalFirst}">රු. ${totalFirst}</div>
    </div>
 
    <p class="invoice-note si-h" style="line-height:1.75;color:var(--muted)" data-en="* No payment required to accept. You only pay once you're happy with the website preview. Domain is optional — if you already own one, we connect it for free." data-si="* මෙම යෝජනාව ස්ථිර කිරීමේදී (Accept) කිසිදු පූර්ව ගෙවීමක් අවශ්‍ය නොවේ. වෙබ් අඩවියේ වැඩ නිමවූ පසු ඔබ සම්පූර්ණයෙන්ම සෑහීමකට පත් වුවහොත් පමණක් ගෙවීම් කළ හැකිය. ඩොමේන් (Domain) ලබාගැනීම අනිවාර්ය නොවන අතර, ඔබට දැනටමත් ඩොමේන් එකක් තිබේ නම් එය නොමිලේ සම්බන්ධ කර දෙනු ලැබේ.">
      * මෙම යෝජනාව ස්ථිර කිරීමේදී (Accept) කිසිදු පූර්ව ගෙවීමක් අවශ්‍ය නොවේ. වෙබ් අඩවියේ වැඩ නිමවූ පසු ඔබ සම්පූර්ණයෙන්ම සෑහීමකට පත් වුවහොත් පමණක් ගෙවීම් කළ හැකිය. ඩොමේන් (Domain) ලබාගැනීම අනිවාර්ය නොවන අතර, ඔබට දැනටමත් ඩොමේන් එකක් තිබේ නම් එය නොමිලේ සම්බන්ධ කර දෙනු ලැබේ.
    </p>
 
    <!-- Payment / Bank Transfer Instructions -->
    <div style="margin-top: 24px; padding-top: 20px; border-top: 1px dashed var(--border);">
      <h3 class="si-h" style="font-size:1.1rem;font-weight:700;color:var(--text);margin-bottom:12px" data-en="Payment Details &amp; Bank Transfer" data-si="ගෙවීම් සහ බැංකු විස්තර">
        ගෙවීම් සහ බැංකු විස්තර
      </h3>
      <p class="si-h" style="font-size:0.88rem;color:var(--muted);margin-bottom:14px;line-height:1.6" data-en="Payments can be made via direct Bank Transfer. After paying, send your receipt screenshot via <a href='${esc(waReceiptLink)}' target='_blank' rel='noopener' style='color:var(--p)'>WhatsApp to Geniuzlab (+94 71 957 7777)</a> for activation." data-si="බැංකු තැන්පතු හෝ Direct Bank Transfer මඟින් ගෙවීම් කළ හැකිය. ගෙවීම් සිදුකළ පසු රිසිට්පතේ ඡායාරූපය <a href='${esc(waReceiptLink)}' target='_blank' rel='noopener' style='color:var(--p)'>Geniuzlab WhatsApp (+94 71 957 7777)</a> හරහා යොමු කරන්න.">
        බැංකු තැන්පතු හෝ Direct Bank Transfer මඟින් ගෙවීම් කළ හැකිය. ගෙවීම් සිදුකළ පසු රිසිට්පතේ ඡායාරූපය <a href="${esc(waReceiptLink)}" target="_blank" rel="noopener" style="color:var(--p)">Geniuzlab WhatsApp (+94 71 957 7777)</a> හරහා යොමු කරන්න.
      </p>
      
      <div class="si-h" style="background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:16px;font-size:0.88rem;line-height:1.7;text-align:left" data-en="Beneficiary Name: <strong style='color:var(--text)'>Geniuzlab</strong><br>Bank: <strong style='color:var(--text)'>Sampath Bank</strong><br>Account Number: <strong style='color:var(--text)'>111714004889</strong><br>Account Type: <strong style='color:var(--text)'>Business Savings Account</strong><br>Reference: <strong style='color:var(--text)'>Website Setup - ${esc(salon.business_name)}</strong>" data-si="ගිණුමේ නම: <strong style='color:var(--text)'>Geniuzlab</strong><br>බැංකුව: <strong style='color:var(--text)'>Sampath Bank</strong><br>ගිණුම් අංකය: <strong style='color:var(--text)'>111714004889</strong><br>ගිණුම් වර්ගය: <strong style='color:var(--text)'>Business Savings Account</strong><br>යොමුව: <strong style='color:var(--text)'>Website Setup - ${esc(salon.business_name)}</strong>">
        ගිණුමේ නම: <strong style="color:var(--text)">Geniuzlab</strong><br>
        බැංකුව: <strong style="color:var(--text)">Sampath Bank</strong><br>
        ගිණුම් අංකය: <strong style="color:var(--text)">111714004889</strong><br>
        ගිණුම් වර්ගය: <strong style="color:var(--text)">Business Savings Account</strong><br>
        යොමුව: <strong style="color:var(--text)">Website Setup - ${esc(salon.business_name)}</strong>
      </div>
    </div>
  </div>

  <!-- ── What's Included ── -->
  <div class="card">
    <div class="card-eyebrow" data-en="Everything Included" data-si="ඇතුළත් දෑ">ඇතුළත් දෑ</div>
    <h2 class="si-h" data-en="Everything You Get" data-si="ඔබට ලැබෙන සෑම දෙයක්ම">ඔබට ලැබෙන සෑම දෙයක්ම</h2>
    <ul class="features">
      <li class="si-h" data-en="<span class='fi'>✅</span>Mobile-first, SEO-optimised custom website" data-si="<span class='fi'>✅</span>Mobile-first, SEO-optimised custom website"><span class="fi">✅</span>Mobile-first, SEO-optimised custom website</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>WhatsApp booking button — clients book in one tap" data-si="<span class='fi'>✅</span>WhatsApp booking button — clients book in one tap"><span class="fi">✅</span>WhatsApp booking button — clients book in one tap</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>Google Maps + local SEO optimisation" data-si="<span class='fi'>✅</span>Google Maps integration + local SEO"><span class="fi">✅</span>Google Maps integration + local SEO</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>Full service menu — editable from your dashboard" data-si="<span class='fi'>✅</span>Service menu with descriptions (ඔබ ම edit කළ හැකිය)"><span class="fi">✅</span>Service menu with descriptions (ඔබ ම edit කළ හැකිය)</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>Photo gallery + before/after showcase" data-si="<span class='fi'>✅</span>Photo gallery + before/after showcase"><span class="fi">✅</span>Photo gallery + before/after showcase</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>Client testimonials section" data-si="<span class='fi'>✅</span>Client testimonials section"><span class="fi">✅</span>Client testimonials section</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>Instagram, Facebook &amp; social media links" data-si="<span class='fi'>✅</span>Instagram, Facebook, Google Maps social links"><span class="fi">✅</span>Instagram, Facebook, Google Maps social links</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>Self-serve client dashboard — update content yourself" data-si="<span class='fi'>✅</span>Self-serve client dashboard — ඔබ ම update කරන්න"><span class="fi">✅</span>Self-serve client dashboard — ඔබ ම update කරන්න</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>Custom domain setup (buy through us or use your own)" data-si="<span class='fi'>✅</span>Domain connection (ඔබ ගත යුතු හෝ දැනටමත් ඇතිද)"><span class="fi">✅</span>Domain connection (ඔබ ගත යුතු හෝ දැනටමත් ඇතිද)</li>
      <li class="si-h" data-en="<span class='fi'>✅</span>Monthly hosting, SSL security, updates + support" data-si="<span class='fi'>✅</span>Monthly hosting, security, updates + support"><span class="fi">✅</span>Monthly hosting, security, updates + support</li>
    </ul>
  </div>

  <!-- ── Domain ── -->
  <div class="card">
    <div class="card-eyebrow" data-en="Your Domain Name" data-si="ඔබේ ඩොමේන් නාමය">ඔබේ ඩොමේන් නාමය</div>
    <h2 class="si-h" data-en="Choose Your Domain Name" data-si="ඔබේ salon-ය සඳහා domain name">ඔබේ salon-ය සඳහා domain name</h2>
    <p class="si-h" data-en="A professional domain makes your business easy to find and remember. These options are available based on your salon name:" data-si="වෘත්තීය මට්ටමේ ඩොමේන් නාමයක් (උදා: ${esc(domains[0])}) ඔබේ ව්‍යාපාරයේ විශ්වාසනීයත්වය සහ පිළිගැනීම ඉහළ නංවන අතර, ගනුදෙනුකරුවන්ට වෙබ් අඩවිය පහසුවෙන් මතක තබා ගැනීමට උපකාරී වේ.">වෘත්තීය මට්ටමේ ඩොමේන් නාමයක් (උදා: ${esc(domains[0])}) ඔබේ ව්‍යාපාරයේ විශ්වාසනීයත්වය සහ පිළිගැනීම ඉහළ නංවන අතර, ගනුදෙනුකරුවන්ට වෙබ් අඩවිය පහසුවෙන් මතක තබා ගැනීමට උපකාරී වේ.</p>
    <div class="domain-chips">
      ${domains.map((d, i) => `<span class="d-chip ${i === 0 ? 'rec' : ''}">${esc(d)}${i === 0 ? ' ⭐' : ''}</span>`).join('')}
    </div>
    <div style="margin-top:18px">
      <p class="si-h" style="font-size:0.88rem;color:var(--muted);margin-bottom:8px" data-en="<strong style='color:var(--text)'>Option A:</strong> We buy and configure it for you — Rs. 2,300 total" data-si="<strong style='color:var(--text)'>ක්‍රමය A:</strong> අප හරහා ලබාගැනීම — රු. 2,300 (ඩොමේන් ලියාපදිංචිය + සැකසුම් ගාස්තු)"><strong style="color:var(--text)">ක්‍රමය A:</strong> අප හරහා ලබාගැනීම — රු. 2,300 (ඩොමේන් ලියාපදිංචිය + සැකසුම් ගාස්තු)</p>
      <p class="si-h" style="font-size:0.88rem;color:var(--muted);margin-bottom:8px" data-en="<strong style='color:var(--text)'>Option B:</strong> You own a domain — share your registrar login, we connect it free" data-si="<strong style='color:var(--text)'>ක්‍රමය B:</strong> ඔබට දැනටමත් ඩොමේන් එකක් තිබේ නම් — අප වෙත විස්තර ලබා දෙන්න, නොමිලේ සම්බන්ධ කර දෙන්නෙමු."><strong style="color:var(--text)">ක්‍රමය B:</strong> ඔබට දැනටමත් ඩොමේන් එකක් තිබේ නම් — අප වෙත විස්තර ලබා දෙන්න, නොමිලේ සම්බන්ධ කර දෙන්නෙමු.</p>
      <p class="si-h" style="font-size:0.88rem;color:var(--muted)" data-en="<strong style='color:var(--text)'>Option C:</strong> DIY setup — point your domain using these DNS records:" data-si="<strong style='color:var(--text)'>ක්‍රමය C:</strong> ඔබ විසින්ම සම්බන්ධ කරගන්නේ නම් — පහත DNS CNAME Records ඇතුළත් කරන්න:"><strong style="color:var(--text)">ක්‍රමය C:</strong> ඔබ විසින්ම සම්බන්ධ කරගන්නේ නම් — පහත DNS CNAME Records ඇතුළත් කරන්න:</p>
    </div>
    <div class="cname-box">
      <div class="cname-label">DNS Settings (CNAME Record)</div>
      Type: CNAME<br>
      Name: www&nbsp;&nbsp;(or @ for root domain)<br>
      Value: salon.geniuzlab.com<br>
      TTL: Auto / 3600
    </div>
  </div>

  <!-- ── Client Dashboard Preview ── -->
  <div class="card">
    <div class="card-eyebrow" data-en="Your Control Panel" data-si="පාලක පැනලය">පාලක පැනලය</div>
    <h2 class="si-h" data-en="Manage Your Website Yourself" data-si="ඔබ ම ඔබේ website update කරන්න">ඔබ ම ඔබේ website update කරන්න</h2>
    <p class="si-h" data-en="After accepting, you get instant access to your private dashboard. Update everything yourself — no tech skills or developer calls needed:" data-si="යෝජනාව ස්ථිර කළ වහාම ඔබේ පාලක පැනලයට පිවිසීමේ අවස්ථාව හිමි වේ. වෙනත් අයෙකුගේ සහයකින් තොරව ඔබටම පහසුවෙන් මේවා යාවත්කාලීන කළ හැකිය.">යෝජනාව ස්ථිර කළ වහාම ඔබේ පාලක පැනලයට පිවිසීමේ අවස්ථාව හිමි වේ. වෙනත් අයෙකුගේ සහයකින් තොරව ඔබටම පහසුවෙන් මේවා යාවත්කාලීන කළ හැකිය.</p>
    <div class="value-grid" style="margin-top:16px">
      <div class="value-item">
        <div class="value-icon">📝</div>
        <div class="value-desc si-h" data-en="Update business name, hours &amp; contact" data-si="සැලෝන් නම, වේලාවන් සහ දුරකථන අංක වෙනස් කිරීම">සැලෝන් නම, වේලාවන් සහ දුරකථන අංක වෙනස් කිරීම</div>
      </div>
      <div class="value-item">
        <div class="value-icon">🖼️</div>
        <div class="value-desc si-h" data-en="Upload &amp; manage your gallery photos" data-si="ඡායාරූප ඇතුළත් කිරීම සහ පාලනය කිරීම">ඡායාරූප ඇතුළත් කිරීම සහ පාලනය කිරීම</div>
      </div>
      <div class="value-item">
        <div class="value-icon">💇</div>
        <div class="value-desc si-h" data-en="Add, edit or remove services &amp; prices" data-si="සේවාවන් සහ මිල ගණන් ඇතුළත් කිරීම/ඉවත් කිරීම">සේවාවන් සහ මිල ගණන් ඇතුළත් කිරීම/ඉවත් කිරීම</div>
      </div>
      <div class="value-item">
        <div class="value-icon">📱</div>
        <div class="value-desc si-h" data-en="Update social links &amp; WhatsApp number" data-si="සමාජ මාධ්‍ය සබැඳි සහ WhatsApp අංකය යාවත්කාලීන කිරීම">සමාජ මාධ්‍ය සබැඳි සහ WhatsApp අංකය යාවත්කාලීන කිරීම</div>
      </div>
      <div class="value-item">
        <div class="value-icon">💬</div>
        <div class="value-desc si-h" data-en="Add client testimonials &amp; reviews" data-si="පාරිභෝගික අදහස් සහ ඇගයීම් ඇතුළත් කිරීම">පාරිභෝගික අදහස් සහ ඇගයීම් ඇතුළත් කිරීම</div>
      </div>
      <div class="value-item">
        <div class="value-icon">🌐</div>
        <div class="value-desc si-h" data-en="Toggle your site live when ready" data-si="වෙබ් අඩවිය අන්තර්ජාලයට එක් කිරීම (Live Toggle)">වෙබ් අඩවිය අන්තර්ජාලයට එක් කිරීම (Live Toggle)</div>
      </div>
    </div>
  </div>

  <!-- ── Onboarding CTA ── -->
  <div class="card" id="accept-now" style="border-color:var(--p-border)">
    <div class="card-eyebrow" data-en="Accept Your Proposal" data-si="යෝජනාව ස්ථිර කිරීම">යෝජනාව ස්ථිර කිරීම</div>
    <h2 class="si-h" style="font-size:1.6rem" data-en="🚀 Accept &amp; Go Online Today" data-si="🚀 ගිවිසුම Accept කර Online වන්න">🚀 ගිවිසුම Accept කර Online වන්න</h2>
    <p class="si-h" style="margin-bottom:20px" data-en="Click accept and your onboarding dashboard opens instantly. No payment required upfront — we discuss payment once you're happy with the preview." data-si="යෝජනාව ස්ථිර කළ වහාම ඔබේ පාලක පැනලය විවෘත වේ. මේ සඳහා කිසිදු පූර්ව ගෙවීමක් අවශ්‍ය නොවේ.">යෝජනාව ස්ථිර කළ වහාම ඔබේ පාලක පැනලය විවෘත වේ. මේ සඳහා කිසිදු පූර්ව ගෙවීමක් අවශ්‍ය නොවේ.</p>

    <div class="steps">
      <div class="step">
        <div class="step-num">1</div>
        <div class="step-label si-h" data-en="Accept this proposal" data-si="යෝජනාව ස්ථිර කිරීම">යෝජනාව ස්ථිර කිරීම</div>
      </div>
      <div class="step">
        <div class="step-num">2</div>
        <div class="step-label si-h" data-en="Access your dashboard" data-si="පාලක පැනලයට පිවිසීම">පාලක පැනලයට පිවිසීම</div>
      </div>
      <div class="step">
        <div class="step-num">3</div>
        <div class="step-label si-h" data-en="Customise your site" data-si="වෙබ් අඩවිය සකසා ගැනීම">වෙබ් අඩවිය සකසා ගැනීම</div>
      </div>
      <div class="step">
        <div class="step-num">4</div>
        <div class="step-label si-h" data-en="Go live &amp; get clients!" data-si="Live කර ව්‍යාපාරය දියුණු කරගන්න!">Live කර ව්‍යාපාරය දියුණු කරගන්න!</div>
      </div>
    </div>

    <div class="accept-form">
      <form method="POST" action="/proposal/${esc(salon.slug)}" style="display:inline">
        <button type="submit" class="accept-btn si-h" data-en="🎉 Accept Proposal &amp; Start" data-si="🎉 යෝජනාව ස්ථිර කරන්න">
          🎉 යෝජනාව ස්ථිර කරන්න
        </button>
      </form>
      <p class="accept-note si-h" style="line-height:1.75;color:var(--muted)" data-en="No upfront payment. We'll contact you to finalise domain after you accept." data-si="පූර්ව ගෙවීම් අවශ්‍ය නොවේ. ඔබ ස්ථිර කළ පසු වැඩිදුර තොරතුරු සඳහා අප ඔබව සම්බන්ධ කරගන්නෙමු.">
        පූර්ව ගෙවීම් අවශ්‍ය නොවේ. ඔබ ස්ථිර කළ පසු වැඩිදුර තොරතුරු සඳහා අප ඔබව සම්බන්ධ කරගන්නෙමු.
      </p>
    </div>

    <div style="text-align:center;margin-top:28px">
      <div style="font-size:0.82rem;color:var(--muted);margin-bottom:14px" class="si-h" data-en="Or talk to us directly on WhatsApp" data-si="නැතහොත් අප සමඟ WhatsApp හරහා සම්බන්ධ වන්න">
        නැතහොත් අප සමඟ WhatsApp හරහා සම්බන්ධ වන්න
      </div>
      <div class="wa-row" style="justify-content:center">
        <a href="${esc(waContactLink)}" target="_blank" class="wa-btn wa-green" rel="noopener">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          <span class="si-h" data-en="WhatsApp (Sinhala)" data-si="සිංහලෙන් සම්බන්ධ වන්න (WhatsApp)">සිංහලෙන් සම්බන්ධ වන්න (WhatsApp)</span>
        </a>
        <a href="${esc(waEnContactLink)}" target="_blank" class="wa-btn wa-ghost" rel="noopener">
          <span class="si-h" data-en="WhatsApp in English" data-si="ඉංග්‍රීසියෙන් සම්බන්ධ වන්න (WhatsApp)">ඉංග්‍රීසියෙන් සම්බන්ධ වන්න (WhatsApp)</span>
        </a>
        ${telLink ? `<a href="${esc(telLink)}" class="wa-btn wa-ghost">📞 <span class="si-h" data-en="Call" data-si="අමතන්න">අමතන්න</span></a>` : ''}
      </div>
    </div>
  </div>

</div><!-- /container -->

<!-- ── Footer ── -->
<footer class="prop-footer">
  <div class="powered-by">
    <div class="brand-mark" style="width:22px;height:22px;font-size:0.75rem">G</div>
    <span>
      <span class="si-h" data-en="Powered by <a href='https://www.geniuzlab.com' target='_blank'>Geniuzlab</a> — Sri Lanka's Premier Salon Digital Platform" data-si="Powered by <a href='https://www.geniuzlab.com' target='_blank'>Geniuzlab</a> — ශ්‍රී ලංකාවේ ප්‍රමුඛතම සැලෝන් ඩිජිටල් සේවා පියස">Powered by <a href="https://www.geniuzlab.com" target="_blank">Geniuzlab</a> — ශ්‍රී ලංකාවේ ප්‍රමුඛතම සැලෝන් ඩිජිටල් සේවා පියස</span>
    </span>
  </div>
  <div>
    <span class="si-h" data-en="This proposal was prepared exclusively for <strong style='color:var(--text)'>${siName}</strong>, ${siCity}." data-si="මෙම යෝජනාව විශේෂයෙන්ම <strong style='color:var(--text)'>${siName}</strong> (${siCity}) ආයතනය වෙනුවෙන් සකස් කරන ලද්දකි.">මෙම යෝජනාව විශේෂයෙන්ම <strong style="color:var(--text)">${siName}</strong> (${siCity}) ආයතනය වෙනුවෙන් සකස් කරන ලද්දකි.</span>
  </div>
  <div style="margin-top:6px">© ${year} Geniuzlab · <a href="https://salon.geniuzlab.com" target="_blank">salon.geniuzlab.com</a></div>
</footer>

<!-- ── AI Chat Widget ── -->
<div class="chat-widget" id="chatWidget">
  <button class="chat-btn" id="chatToggle" aria-label="Open AI assistant" title="Ask us anything">
    💬
  </button>
  <div class="chat-panel ${autoOpenChat ? 'open' : ''}" id="chatPanel">
    <div class="chat-header">
      <div class="chat-avatar">🤖</div>
      <div class="chat-header-info">
        <h4>
          <span class="si-h" data-en="Geniuzlab AI Assistant" data-si="Geniuzlab AI සහායකයා">Geniuzlab AI සහායකයා</span>
        </h4>
        <p>
          <span class="si-h" data-en="Ask me anything about this proposal" data-si="ඕනෑම ප්‍රශ්නයක් අසන්න">ඕනෑම ප්‍රශ්නයක් අසන්න</span>
        </p>
      </div>
      <button class="chat-close" id="chatClose" aria-label="Close chat">✕</button>
    </div>
    <div class="chat-messages" id="chatMessages">
      <div class="msg bot" id="welcomeMsg">
        <div class="msg-avatar">🤖</div>
        <div class="msg-bubble si-h" data-en="Hi! 👋 Ask me anything about this proposal for ${siName} — pricing, domains, features, timeline, or anything else!" data-si="ආයුබෝවන්! 🙏 ${siName} වෙබ් අඩවි යෝජනාව පිළිබඳව ඕනෑම ප්‍රශ්නයක් මෙහිදී අසන්න. ගාස්තු, ඩොමේන්, වෙබ් අඩවියේ අංගයන් සහ සක්‍රීය කරන කාලය පිළිබඳව විමසිය හැකිය.">ආයුබෝවන්! 🙏 ${siName} වෙබ් අඩවි යෝජනාව පිළිබඳව ඕනෑම ප්‍රශ්නයක් මෙහිදී අසන්න. ගාස්තු, ඩොමේන්, වෙබ් අඩවියේ අංගයන් සහ සක්‍රීය කරන කාලය පිළිබඳව විමසිය හැකිය.</div>
      </div>
    </div>
    <div class="chat-quick" id="quickBtns">
      <button class="quick-btn si-h" onclick="sendQuick(this)" data-en="What's the price?" data-si="ගාස්තු කොපමණද?">ගාස්තු කොපමණද?</button>
      <button class="quick-btn si-h" onclick="sendQuick(this)" data-en="How long to launch?" data-si="වෙබ් අඩවිය සූදානම් වීමට කොපමණ කාලයක් යයිද?">වෙබ් අඩවිය සූදානම් වීමට කොපමණ කාලයක් යයිද?</button>
      <button class="quick-btn si-h" onclick="sendQuick(this)" data-en="How does domain work?" data-si="ඩොමේන් නාමයක් ලබා ගන්නේ කෙසේද?">ඩොමේන් නාමයක් ලබා ගන්නේ කෙසේද?</button>
      <button class="quick-btn si-h" onclick="sendQuick(this)" data-en="Is there a contract?" data-si="ඕනෑම වේලාවක නතර කළ හැකිද?">ඕනෑම වේලාවක නතර කළ හැකිද?</button>
    </div>
    <div class="chat-input-row">
      <input type="text" class="chat-input" id="chatInput" placeholder="Type your question..." autocomplete="off">
      <button class="chat-send" id="chatSend" aria-label="Send">➤</button>
    </div>
  </div>
</div>

<script>
// ── Language Toggle ──────────────────────────────────────────────────────────
let currentLang = 'si';

function toggleLangClick() {
  currentLang = currentLang === 'en' ? 'si' : 'en';
  document.documentElement.setAttribute('data-lang', currentLang);
  document.body.setAttribute('data-lang', currentLang);
  try { localStorage.setItem('geniuzlab_lang', currentLang); } catch(e) {}

  // Update all [data-en][data-si] elements
  document.querySelectorAll('[data-en][data-si]').forEach(el => {
    el.innerHTML = el.getAttribute('data-' + currentLang);
  });

  // Update chat input placeholder
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.placeholder = currentLang === 'si' ? 'ප්‍රශ්නයක් ලියන්න...' : 'Type your question...';
  }

  // Update the button text
  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.textContent = currentLang === 'en' ? 'සිංහල' : 'English';
  }
}

// Restore saved language (query param first, then localStorage, fallback to SSR default)
try {
  const urlParams = new URLSearchParams(window.location.search);
  const ssrDefault = document.documentElement.getAttribute('data-lang') || 'si';
  let saved = urlParams.get('lang') || localStorage.getItem('geniuzlab_lang') || ssrDefault;
  if (saved !== 'en' && saved !== 'si') saved = ssrDefault;
  currentLang = saved;
  document.documentElement.setAttribute('data-lang', currentLang);
  document.body.setAttribute('data-lang', currentLang);

  // Sync all translation tags to match the resolved language
  document.querySelectorAll('[data-en][data-si]').forEach(el => {
    el.innerHTML = el.getAttribute('data-' + currentLang);
  });

  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.textContent = currentLang === 'en' ? 'සිංහල' : 'English';
  }
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.placeholder = currentLang === 'si' ? 'ප්‍රශ්නයක් ලියන්න...' : 'Type your question...';
  }
} catch(e) {}

// ── Chat Widget ──────────────────────────────────────────────────────────────
const CHAT_ENDPOINT = ${JSON.stringify(chatEndpoint)};
let chatOpen = ${autoOpenChat ? 'true' : 'false'};
if (chatOpen) {
  const toggle = document.getElementById('chatToggle');
  if (toggle) toggle.textContent = '✕';
  const input = document.getElementById('chatInput');
  if (input) input.focus();
}

document.getElementById('chatToggle').addEventListener('click', function() {
  chatOpen = !chatOpen;
  const panel = document.getElementById('chatPanel');
  panel.classList.toggle('open', chatOpen);
  this.textContent = chatOpen ? '✕' : '💬';
  if (chatOpen) document.getElementById('chatInput').focus();
});

document.getElementById('chatClose').addEventListener('click', function() {
  chatOpen = false;
  document.getElementById('chatPanel').classList.remove('open');
  document.getElementById('chatToggle').textContent = '💬';
});

document.getElementById('chatSend').addEventListener('click', sendMessage);
document.getElementById('chatInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
});

function sendQuick(btn) {
  const q = btn.textContent.trim();
  document.getElementById('chatInput').value = q;
  sendMessage();
  // Hide quick buttons after first use
  const qb = document.getElementById('quickBtns');
  if (qb) { qb.style.display = 'none'; }
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const q = input.value.trim();
  if (!q) return;

  input.value = '';
  appendMessage(q, 'user');

  // Show typing indicator
  const typingId = 'typing_' + Date.now();
  appendTyping(typingId);

  try {
    const res = await fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: q, lang: currentLang }),
    });
    if (!res.ok) throw new Error('Chat HTTP ' + res.status);
    const data = await res.json();
    removeTyping(typingId);
    appendMessage(data.answer || 'Sorry, I could not get an answer right now.', 'bot');
  } catch(e) {
    removeTyping(typingId);
    const fallback = currentLang === 'si'
      ? 'කනගාටුයි, දැනට AI answer ලබා ගැනීමට නොහැකිය. WhatsApp හරහා අසන්න!'
      : 'Sorry, could not reach the AI right now. Please ask via WhatsApp!';
    appendMessage(fallback, 'bot');
  }
}

function appendMessage(text, role) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg ' + role;
  div.innerHTML = role === 'bot'
    ? '<div class="msg-avatar">🤖</div><div class="msg-bubble">' + escHtml(text) + '</div>'
    : '<div class="msg-bubble">' + escHtml(text) + '</div>';
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function appendTyping(id) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg bot';
  div.id = id;
  div.innerHTML = '<div class="msg-avatar">🤖</div><div class="chat-typing"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/\n/g, '<br>');
}

// ── Scroll reveal for topbar CTA ────────────────────────────────────────────
window.addEventListener('scroll', function() {
  const cta = document.querySelector('.topbar-cta');
  if (cta) {
    cta.style.display = window.scrollY > 300 ? 'inline-flex' : '';
  }
}, { passive: true });
</script>

</body>
</html>`;
}

// ── 404 HTML ─────────────────────────────────────────────────────────────────

function notFoundHtml(slug: string): string {
  function e(s: string) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Proposal Not Found</title>
<style>body{font-family:system-ui,sans-serif;background:#060A14;color:#7B8DB0;display:flex;align-items:center;justify-content:center;min-height:100vh}
.c{background:#111827;border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:48px;text-align:center;max-width:420px}
h1{color:#EF4444;margin-bottom:12px;font-size:1.4rem}code{background:#060A14;padding:2px 8px;border-radius:4px;color:#7DD3FC}
a{color:#7C3AED;text-decoration:none}</style></head>
<body><div class="c"><h1>Proposal Not Found</h1>
<p>No proposal exists for <code>${e(slug)}</code>.</p>
<p style="margin-top:16px"><a href="https://www.geniuzlab.com">Visit Geniuzlab →</a></p></div></body></html>`;
}
