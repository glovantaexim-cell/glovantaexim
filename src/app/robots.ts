import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.glovantaexim.com';
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/adm1715', '/api', '/*.htm'], // Block old .htm pages and admin
      },
      {
        // Allow AI crawlers for AEO/GEO optimization
        userAgent: ['GPTBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-Web', 'PerplexityBot', 'Google-Extended', 'anthropic-ai', 'Amazonbot'],
        allow: '/',
        disallow: ['/adm1715', '/api'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
