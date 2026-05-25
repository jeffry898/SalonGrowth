/**
 * SalonGrowth D1 Worker — Workers AI Copywriting Enrichment
 *
 * This module leverages Cloudflare Workers AI with llama-3.1-8b-instruct
 * to enhance headlines, CTAs, FAQs, and SEO metadata.
 *
 * IMPORTANT NOTE:
 * These functions are resource-intensive and should be executed asynchronously
 * or via administrative pipeline commands, NEVER on a live public request path.
 */

interface AiBinding {
  run(model: string, input: any): Promise<any>;
}

/**
 * Uses Workers AI to generate an attention-grabbing hero headline.
 *
 * @param ai The Cloudflare Workers AI binding instance.
 * @param businessName The name of the salon.
 * @param city The city where the salon is located.
 * @param niche The salon niche category (e.g., Bridal, Spa).
 * @param currentHeadline The fallback current headline.
 * @returns An improved hero copy string.
 */
export async function improveHeroCopy(
  ai: AiBinding,
  businessName: string,
  city: string,
  niche: string,
  currentHeadline: string
): Promise<string> {
  try {
    const prompt = `You are a premium copywriter. Suggest a high-converting, premium hero headline (under 8 words) for a salon named "${businessName}" in "${city}" specializing in "${niche}". Focus on confidence, beauty, and style. Return ONLY the headline text, no quotes, no extra conversational text.`;
    
    const response = await ai.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 100,
    });

    if (response && response.response) {
      return response.response.trim().replace(/^"|"$/g, '');
    }
    return currentHeadline;
  } catch (err) {
    console.error('[improveHeroCopy] Workers AI error, falling back:', err);
    return currentHeadline;
  }
}

/**
 * Suggests an action-oriented primary CTA based on salon branding.
 *
 * @param ai The Cloudflare Workers AI binding instance.
 * @param businessName The name of the salon.
 * @param themeId The theme identifier.
 * @returns An improved CTA string.
 */
export async function improveCTA(
  ai: AiBinding,
  businessName: string,
  themeId: string
): Promise<string> {
  const fallback = 'WhatsApp Us';
  try {
    const prompt = `Suggest a short, 2-3 word high-converting Call-to-Action (CTA) text for a salon named "${businessName}" using a "${themeId}" style (e.g., 'Book Consultation', 'Secure My Spot', 'Relax Now'). Return ONLY the CTA text without quotes.`;

    const response = await ai.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 30,
    });

    if (response && response.response) {
      return response.response.trim().replace(/^"|"$/g, '');
    }
    return fallback;
  } catch (err) {
    console.error('[improveCTA] Workers AI error, falling back:', err);
    return fallback;
  }
}

/**
 * Generates three frequently asked questions customized to the salon services.
 *
 * @param ai The Cloudflare Workers AI binding instance.
 * @param businessName The name of the salon.
 * @param services A comma-separated list of services.
 * @param city The location of the salon.
 * @returns An array of 3 FAQ objects.
 */
export async function generateFAQs(
  ai: AiBinding,
  businessName: string,
  services: string,
  city: string
): Promise<Array<{ q: string; a: string }>> {
  const fallback = [
    { q: 'Do I need to book in advance?', a: 'Yes, we highly recommend booking via WhatsApp ahead of time to secure your preferred slot.' },
    { q: 'Where are you located?', a: `We are conveniently located in ${city}. Get directions on our contact map.` },
    { q: 'What services do you offer?', a: `We specialize in ${services.split(',').slice(0,3).join(', ')}, and more.` }
  ];

  try {
    const prompt = `Generate 3 customized FAQs (Questions and Answers) for "${businessName}" in "${city}" offering services: "${services}". Return JSON format only: [{"q": "...", "a": "..."}, {"q": "...", "a": "..."}, {"q": "...", "a": "..."}]`;

    const response = await ai.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 400,
    });

    if (response && response.response) {
      const match = response.response.match(/\[\s*\{.*\}\s*\]/s);
      if (match) {
        return JSON.parse(match[0]);
      }
    }
    return fallback;
  } catch (err) {
    console.error('[generateFAQs] Workers AI error, falling back:', err);
    return fallback;
  }
}

/**
 * Creates optimal SEO metadata: title, description, and keywords.
 *
 * @param ai The Cloudflare Workers AI binding instance.
 * @param businessName The name of the salon.
 * @param city The city where the salon resides.
 * @param services A comma-separated list of services.
 * @returns SEO metadata object.
 */
export async function generateSEOMeta(
  ai: AiBinding,
  businessName: string,
  city: string,
  services: string
): Promise<{ title: string; description: string; keywords: string }> {
  const fallback = {
    title: `${businessName} | Best Beauty Salon in ${city}`,
    description: `Premium salon services including ${services.split(',').slice(0, 3).join(', ')} in ${city}. Book your beauty appointment today.`,
    keywords: `salon ${city}, beauty salon ${city}, hair styling ${city}`,
  };

  try {
    const prompt = `Provide SEO metadata for a salon website named "${businessName}" in "${city}" providing: "${services}". Output format must be JSON only: {"title": "...", "description": "...", "keywords": "..."}`;

    const response = await ai.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 300,
    });

    if (response && response.response) {
      const match = response.response.match(/\{\s*".*"\s*\}/s);
      if (match) {
        return JSON.parse(match[0]);
      }
    }
    return fallback;
  } catch (err) {
    console.error('[generateSEOMeta] Workers AI error, falling back:', err);
    return fallback;
  }
}
