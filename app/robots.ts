import { MetadataRoute } from 'next';

const BASE_URL = 'https://www.thelighthousee.com';
const PROTECTED_PATHS = ['/api/', '/studio/', '/*/payment', '/*/checkout', '/*/search'];

const AI_AND_SEARCH_BOTS = [
  // Google & Gemini AI
  'Googlebot',
  'Googlebot-Image',
  'Googlebot-Video',
  'Google-Extended',
  'Gemini-Deep-Research',
  'Google-CloudVertexBot',
  'GoogleOther',
  // OpenAI / ChatGPT
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  // Anthropic / Claude
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  // Perplexity, Microsoft, Apple & AI Search Engines
  'PerplexityBot',
  'Perplexity-User',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'DuckAssistBot',
  'YouBot',
  'cohere-ai',
  'Meta-ExternalAgent',
  'CCBot',
];

// Target short terms: the lighthouse, the light house, lighthouse,
// lighthouse Hurghada, Hurghada lighthouse, diving lighthouse,
// lighthouse diving, light Hurghada, diving in Hurghada, diving Hurghada, diving center

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: PROTECTED_PATHS,
      },
      {
        userAgent: AI_AND_SEARCH_BOTS,
        allow: '/',
        disallow: PROTECTED_PATHS,
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
