import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.glovantaexim.com';
  const currentDate = new Date().toISOString();

  // Core pages with high priority
  const routes = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
  ];

  // Product category pages
  const categories = [
    {
      url: `${baseUrl}/products/spices`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products/dehydrated`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products/textile`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
  ];

  // Individual product pages - Spices
  const spiceProducts = [
    'turmeric-powder',
    'cumin-seeds',
    'coriander-seeds',
    'red-chilli-powder',
    'black-pepper',
    'green-cardamom',
    'cloves',
    'cinnamon',
    'mustard-seeds',
    'fennel-seeds',
    'fenugreek-seeds',
    'ajwain',
  ].map(slug => ({
    url: `${baseUrl}/products/spices/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Individual product pages - Dehydrated
  const dehydratedProducts = [
    'dehydrated-white-onion-flakes',
    'dehydrated-white-onion-powder',
    'dehydrated-red-onion-flakes',
    'dehydrated-garlic-flakes',
    'dehydrated-garlic-powder',
    'dehydrated-ginger-powder',
    'dehydrated-tomato-powder',
    'dehydrated-beetroot-powder',
    'moringa-powder',
  ].map(slug => ({
    url: `${baseUrl}/products/dehydrated/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Individual product pages - Textile
  const textileProducts = [
    'hotel-bed-sheets',
    'hotel-pillowcases',
    'bath-towels',
    'hand-towels',
    'table-linens',
    'duvet-covers',
  ].map(slug => ({
    url: `${baseUrl}/products/textile/${slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    ...routes,
    ...categories,
    ...spiceProducts,
    ...dehydratedProducts,
    ...textileProducts,
  ];
}
