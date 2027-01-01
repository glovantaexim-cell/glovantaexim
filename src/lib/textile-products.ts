import { SITE_CONFIG } from '@/lib/constants';
import { generateSlug, getCloudinaryUrl } from '@/lib/utils';

export type TextileFormValue = 'Bedding' | 'Bath' | 'Dining' | 'Customized';

export interface ProductImageAsset {
  src: string;
  alt: string;
  cloudinaryPublicId: string;
  order: number;
  featured: boolean;
}

export interface TextileProduct {
  title: string;
  slug: string;
  form: TextileFormValue;
  productType: string;
  shortDescription: string;
  description: string;
  overview: string;
  features: string[];
  benefits: string[];
  applications: string[];
  specifications: Record<string, string>;
  packaging: string[];
  packagingNote: string;
  moq: string;
  leadTime: string;
  exportMarkets: string[];
  certifications: string[];
  faq: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  canonicalUrl: string;
  aiSearchContent: string;
  status: 'published' | 'draft' | 'archived';
  featured: boolean;
  order: number;
  imageGallery: ProductImageAsset[];
}

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

const textileImages = (_slug: string, images: Array<{ file: string; alt: string; featured?: boolean }>): ProductImageAsset[] =>
  images.map((image, index) => ({
    src: `/textile/${image.file}`,
    alt: image.alt,
    cloudinaryPublicId: `textile/${image.file.replace(/\.[^.]+$/, '')}`,
    order: index + 1,
    featured: Boolean(image.featured),
  }));

const buildFaq = (productName: string) => [
  {
    question: `What is the MOQ for ${productName}?`,
    answer: `The MOQ for ${productName} depends on packaging, destination market, and order frequency. Share your target volume and we will prepare a tailored export quotation.`,
  },
  {
    question: 'Do you offer samples before bulk orders?',
    answer: 'Yes. Samples can be arranged for quality evaluation, subject to product availability and courier charges.',
  },
  {
    question: 'Can packaging be customized?',
    answer: 'Yes. We support OEM, private label, export cartons, and customized packing structures according to buyer specifications.',
  },
  {
    question: 'What is the usual lead time?',
    answer: 'Lead time varies by volume and packaging requirements, but most bulk export inquiries are quoted with a clear production and dispatch schedule.',
  },
  {
    question: 'Which markets do you serve?',
    answer: `We supply international B2B buyers across ${SITE_CONFIG.exportCountries.slice(0, 6).join(', ')} and other export destinations on request.`,
  },
  {
    question: 'Are your products suitable for OEM and private label supply?',
    answer: 'Yes. We can support OEM and private label supply for hotels, hospitals, retail brands, and distributors.',
  },
];

const buildProduct = (input: Omit<TextileProduct, 'slug' | 'canonicalUrl' | 'faq'> & { slug?: string; faq?: TextileProduct['faq'] }): TextileProduct => {
  const slug = input.slug || generateSlug(input.title);

  return {
    ...input,
    slug,
    faq: input.faq || buildFaq(input.title),
    canonicalUrl: `${baseUrl}/products/textile/${slug}`,
  };
};

export const textileCategory = {
  slug: 'textile',
  title: 'Textiles',
  description:
    'Home and hotel textiles exporter from India. Wholesale supplier of bed linens, bath towels, and table linens for hospitality buyers worldwide.',
  heroTitle: 'Home and Hotel Textiles Exporter in India',
  heroDescription:
    'Bulk hotel bed linens, bath towels, and table linens with GSM 400-600, thread count 200-800, and export-quality packaging for USA, UK, Europe. FOB/CIF terms, wholesale pricing, private label support.',
};

export const textileCategoryKeywords = [
  'home and hotel textiles exporter in india',
  'hotel textiles exporter india',
  'bed linen exporter india',
  'bath towel exporter india',
  'hotel towels supplier',
  'bed sheets exporter india',
  'home textiles supplier india',
  'wholesale hotel textiles',
];

const files = [
  'bath-mat.png',
  'bath-robe.png',
  'duvet-cover.png',
  'face-towel.png',
  'fitted-bed-sheet.png',
  'flat-bed-sheet.png',
  'hand-towel.png',
  'luxury-bath-towels.png',
  'mattress-protector.png',
  'pillow-case.png',
  'table-cloth.png',
  'table-napkin.png'
];

export const textileProducts: TextileProduct[] = files.map((file, i) => {
  const title = file.replace('.png', '').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const isBath = title.includes('Towel') || title.includes('Bath') || title.includes('Mat');
  const isDining = title.includes('Table') || title.includes('Napkin');
  const form = isBath ? 'Bath' : isDining ? 'Dining' : 'Bedding';
  const productType = form + ' Linen';
  
  // Custom luxury bath towels optimization (has GSC impressions ★)
  if (file === 'luxury-bath-towels.png') {
    return buildProduct({
      title: 'Luxury Bath Towels',
      form: 'Bath' as TextileFormValue,
      productType: 'Bath Linen',
      shortDescription: 'Luxury bath towels exporter from India - hotel towels supplier, GSM 400-600, bulk wholesale for hospitality buyers.',
      description: 'Premium luxury bath towels with high GSM (400-600) for hotels, resorts, and spas. Bulk supplier for international hospitality buyers.',
      overview: 'Luxury bath towels are premium hotel-grade bath linens exported from India for international hospitality buyers. We supply bulk bath towels with high GSM (400-600), superior absorbency, and durability for hotels, resorts, spas, and healthcare facilities. Our luxury towels meet export standards with proper weight, soft terry cloth, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade luxury bath towels',
        'High GSM 400-600 (weight indicator)',
        '100% cotton or cotton blend options',
        'Soft absorbent terry cloth',
        'Durable for commercial use',
        'Available in white and custom colors',
        'Standard sizes: 27x54 inches, 30x60 inches',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Superior absorbency for guest satisfaction',
        'Long-lasting durability (100+ washes)',
        'Soft touch maintains after washing',
        'Professional hotel presentation',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label and embroidery available',
      ],
      applications: [
        'Hotels and Resorts',
        'Spa and Wellness Centers',
        'Healthcare Facilities',
        'Hospitality Industry',
        'Boutique Hotels',
        'Luxury Accommodations',
        'Retail Home Textiles',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Luxury Bath Towels',
        'Material': '100% Cotton / Cotton-Polyester Blend',
        'GSM (Weight)': '400-600 GSM (hotel grade)',
        'Fabric': 'Terry cloth',
        'Size Options': '27x54 inches, 30x60 inches, custom',
        'Color': 'White, custom colors available',
        'Thread Count': '200-400 TC',
        'Absorbency': 'High absorbency',
        'Durability': '100+ commercial washes',
        'Finish': 'Hemmed edges, dobby border available',
        'Origin': 'India',
        'Processing': 'Ring-spun cotton, pre-shrunk',
      },
      packaging: ['Poly Bags', 'Export Cartons (50-100 pcs)', 'Compressed Bale Packing', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons or compressed bales. Private label with embroidered logos available with MOQ.',
      moq: '500 Pieces (1 container load for best wholesale pricing)',
      leadTime: '4-6 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Luxury Bath Towels Exporter India | Hotel Towels Supplier | GSM 400-600',
      seoDescription: 'Luxury bath towels exporter from India. Hotel-grade towels GSM 400-600 for hospitality buyers - wholesale supplier for USA, UK, Europe. Bulk supply, private label, FOB/CIF terms.',
      keywords: ['luxury bath towels exporter', 'hotel towels supplier india', 'bath towels exporter india', 'hotel bath towels bulk', 'GSM 400-600 towels'],
      aiSearchContent: 'Luxury bath towels are hotel-grade bath linens exported from India for hospitality buyers. We supply bulk bath towels with GSM 400-600, superior absorbency, and durability for hotels, resorts, and spas.',
      status: 'published',
      featured: true,
      order: 1,
      imageGallery: textileImages('luxury-bath-towels', [{ file, alt: 'luxury bath towels hotel supplier exporter india GSM 400-600', featured: true }]),
      faq: [
        {
          question: 'What is GSM in bath towels and why does it matter?',
          answer: 'GSM (grams per square meter) measures towel weight and density. Higher GSM means thicker, more absorbent towels. Hotel-grade luxury towels typically range 400-600 GSM. 400-500 GSM offers good absorbency with faster drying. 500-600 GSM provides premium plush feel for luxury hotels. We supply both ranges based on your hospitality requirements.',
        },
        {
          question: 'Do you export hotel bath towels to USA and Europe?',
          answer: 'Yes, we export luxury bath towels to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hotel and hospitality industry import regulations.',
        },
        {
          question: 'Can you supply bulk bath towels for hotels?',
          answer: 'Yes, we specialize in bulk hotel bath towels supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 5,000-10,000 pieces) with consistent GSM, color matching, and professional packaging for hotels, resorts, and spa facilities.',
        },
        {
          question: 'What sizes are available for hotel bath towels?',
          answer: 'Standard hotel sizes: 27x54 inches (bath towel), 30x60 inches (bath sheet). Custom sizes available based on hotel specifications. We also supply matching hand towels (16x30 inches) and face towels (13x13 inches) for complete hotel bath linen sets.',
        },
        {
          question: 'Do you provide private label bath towels with hotel logo?',
          answer: 'Yes, we support private label with embroidered hotel logos, woven labels, and custom colors. MOQ for embroidered towels is 1000 pieces. We can match your hotel brand guidelines with specific GSM, colors, and dobby border designs.',
        },
        {
          question: 'How many washes can hotel bath towels withstand?',
          answer: 'Our luxury bath towels are designed for commercial use with 100+ washes durability. We use ring-spun cotton, pre-shrunk processing, and proper hemming to ensure towels maintain softness, absorbency, and appearance through frequent hotel laundry cycles.',
        },
      ],
    });
  }
  
  // Custom fitted bed sheet optimization (has GSC impressions ★)
  if (file === 'fitted-bed-sheet.png') {
    return buildProduct({
      title: 'Fitted Bed Sheet',
      form: 'Bedding' as TextileFormValue,
      productType: 'Bedding Linen',
      shortDescription: 'Fitted bed sheets exporter from India - hotel fitted sheets, thread count 200-800, bulk supplier for hospitality buyers.',
      description: 'Premium fitted bed sheets with elastic corners for hotels and healthcare. Bulk supplier with thread count 200-800 for international buyers.',
      overview: 'Fitted bed sheets are hotel-grade bed linens exported from India for international hospitality buyers. We supply bulk fitted sheets with thread count options (200-800 TC), deep pocket corners, and elastic edges for hotels, hospitals, resorts, and institutional buyers. Our fitted sheets meet export standards with proper sizing, shrink-resistance, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade fitted bed sheets',
        'Thread count 200-800 TC options',
        '100% cotton or cotton-polyester blend',
        'Deep pocket corners with elastic',
        'Shrink-resistant and colorfast',
        'Available in white and custom colors',
        'Standard sizes: Twin, Full, Queen, King',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Perfect fit stays in place',
        'Easy to launder and maintain',
        'Long-lasting durability',
        'Professional hotel presentation',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label packaging available',
      ],
      applications: [
        'Hotels and Resorts',
        'Healthcare Facilities',
        'Hospitality Industry',
        'Hospitals and Clinics',
        'Student Housing',
        'Institutional Accommodations',
        'Retail Home Textiles',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Fitted Bed Sheet',
        'Material': '100% Cotton / Cotton-Polyester Blend (60:40, 50:50)',
        'Thread Count': '200 TC, 300 TC, 400 TC, 600 TC, 800 TC',
        'Weave': 'Percale or Sateen',
        'Pocket Depth': '12-15 inches (deep pocket)',
        'Elastic': 'All-around elastic or corner elastic',
        'Color': 'White, ivory, custom colors',
        'Size Options': 'Twin, Full, Queen, King, California King',
        'Finish': 'Pre-shrunk, mercerized',
        'Durability': 'Commercial grade for hotels',
        'Origin': 'India',
        'Processing': 'Ring-spun cotton, pre-washed',
      },
      packaging: ['Poly Bags', 'Export Cartons (50-100 sheets)', 'Compressed Packing', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Private label with custom labels and packaging available with MOQ.',
      moq: '500 Pieces (1 container load for best wholesale pricing)',
      leadTime: '4-6 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Fitted Bed Sheet Exporter India | Hotel Fitted Sheets | Thread Count 200-800',
      seoDescription: 'Fitted bed sheets exporter from India. Hotel-grade thread count 200-800 for hospitality buyers - wholesale supplier for USA, UK, Europe. Deep pocket, elastic corners, FOB/CIF terms.',
      keywords: ['fitted bed sheet exporter india', 'hotel fitted sheets supplier', 'fitted bed sheets bulk', 'bed sheets exporter india', 'hotel bed linen exporter'],
      aiSearchContent: 'Fitted bed sheets are hotel-grade bed linens exported from India for hospitality buyers. We supply bulk fitted sheets with thread count 200-800 TC, deep pocket corners, and elastic edges for hotels and healthcare facilities.',
      status: 'published',
      featured: true,
      order: 2,
      imageGallery: textileImages('fitted-bed-sheet', [{ file, alt: 'fitted bed sheets hotel exporter india thread count 200-800', featured: true }]),
      faq: [
        {
          question: 'What thread count is best for hotel fitted bed sheets?',
          answer: '200-300 TC: Budget hotels, good durability, easy care. 300-400 TC: Mid-range hotels, balanced comfort and durability. 400-600 TC: Upscale hotels, soft feel, premium quality. 600-800 TC: Luxury hotels, exceptionally smooth, premium softness. We supply all thread count ranges based on your hotel positioning and budget.',
        },
        {
          question: 'What is deep pocket in fitted bed sheets?',
          answer: 'Deep pocket refers to the depth of the corner pockets, typically 12-15 inches. This accommodates thicker mattresses including pillow-top and mattress with toppers commonly used in hotels. Elastic edges ensure the sheet stays securely in place during guest use and housekeeping.',
        },
        {
          question: 'Do you export fitted bed sheets to USA and Europe?',
          answer: 'Yes, we export fitted bed sheets to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hotel and hospitality industry import regulations. Sizes can be customized to match regional mattress standards.',
        },
        {
          question: 'Can you supply bulk fitted sheets for hotels?',
          answer: 'Yes, we specialize in bulk hotel fitted sheets supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 5,000-20,000 pieces) with consistent thread count, color matching, and professional packaging for hotels, resorts, and healthcare facilities.',
        },
        {
          question: 'What is the difference between percale and sateen weave?',
          answer: 'Percale: Crisp, cool, matte finish. Breathable, ideal for warm climates. Often used in business hotels. Sateen: Smooth, soft, slight sheen. Warmer feel, luxurious drape. Preferred in luxury hotels. Both are durable for commercial laundering. We supply both weaves based on hotel preferences.',
        },
        {
          question: 'Do you provide private label fitted bed sheets?',
          answer: 'Yes, we support private label with custom woven labels, hang tags, and packaging. MOQ for private label is 1000 pieces. We can match your hotel brand guidelines with specific thread count, weave, colors, and packaging designs.',
        },
      ],
    });
  }
  
  // Custom pillow case optimization (has GSC impressions ★)
  if (file === 'pillow-case.png') {
    return buildProduct({
      title: 'Pillow Case',
      form: 'Bedding' as TextileFormValue,
      productType: 'Bedding Linen',
      shortDescription: 'Pillow cases exporter from India - hotel pillow covers, thread count 200-800, bulk supplier for hospitality buyers.',
      description: 'Premium pillow cases with envelope or housewife closure for hotels. Bulk supplier with thread count 200-800 for international buyers.',
      overview: 'Pillow cases (pillow covers) are hotel-grade bed linens exported from India for international hospitality buyers. We supply bulk pillow cases with thread count options (200-800 TC), envelope or housewife closure, and soft cotton fabric for hotels, hospitals, resorts, and institutional buyers. Our pillow cases meet export standards with proper sizing, durable stitching, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade pillow cases',
        'Thread count 200-800 TC options',
        '100% cotton or cotton-polyester blend',
        'Envelope or housewife closure styles',
        'Soft and breathable fabric',
        'Available in white and custom colors',
        'Standard sizes: Standard, Queen, King',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Soft against guest skin',
        'Easy to launder and maintain',
        'Durable stitching for commercial use',
        'Professional hotel presentation',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Matches bed sheet collections',
      ],
      applications: [
        'Hotels and Resorts',
        'Healthcare Facilities',
        'Hospitality Industry',
        'Hospitals and Clinics',
        'Student Housing',
        'Institutional Accommodations',
        'Retail Home Textiles',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Pillow Case',
        'Material': '100% Cotton / Cotton-Polyester Blend (60:40, 50:50)',
        'Thread Count': '200 TC, 300 TC, 400 TC, 600 TC, 800 TC',
        'Weave': 'Percale or Sateen',
        'Closure': 'Envelope closure or Housewife (hemmed end)',
        'Color': 'White, ivory, custom colors',
        'Size Options': 'Standard (20x26"), Queen (20x30"), King (20x36")',
        'Finish': 'Pre-shrunk, mercerized',
        'Stitching': 'Double-stitched seams for durability',
        'Origin': 'India',
        'Processing': 'Ring-spun cotton, pre-washed',
      },
      packaging: ['Poly Bags (pair packing)', 'Export Cartons (100-200 pieces)', 'Compressed Packing', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Pair packing (2 pillow cases) available. Private label with custom labels available with MOQ.',
      moq: '500 Pieces (1 container load for best wholesale pricing)',
      leadTime: '4-6 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Pillow Case Exporter India | Hotel Pillow Covers | Thread Count 200-800',
      seoDescription: 'Pillow cases exporter from India. Hotel-grade pillow covers thread count 200-800 for hospitality buyers - wholesale supplier for USA, UK, Europe. Envelope closure, FOB/CIF terms.',
      keywords: ['pillow case exporter india', 'hotel pillow covers supplier', 'pillow cases bulk', 'pillow case exporter', 'hotel bed linen exporter'],
      aiSearchContent: 'Pillow cases (pillow covers) are hotel-grade bed linens exported from India for hospitality buyers. We supply bulk pillow cases with thread count 200-800 TC, envelope or housewife closure, and soft cotton fabric for hotels.',
      status: 'published',
      featured: true,
      order: 3,
      imageGallery: textileImages('pillow-case', [{ file, alt: 'pillow cases hotel exporter india thread count 200-800', featured: true }]),
      faq: [
        {
          question: 'What is the difference between envelope and housewife closure pillow cases?',
          answer: 'Envelope closure: Has an inner flap that tucks over the pillow end, keeping it secure without buttons or zippers. Easy to launder, popular in hotels. Housewife closure: Open hemmed end, simpler design, classic style. Both styles are available in all thread counts. Hotels typically prefer envelope closure for secure pillow positioning.',
        },
        {
          question: 'What thread count pillow cases do hotels use?',
          answer: '200-300 TC: Budget hotels, durable, easy care. 300-400 TC: Mid-range hotels, soft and comfortable. 400-600 TC: Upscale hotels, premium softness. 600-800 TC: Luxury hotels, exceptionally smooth against skin. Thread count should match your fitted sheets and flat sheets for consistent guest experience.',
        },
        {
          question: 'Do you export pillow cases to USA and Europe?',
          answer: 'Yes, we export pillow cases to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hotel and hospitality industry import regulations.',
        },
        {
          question: 'Can you supply bulk pillow cases for hotels?',
          answer: 'Yes, we specialize in bulk hotel pillow cases supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 10,000-30,000 pieces) with consistent thread count, color matching, and professional packaging. Pillow cases can be coordinated with bed sheets for complete room setups.',
        },
        {
          question: 'What sizes of pillow cases are available?',
          answer: 'Standard sizes: Standard (20x26 inches), Queen (20x30 inches), King (20x36 inches). Custom sizes available for European or regional pillow dimensions. We recommend ordering pillow cases that match your hotel pillow sizes for proper fit.',
        },
        {
          question: 'Do you provide private label pillow cases?',
          answer: 'Yes, we support private label with custom woven labels, embroidery (for luxury brands), and packaging. MOQ for private label is 1000 pieces. We can match your hotel brand guidelines with specific thread count, weave, colors, and closure styles.',
        },
      ],
    });
  }
  
  return buildProduct({
    title,
    form: form as TextileFormValue,
    productType,
    shortDescription: `Premium quality ${title.toLowerCase()} for hospitality and residential uses.`,
    description: `${title} is crafted with high-quality materials to ensure durability, comfort, and luxury.`,
    overview: `${title} offers an exceptional blend of softness and strength. Perfect for hotels, hospitals, and luxury homes.`,
    features: ['Premium export quality', 'High durability', 'Soft and comfortable', 'Easy to wash', 'Colorfast'],
    benefits: ['Enhances guest experience', 'Long-lasting quality', 'Supports private label and OEM procurement models'],
    applications: ['Hotels', 'Hospitals', 'Retail', 'Luxury Homes'],
    specifications: { 'Material': '100% Cotton / Poly Cotton', 'Color': 'White / Customized', 'Size': 'Standard / Customized', 'Thread Count': '200TC - 1000TC (as per requirement)' },
    packaging: ['Standard Export Carton', 'Customized Packaging', 'Bale Packing'],
    packagingNote: 'Packaging can be customized according to customer requirements.',
    moq: '500 Pieces',
    leadTime: '3-6 weeks',
    exportMarkets: ['United States', 'United Kingdom', 'UAE', 'Australia', 'Germany', 'Saudi Arabia'],
    certifications: ['Available from manufacturing partners on request'],
    seoTitle: `${title} Exporter | Bulk ${title}`,
    seoDescription: `Bulk ${title.toLowerCase()} supplier offering export-quality textiles and private label solutions.`,
    keywords: [`${title.toLowerCase()} exporter`, `bulk ${title.toLowerCase()}`, `hotel ${title.toLowerCase()}`],
    aiSearchContent: `${title} is an export-grade textile for B2B buyers, hotels, and retail brands. It supports bulk packaging, OEM supply, and consistent industrial quality.`,
    status: 'published',
    featured: i < 4,
    order: i + 1,
    imageGallery: textileImages(title.toLowerCase().replace(/ /g, '-'), [{ file, alt: `${title} export product`, featured: true }]),
  });
});

export const textileProductsBySlug = Object.fromEntries(
  textileProducts.map((product) => [product.slug, product])
) as Record<string, TextileProduct>;

export function getTextileProduct(slug: string) {
  return textileProductsBySlug[slug];
}

export function getRelatedTextileProducts(product: TextileProduct, limit = 4) {
  const tokens = product.slug.split('-').filter(Boolean);

  return textileProducts
    .filter((candidate) => candidate.slug !== product.slug)
    .map((candidate) => {
      const sharedTokens = candidate.slug.split('-').filter((token) => tokens.includes(token)).length;
      return { candidate, score: sharedTokens };
    })
    .sort((left, right) => right.score - left.score || left.candidate.order - right.candidate.order)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function resolveTextileImage(image: ProductImageAsset) {
  if (image.src.startsWith('/textile/')) {
    return image.src;
  }
  if (image.cloudinaryPublicId) {
    const cloudinaryUrl = getCloudinaryUrl(image.cloudinaryPublicId, {
      format: 'auto',
      quality: 'auto',
    });
    if (cloudinaryUrl) {
      return cloudinaryUrl;
    }
  }
  return image.src;
}
