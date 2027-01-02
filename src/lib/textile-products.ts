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
  
  // Custom hand towel optimization
  if (file === 'hand-towel.png') {
    return buildProduct({
      title: 'Hand Towel',
      form: 'Bath' as TextileFormValue,
      productType: 'Bath Linen',
      shortDescription: 'Hand towels exporter from India - hotel hand towels supplier, GSM 300-450, bulk wholesale for hospitality buyers.',
      description: 'Premium hand towels with GSM 300-450 for hotels and healthcare. Bulk supplier for international hospitality buyers.',
      overview: 'Hand towels are hotel-grade bath linens exported from India for international hospitality buyers. We supply bulk hand towels with GSM 300-450, absorbent terry cloth, and compact size for hotels, restaurants, restrooms, and healthcare facilities. Our hand towels meet export standards with proper weight, soft texture, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade hand towels',
        'GSM 300-450 (optimal weight)',
        '100% cotton or cotton blend',
        'Soft absorbent terry cloth',
        'Compact size for restrooms',
        'Available in white and custom colors',
        'Standard size: 16x30 inches',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Quick drying for high-traffic areas',
        'Soft and absorbent for guest satisfaction',
        'Durable for frequent laundering',
        'Professional hotel presentation',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Matches bath towel collections',
      ],
      applications: [
        'Hotels and Resorts',
        'Restaurants and Cafes',
        'Healthcare Facilities',
        'Spa and Wellness Centers',
        'Public Restrooms',
        'Hospitality Industry',
        'Retail Home Textiles',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Hand Towel',
        'Material': '100% Cotton / Cotton-Polyester Blend',
        'GSM (Weight)': '300-450 GSM',
        'Fabric': 'Terry cloth',
        'Size': '16x30 inches (standard)',
        'Color': 'White, custom colors available',
        'Thread Count': '200-350 TC',
        'Absorbency': 'Medium to high absorbency',
        'Durability': '100+ commercial washes',
        'Finish': 'Hemmed edges',
        'Origin': 'India',
        'Processing': 'Ring-spun cotton, pre-shrunk',
      },
      packaging: ['Poly Bags', 'Export Cartons (100-200 pcs)', 'Compressed Bale Packing', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Private label with embroidered logos available with MOQ.',
      moq: '500 Pieces',
      leadTime: '4-6 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Hand Towel Exporter India | Hotel Hand Towels Supplier | GSM 300-450',
      seoDescription: 'Hand towels exporter from India. Hotel-grade GSM 300-450 for hospitality buyers - wholesale supplier for USA, UK, Europe. Bulk supply, private label, FOB/CIF terms.',
      keywords: ['hand towel exporter india', 'hotel hand towels supplier', 'hand towels bulk', 'hand towel exporter', 'hotel bath linen exporter'],
      aiSearchContent: 'Hand towels are hotel-grade bath linens exported from India for hospitality buyers. We supply bulk hand towels with GSM 300-450, absorbent terry cloth, and compact size for hotels and restrooms.',
      status: 'published',
      featured: false,
      order: 4,
      imageGallery: textileImages('hand-towel', [{ file, alt: 'hand towel hotel exporter india GSM 300-450', featured: true }]),
      faq: [
        {
          question: 'What is the ideal GSM for hotel hand towels?',
          answer: 'Hotel hand towels typically range 300-450 GSM. 300-350 GSM offers quick drying for high-traffic restrooms and kitchens. 400-450 GSM provides softer feel with better absorbency for guest rooms and spa areas. We supply both ranges based on your usage requirements.',
        },
        {
          question: 'What is the standard size for hand towels?',
          answer: 'Standard hand towel size is 16x30 inches. This size fits standard towel bars and is ideal for hand drying in restrooms. Custom sizes available based on hotel specifications. We also supply matching face towels (13x13 inches) and bath towels (27x54 inches) for complete sets.',
        },
        {
          question: 'Can you supply bulk hand towels for hotels?',
          answer: 'Yes, we specialize in bulk hotel hand towels supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 10,000-20,000 pieces) with consistent GSM, color matching, and professional packaging for hotels, restaurants, and healthcare facilities.',
        },
        {
          question: 'Do you export hand towels to USA and Europe?',
          answer: 'Yes, we export hand towels to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hospitality industry import regulations.',
        },
        {
          question: 'Can hand towels have custom colors and logos?',
          answer: 'Yes, we support custom colors (dyed to match your brand) and embroidered logos for hotel hand towels. MOQ for custom colors is 1000 pieces. Embroidered logos available with 1000 pieces MOQ. We can match your hotel brand guidelines.',
        },
        {
          question: 'How durable are hotel hand towels?',
          answer: 'Our hotel hand towels are designed for commercial use with 100+ washes durability. We use ring-spun cotton, pre-shrunk processing, and proper hemming to ensure towels maintain softness, absorbency, and appearance through frequent hotel laundry cycles.',
        },
      ],
    });
  }
  
  // Custom face towel optimization
  if (file === 'face-towel.png') {
    return buildProduct({
      title: 'Face Towel',
      form: 'Bath' as TextileFormValue,
      productType: 'Bath Linen',
      shortDescription: 'Face towels exporter from India - hotel face towels supplier, GSM 250-350, bulk wholesale for hospitality buyers.',
      description: 'Premium face towels (washcloths) with GSM 250-350 for hotels and spas. Bulk supplier for international hospitality buyers.',
      overview: 'Face towels (also called washcloths) are hotel-grade bath linens exported from India for international hospitality buyers. We supply bulk face towels with GSM 250-350, soft absorbent terry cloth, and compact square size for hotels, spas, salons, and healthcare facilities. Our face towels meet export standards with proper weight, gentle texture, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade face towels (washcloths)',
        'GSM 250-350 (optimal weight)',
        '100% cotton or cotton blend',
        'Soft absorbent terry cloth',
        'Compact square size',
        'Available in white and custom colors',
        'Standard size: 13x13 inches',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Gentle on guest skin',
        'Soft and absorbent for face and body',
        'Durable for frequent laundering',
        'Professional hotel presentation',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Matches bath towel collections',
      ],
      applications: [
        'Hotels and Resorts',
        'Spa and Wellness Centers',
        'Healthcare Facilities',
        'Beauty Salons',
        'Fitness Centers',
        'Hospitality Industry',
        'Retail Home Textiles',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Face Towel (Washcloth)',
        'Material': '100% Cotton / Cotton-Polyester Blend',
        'GSM (Weight)': '250-350 GSM',
        'Fabric': 'Terry cloth',
        'Size': '13x13 inches (standard square)',
        'Color': 'White, custom colors available',
        'Thread Count': '200-300 TC',
        'Absorbency': 'Medium absorbency',
        'Durability': '100+ commercial washes',
        'Finish': 'Hemmed edges',
        'Origin': 'India',
        'Processing': 'Ring-spun cotton, pre-shrunk',
      },
      packaging: ['Poly Bags', 'Export Cartons (200-300 pcs)', 'Compressed Bale Packing', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Private label with custom labels available with MOQ.',
      moq: '500 Pieces',
      leadTime: '4-6 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Face Towel Exporter India | Hotel Washcloths Supplier | GSM 250-350',
      seoDescription: 'Face towels (washcloths) exporter from India. Hotel-grade GSM 250-350 for hospitality buyers - wholesale supplier for USA, UK, Europe. Bulk supply, private label, FOB/CIF terms.',
      keywords: ['face towel exporter india', 'hotel washcloths supplier', 'face towels bulk', 'washcloth exporter', 'hotel bath linen exporter'],
      aiSearchContent: 'Face towels (washcloths) are hotel-grade bath linens exported from India for hospitality buyers. We supply bulk face towels with GSM 250-350, soft absorbent terry cloth, and compact square size for hotels and spas.',
      status: 'published',
      featured: false,
      order: 5,
      imageGallery: textileImages('face-towel', [{ file, alt: 'face towel washcloth hotel exporter india GSM 250-350', featured: true }]),
      faq: [
        {
          question: 'What is the difference between face towel and washcloth?',
          answer: 'Face towel and washcloth are the same product - a small square towel typically 13x13 inches. The term "face towel" is commonly used in Asia and Europe, while "washcloth" is preferred in USA and Canada. Both refer to the smallest towel in a hotel bath linen set.',
        },
        {
          question: 'What is the ideal GSM for hotel face towels?',
          answer: 'Hotel face towels typically range 250-350 GSM. 250-300 GSM offers lightweight, quick-drying washcloths ideal for high-volume use. 300-350 GSM provides softer, more plush feel for luxury hotels and spas. We supply both ranges based on your quality positioning.',
        },
        {
          question: 'Can you supply bulk face towels for hotels?',
          answer: 'Yes, we specialize in bulk hotel face towels supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 20,000-40,000 pieces) with consistent GSM, color matching, and professional packaging for hotels, spas, and salons.',
        },
        {
          question: 'Do you export face towels to USA and Europe?',
          answer: 'Yes, we export face towels (washcloths) to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hospitality industry import regulations.',
        },
        {
          question: 'How many face towels should a hotel order?',
          answer: 'Hotels typically stock 3-5 face towels per room (par level system). For a 100-room hotel, you would need 300-500 face towels in circulation plus backup inventory. We can help calculate your hotel\'s linen requirements based on occupancy rates and laundry cycles.',
        },
        {
          question: 'Can face towels be customized with hotel logos?',
          answer: 'Yes, we support custom colors and embroidered logos for hotel face towels. MOQ for custom colors is 1000 pieces. Small embroidered logos (corner placement) available with 1000 pieces MOQ. We can match your complete bath linen collection.',
        },
      ],
    });
  }
  
  // Custom bath mat optimization
  if (file === 'bath-mat.png') {
    return buildProduct({
      title: 'Bath Mat',
      form: 'Bath' as TextileFormValue,
      productType: 'Bath Linen',
      shortDescription: 'Bath mats exporter from India - hotel bath mats supplier, GSM 500-800, non-slip backing for hospitality buyers.',
      description: 'Premium bath mats with high GSM 500-800 and non-slip backing for hotels and spas. Bulk supplier for international hospitality buyers.',
      overview: 'Bath mats are hotel-grade bath linens exported from India for international hospitality buyers. We supply bulk bath mats with high GSM 500-800, absorbent terry cloth, and non-slip rubber backing for hotels, spas, gyms, and healthcare facilities. Our bath mats meet export standards with safety features, durability, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade bath mats',
        'High GSM 500-800 (thick and plush)',
        '100% cotton terry top surface',
        'Non-slip rubber backing',
        'Quick water absorption',
        'Available in white and custom colors',
        'Standard sizes: 20x30 inches, 24x36 inches',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Safety - prevents bathroom slips',
        'High absorbency protects floors',
        'Soft and comfortable underfoot',
        'Durable for commercial use',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Matches bath towel collections',
      ],
      applications: [
        'Hotels and Resorts',
        'Spa and Wellness Centers',
        'Healthcare Facilities',
        'Fitness Centers and Gyms',
        'Public Bathrooms',
        'Hospitality Industry',
        'Retail Home Textiles',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Bath Mat',
        'Top Material': '100% Cotton Terry',
        'Backing': 'Non-slip rubber or latex backing',
        'GSM (Weight)': '500-800 GSM (top surface)',
        'Fabric': 'Terry cloth',
        'Size Options': '20x30 inches, 24x36 inches, custom',
        'Color': 'White, custom colors available',
        'Absorbency': 'High absorbency',
        'Safety': 'Non-slip backing for floor safety',
        'Durability': '50+ commercial washes',
        'Finish': 'Hemmed edges',
        'Origin': 'India',
        'Processing': 'Pre-shrunk, rubber backing applied',
      },
      packaging: ['Poly Bags', 'Export Cartons (50-100 pcs)', 'Compressed Bale Packing', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Private label with custom labels available with MOQ.',
      moq: '500 Pieces',
      leadTime: '4-6 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Bath Mat Exporter India | Hotel Bath Mats Supplier | GSM 500-800 Non-Slip',
      seoDescription: 'Bath mats exporter from India. Hotel-grade GSM 500-800 with non-slip backing for hospitality buyers - wholesale supplier for USA, UK, Europe. Bulk supply, FOB/CIF terms.',
      keywords: ['bath mat exporter india', 'hotel bath mats supplier', 'bath mats bulk', 'non-slip bath mat exporter', 'hotel bath linen exporter'],
      aiSearchContent: 'Bath mats are hotel-grade bath linens exported from India for hospitality buyers. We supply bulk bath mats with high GSM 500-800, absorbent terry cloth, and non-slip rubber backing for safety.',
      status: 'published',
      featured: false,
      order: 6,
      imageGallery: textileImages('bath-mat', [{ file, alt: 'bath mat hotel exporter india GSM 500-800 non-slip', featured: true }]),
      faq: [
        {
          question: 'Why is non-slip backing important for hotel bath mats?',
          answer: 'Non-slip rubber or latex backing prevents bath mats from sliding on wet bathroom floors, reducing guest slip-and-fall accidents. This is critical for hotel liability and guest safety. We supply bath mats with commercial-grade non-slip backing that withstands frequent laundering.',
        },
        {
          question: 'What is the ideal GSM for hotel bath mats?',
          answer: 'Hotel bath mats typically range 500-800 GSM (top surface). 500-600 GSM offers good absorbency with faster drying for high-turnover hotels. 700-800 GSM provides plush, luxury feel for upscale hotels and spas. Higher GSM also increases durability underfoot.',
        },
        {
          question: 'What size bath mats do hotels use?',
          answer: 'Standard hotel sizes: 20x30 inches (small bathroom), 24x36 inches (large bathroom or double sink). Custom sizes available based on hotel bathroom layout. We recommend measuring your bathroom floor space before ordering to ensure proper coverage.',
        },
        {
          question: 'Can you supply bulk bath mats for hotels?',
          answer: 'Yes, we specialize in bulk hotel bath mats supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 3,000-5,000 pieces) with consistent GSM, color matching, and professional packaging for hotels and spas.',
        },
        {
          question: 'How do you clean hotel bath mats with rubber backing?',
          answer: 'Our bath mats can be machine washed in commercial laundry. Recommended: warm water, mild detergent, avoid bleach (damages rubber), tumble dry low or air dry. The rubber backing is designed to withstand 50+ commercial washes before degradation. Replace when backing shows cracks or loss of grip.',
        },
        {
          question: 'Do you export bath mats to USA and Europe?',
          answer: 'Yes, we export bath mats to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hospitality industry import regulations. Rubber backing meets international safety standards.',
        },
      ],
    });
  }
  
  // Custom bath robe optimization
  if (file === 'bath-robe.png') {
    return buildProduct({
      title: 'Bath Robe',
      form: 'Bath' as TextileFormValue,
      productType: 'Bath Linen',
      shortDescription: 'Bath robes exporter from India - hotel bathrobes supplier, GSM 300-500, terry and waffle weave for hospitality buyers.',
      description: 'Premium bath robes with GSM 300-500 in terry or waffle weave for hotels and spas. Bulk supplier for international hospitality buyers.',
      overview: 'Bath robes (bathrobes) are hotel-grade bath linens exported from India for international hospitality buyers. We supply bulk bath robes with GSM 300-500, terry or waffle weave, shawl collar, and belt tie for hotels, spas, resorts, and luxury accommodations. Our bath robes meet export standards with comfortable fit, durable stitching, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade bath robes',
        'GSM 300-500 (medium to plush)',
        '100% cotton or cotton blend',
        'Terry or waffle weave options',
        'Shawl collar design',
        'Self-tie belt included',
        'Available in white and custom colors',
        'Sizes: S, M, L, XL, XXL',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Luxurious guest experience',
        'Soft and absorbent after shower',
        'Durable for commercial laundering',
        'Professional hotel presentation',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label and embroidery available',
      ],
      applications: [
        'Hotels and Resorts',
        'Spa and Wellness Centers',
        'Luxury Accommodations',
        'Healthcare Facilities',
        'Boutique Hotels',
        'Cruise Ships',
        'Retail Home Textiles',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Bath Robe (Bathrobe)',
        'Material': '100% Cotton / Cotton-Polyester Blend',
        'GSM (Weight)': '300-500 GSM',
        'Weave': 'Terry cloth or Waffle weave',
        'Collar': 'Shawl collar',
        'Closure': 'Self-tie belt (matching fabric)',
        'Pockets': '2 front pockets',
        'Color': 'White, custom colors available',
        'Size Range': 'S, M, L, XL, XXL (unisex)',
        'Length': 'Knee-length or calf-length',
        'Durability': '50+ commercial washes',
        'Finish': 'Double-stitched seams, hemmed edges',
        'Origin': 'India',
        'Processing': 'Pre-shrunk, colorfast',
      },
      packaging: ['Individual Poly Bags', 'Export Cartons (20-30 robes)', 'Hanging Packaging', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Individual poly bags or hanging packaging available. Private label with embroidered logos available with MOQ.',
      moq: '500 Pieces',
      leadTime: '5-8 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Bath Robe Exporter India | Hotel Bathrobes Supplier | GSM 300-500 Terry Waffle',
      seoDescription: 'Bath robes exporter from India. Hotel-grade bathrobes GSM 300-500 terry or waffle weave for hospitality buyers - wholesale supplier for USA, UK, Europe. Bulk supply, FOB/CIF terms.',
      keywords: ['bath robe exporter india', 'hotel bathrobes supplier', 'bath robes bulk', 'bathrobe exporter', 'hotel bath linen exporter'],
      aiSearchContent: 'Bath robes (bathrobes) are hotel-grade bath linens exported from India for hospitality buyers. We supply bulk bath robes with GSM 300-500, terry or waffle weave, shawl collar, and belt tie for hotels and spas.',
      status: 'published',
      featured: false,
      order: 7,
      imageGallery: textileImages('bath-robe', [{ file, alt: 'bath robe bathrobe hotel exporter india GSM 300-500', featured: true }]),
      faq: [
        {
          question: 'What is the difference between terry and waffle weave bath robes?',
          answer: 'Terry cloth bath robes: Plush, absorbent loops, heavier weight (400-500 GSM), ideal for spas and luxury hotels. Waffle weave bath robes: Textured honeycomb pattern, lighter weight (300-400 GSM), quick-drying, popular in warm climates and boutique hotels. Both are durable for commercial use. Choice depends on your hotel positioning and climate.',
        },
        {
          question: 'What sizes of bath robes do hotels order?',
          answer: 'Hotels typically stock unisex sizes: Medium (most common), Large, and Extra Large. Some luxury hotels stock full size range S-XXL. We recommend: 30% Medium, 50% Large, 20% XL for general hotel inventory. Custom sizing available for specific markets (Asian fit, European fit).',
        },
        {
          question: 'Can you supply bulk bath robes for hotels?',
          answer: 'Yes, we specialize in bulk hotel bath robes supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 1,000-3,000 robes) with consistent GSM, size distribution, and professional packaging for hotels, spas, and resorts.',
        },
        {
          question: 'Do you provide bath robes with hotel logo embroidery?',
          answer: 'Yes, we support custom embroidery with hotel logos on chest pocket or back shoulder area. MOQ for embroidered bath robes is 500-1000 pieces depending on logo complexity. We can match your hotel brand guidelines with specific colors, weave, and embroidery placement.',
        },
        {
          question: 'How durable are hotel bath robes?',
          answer: 'Our hotel bath robes are designed for commercial laundering with 50+ washes durability. We use ring-spun cotton, double-stitched seams, and proper finishing to ensure robes maintain softness, absorbency, and structural integrity through frequent hotel laundry cycles. Terry robes typically last longer than waffle weave.',
        },
        {
          question: 'Do you export bath robes to USA and Europe?',
          answer: 'Yes, we export bath robes to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hospitality industry import regulations. Sizing can be adjusted to match regional preferences.',
        },
      ],
    });
  }
  
  // Custom flat sheet optimization
  if (file === 'flat-bed-sheet.png') {
    return buildProduct({
      title: 'Flat Bed Sheet',
      form: 'Bedding' as TextileFormValue,
      productType: 'Bedding Linen',
      shortDescription: 'Flat bed sheets exporter from India - hotel flat sheets supplier, thread count 200-800, bulk wholesale for hospitality buyers.',
      description: 'Premium flat bed sheets (top sheets) with thread count 200-800 for hotels and healthcare. Bulk supplier for international hospitality buyers.',
      overview: 'Flat bed sheets (also called top sheets) are hotel-grade bed linens exported from India for international hospitality buyers. We supply bulk flat sheets with thread count options (200-800 TC), wide hem finish, and soft cotton fabric for hotels, hospitals, resorts, and institutional buyers. Our flat sheets meet export standards with proper sizing, hemmed edges, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade flat bed sheets (top sheets)',
        'Thread count 200-800 TC options',
        '100% cotton or cotton-polyester blend',
        'Wide hem finish for durability',
        'Soft and breathable fabric',
        'Available in white and custom colors',
        'Standard sizes: Twin, Full, Queen, King',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Comfortable sleep for guests',
        'Easy to launder and maintain',
        'Durable hemmed edges',
        'Professional hotel presentation',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Matches fitted sheet collections',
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
        'Product Type': 'Flat Bed Sheet (Top Sheet)',
        'Material': '100% Cotton / Cotton-Polyester Blend (60:40, 50:50)',
        'Thread Count': '200 TC, 300 TC, 400 TC, 600 TC, 800 TC',
        'Weave': 'Percale or Sateen',
        'Hem': 'Wide hem (3-4 inches) at top edge',
        'Color': 'White, ivory, custom colors',
        'Size Options': 'Twin, Full, Queen, King, California King',
        'Finish': 'Pre-shrunk, mercerized',
        'Durability': 'Commercial grade for hotels',
        'Origin': 'India',
        'Processing': 'Ring-spun cotton, pre-washed',
      },
      packaging: ['Poly Bags', 'Export Cartons (50-100 sheets)', 'Compressed Packing', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Private label with custom labels available with MOQ.',
      moq: '500 Pieces',
      leadTime: '4-6 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Flat Bed Sheet Exporter India | Hotel Top Sheets Supplier | Thread Count 200-800',
      seoDescription: 'Flat bed sheets (top sheets) exporter from India. Hotel-grade thread count 200-800 for hospitality buyers - wholesale supplier for USA, UK, Europe. Wide hem, FOB/CIF terms.',
      keywords: ['flat bed sheet exporter india', 'hotel top sheets supplier', 'flat sheets bulk', 'bed sheets exporter india', 'hotel bed linen exporter'],
      aiSearchContent: 'Flat bed sheets (top sheets) are hotel-grade bed linens exported from India for hospitality buyers. We supply bulk flat sheets with thread count 200-800 TC, wide hem finish, and soft cotton fabric for hotels.',
      status: 'published',
      featured: false,
      order: 8,
      imageGallery: textileImages('flat-bed-sheet', [{ file, alt: 'flat bed sheet top sheet hotel exporter india thread count 200-800', featured: true }]),
      faq: [
        {
          question: 'What is the difference between flat sheet and fitted sheet?',
          answer: 'Flat sheet (top sheet): Rectangular fabric placed between guest and blanket/duvet. Protects duvet from body oils, easier to launder frequently. Wide hem at top edge for fold-over. Fitted sheet (bottom sheet): Has elastic corners, fits mattress tightly. Both are used together in hotel bed making. Flat sheets are changed daily in hotels, fitted sheets every 2-3 days.',
        },
        {
          question: 'Why do hotels use flat sheets?',
          answer: 'Hotels use flat sheets for hygiene (barrier between guest and duvet/blanket), easier laundering (flat sheets wash and iron faster than duvets), professional presentation (crisp hospital corners), and cost efficiency (replace frequently washed layer instead of entire bedding). USA and European hotels heavily use flat sheets, while some Asian markets prefer duvet-only setups.',
        },
        {
          question: 'What thread count is best for hotel flat sheets?',
          answer: '200-300 TC: Budget hotels, durable, easy care. 300-400 TC: Mid-range hotels, soft and comfortable. 400-600 TC: Upscale hotels, premium softness. 600-800 TC: Luxury hotels, exceptionally smooth. Thread count should match your fitted sheets for consistent guest experience. We supply all thread count ranges.',
        },
        {
          question: 'Can you supply bulk flat sheets for hotels?',
          answer: 'Yes, we specialize in bulk hotel flat sheets supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 5,000-20,000 pieces) with consistent thread count, color matching, and professional packaging for hotels, resorts, and healthcare facilities.',
        },
        {
          question: 'Do you export flat bed sheets to USA and Europe?',
          answer: 'Yes, we export flat bed sheets to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hospitality industry import regulations. Sizes can be customized to match regional preferences.',
        },
        {
          question: 'What is the wide hem on flat sheets?',
          answer: 'Wide hem is a 3-4 inch folded and stitched edge at the top of the flat sheet. This provides durability (prevents fraying), professional appearance (visible when folded over blanket/duvet), and easier identification (top vs bottom edge). Hotels prefer wide hem for aesthetic presentation and longevity.',
        },
      ],
    });
  }
  
  // Custom duvet cover optimization
  if (file === 'duvet-cover.png') {
    return buildProduct({
      title: 'Duvet Cover',
      form: 'Bedding' as TextileFormValue,
      productType: 'Bedding Linen',
      shortDescription: 'Duvet covers exporter from India - hotel duvet covers supplier, thread count 200-600, bulk wholesale for hospitality buyers.',
      description: 'Premium duvet covers with thread count 200-600 and button/zipper closure for hotels. Bulk supplier for international hospitality buyers.',
      overview: 'Duvet covers are hotel-grade bed linens exported from India for international hospitality buyers. We supply bulk duvet covers with thread count options (200-600 TC), button or zipper closure, and soft cotton fabric for hotels, resorts, boutique hotels, and luxury accommodations. Our duvet covers meet export standards with proper sizing, durable closures, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade duvet covers',
        'Thread count 200-600 TC options',
        '100% cotton or cotton-polyester blend',
        'Button or zipper closure',
        'Corner ties to secure duvet insert',
        'Available in white and custom colors',
        'Standard sizes: Twin, Full, Queen, King',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Easy to change and launder',
        'Protects duvet insert from stains',
        'Soft and comfortable for guests',
        'Professional hotel presentation',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Matches bed sheet collections',
      ],
      applications: [
        'Hotels and Resorts',
        'Boutique Hotels',
        'Hospitality Industry',
        'Luxury Accommodations',
        'Vacation Rentals',
        'Serviced Apartments',
        'Retail Home Textiles',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Duvet Cover',
        'Material': '100% Cotton / Cotton-Polyester Blend (60:40, 50:50)',
        'Thread Count': '200 TC, 300 TC, 400 TC, 600 TC',
        'Weave': 'Percale or Sateen',
        'Closure': 'Button closure or Zipper closure',
        'Corner Ties': 'Interior corner ties (4 corners)',
        'Color': 'White, ivory, custom colors',
        'Size Options': 'Twin, Full, Queen, King, California King',
        'Finish': 'Pre-shrunk, mercerized',
        'Durability': 'Commercial grade for hotels',
        'Origin': 'India',
        'Processing': 'Ring-spun cotton, pre-washed',
      },
      packaging: ['Poly Bags', 'Export Cartons (30-50 covers)', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Private label with custom labels available with MOQ.',
      moq: '500 Pieces',
      leadTime: '4-6 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Duvet Cover Exporter India | Hotel Duvet Covers Supplier | Thread Count 200-600',
      seoDescription: 'Duvet covers exporter from India. Hotel-grade thread count 200-600 with button/zipper closure for hospitality buyers - wholesale supplier for USA, UK, Europe. Bulk supply, FOB/CIF terms.',
      keywords: ['duvet cover exporter india', 'hotel duvet covers supplier', 'duvet covers bulk', 'duvet cover exporter', 'hotel bed linen exporter'],
      aiSearchContent: 'Duvet covers are hotel-grade bed linens exported from India for hospitality buyers. We supply bulk duvet covers with thread count 200-600 TC, button or zipper closure, and corner ties for hotels.',
      status: 'published',
      featured: false,
      order: 9,
      imageGallery: textileImages('duvet-cover', [{ file, alt: 'duvet cover hotel exporter india thread count 200-600', featured: true }]),
      faq: [
        {
          question: 'What is a duvet cover and how is it used in hotels?',
          answer: 'A duvet cover is a removable fabric shell that encloses a duvet insert (comforter). It protects the duvet from stains and body oils, making it easy to launder frequently without washing the bulky duvet insert. Hotels can wash duvet covers after each guest while washing inserts less frequently, saving time and cost.',
        },
        {
          question: 'What closure is better for hotel duvet covers - buttons or zipper?',
          answer: 'Button closure: Traditional, quiet, no metal parts in laundry, easier to repair if damaged. Preferred by most hotels. Zipper closure: Faster to change, secure closure, modern look. Can be noisy and may break in commercial laundry. We supply both types. Hotels typically prefer button closures for durability and maintenance ease.',
        },
        {
          question: 'What are corner ties in duvet covers?',
          answer: 'Corner ties are fabric loops sewn inside the four corners of the duvet cover. They tie to corresponding loops on the duvet insert corners, preventing the insert from shifting or bunching inside the cover. This ensures the duvet maintains even distribution and professional appearance during guest use.',
        },
        {
          question: 'What thread count is best for hotel duvet covers?',
          answer: '200-300 TC: Budget hotels, durable, easy care. 300-400 TC: Mid-range hotels, balanced quality. 400-600 TC: Upscale and luxury hotels, soft premium feel. Thread count should match your bed sheets for consistent collection. We supply all thread count ranges based on hotel positioning.',
        },
        {
          question: 'Can you supply bulk duvet covers for hotels?',
          answer: 'Yes, we specialize in bulk hotel duvet covers supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 3,000-8,000 pieces) with consistent thread count, closure type, and professional packaging for hotels, resorts, and vacation rentals.',
        },
        {
          question: 'Do you export duvet covers to USA and Europe?',
          answer: 'Yes, we export duvet covers to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hospitality industry import regulations. Sizes can be customized to match regional duvet insert dimensions.',
        },
      ],
    });
  }
  
  // Custom mattress protector optimization
  if (file === 'mattress-protector.png') {
    return buildProduct({
      title: 'Mattress Protector',
      form: 'Bedding' as TextileFormValue,
      productType: 'Bedding Linen',
      shortDescription: 'Mattress protectors exporter from India - hotel waterproof mattress protectors, deep pocket, bulk supplier for hospitality buyers.',
      description: 'Premium waterproof mattress protectors with deep pocket and elastic edges for hotels and healthcare. Bulk supplier for international buyers.',
      overview: 'Mattress protectors are hotel-grade bed linens exported from India for international hospitality buyers. We supply bulk mattress protectors with waterproof membrane, deep pocket elastic edges, and breathable top surface for hotels, hospitals, resorts, and healthcare facilities. Our mattress protectors meet export standards with hygienic barrier protection, allergen resistance, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade waterproof mattress protectors',
        'Waterproof membrane layer',
        'Breathable cotton terry top surface',
        'Deep pocket elastic edges (12-15 inches)',
        'Hypoallergenic and dust mite barrier',
        'Machine washable',
        'Available in white',
        'Standard sizes: Twin, Full, Queen, King',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Protects mattress from spills and stains',
        'Extends mattress lifespan',
        'Hygienic barrier for guest safety',
        'Easy to launder and maintain',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Essential for hotel risk management',
      ],
      applications: [
        'Hotels and Resorts',
        'Healthcare Facilities',
        'Hospitals and Clinics',
        'Student Housing',
        'Vacation Rentals',
        'Hospitality Industry',
        'Institutional Accommodations',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Mattress Protector (Waterproof)',
        'Top Surface': '100% Cotton Terry or Cotton Blend',
        'Waterproof Layer': 'TPU (Thermoplastic Polyurethane) membrane',
        'Pocket Depth': '12-15 inches (deep pocket)',
        'Elastic': 'All-around elastic edges',
        'Protection': 'Waterproof, stain-proof, allergen barrier',
        'Breathability': 'Breathable waterproof membrane',
        'Color': 'White (standard)',
        'Size Options': 'Twin, Full, Queen, King, California King',
        'Durability': 'Commercial grade for hotels',
        'Finish': 'Machine washable, tumble dry low',
        'Origin': 'India',
        'Certifications': 'Available on request (Oeko-Tex, etc.)',
      },
      packaging: ['Poly Bags', 'Export Cartons (30-50 protectors)', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Private label with custom labels available with MOQ.',
      moq: '500 Pieces',
      leadTime: '4-6 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Mattress Protector Exporter India | Hotel Waterproof Mattress Protectors | Deep Pocket',
      seoDescription: 'Mattress protectors exporter from India. Hotel-grade waterproof protectors with deep pocket for hospitality buyers - wholesale supplier for USA, UK, Europe. Bulk supply, FOB/CIF terms.',
      keywords: ['mattress protector exporter india', 'hotel mattress protectors supplier', 'waterproof mattress protector bulk', 'mattress protector exporter', 'hotel bed linen exporter'],
      aiSearchContent: 'Mattress protectors are hotel-grade bed linens exported from India for hospitality buyers. We supply bulk waterproof mattress protectors with deep pocket elastic edges and breathable surface for hotels and healthcare.',
      status: 'published',
      featured: false,
      order: 10,
      imageGallery: textileImages('mattress-protector', [{ file, alt: 'mattress protector waterproof hotel exporter india deep pocket', featured: true }]),
      faq: [
        {
          question: 'Why do hotels need waterproof mattress protectors?',
          answer: 'Hotels need mattress protectors to: 1) Protect expensive mattresses from spills, stains, and bodily fluids; 2) Maintain hygiene between guests (allergen and dust mite barrier); 3) Extend mattress lifespan (mattresses last 2-3x longer with protectors); 4) Reduce liability (bed bugs and allergen concerns); 5) Save replacement costs (mattresses are expensive, protectors are affordable and washable).',
        },
        {
          question: 'What is TPU membrane in mattress protectors?',
          answer: 'TPU (Thermoplastic Polyurethane) is a breathable waterproof membrane layer. Unlike old vinyl protectors that trap heat and make noise, TPU is quiet, breathable (allows air circulation), flexible, and completely waterproof. It blocks liquids while allowing moisture vapor to escape, keeping guests comfortable while protecting the mattress.',
        },
        {
          question: 'Can mattress protectors be washed in hotel commercial laundry?',
          answer: 'Yes, our hotel mattress protectors are designed for commercial laundering. Machine wash warm, mild detergent, avoid bleach and fabric softeners (damages waterproof membrane). Tumble dry low. The TPU membrane withstands 100+ washes. Replace protectors when waterproof layer shows wear (typically 1-2 years in hotels).',
        },
        {
          question: 'What size mattress protectors do hotels order?',
          answer: 'Hotels order mattress protectors matching their mattress inventory: Twin (39x75"), Full (54x75"), Queen (60x80"), King (76x80"), California King (72x84"). Deep pocket (12-15 inches) is essential for modern thicker hotel mattresses including pillow-top. We supply all standard sizes with proper elastic tension.',
        },
        {
          question: 'Can you supply bulk mattress protectors for hotels?',
          answer: 'Yes, we specialize in bulk hotel mattress protectors supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 3,000-10,000 pieces) with consistent quality, size distribution, and professional packaging for hotels, hospitals, and vacation rentals.',
        },
        {
          question: 'Do you export mattress protectors to USA and Europe?',
          answer: 'Yes, we export waterproof mattress protectors to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates (Oeko-Tex available on request), and packaging suitable for hospitality industry import regulations.',
        },
      ],
    });
  }
  
  // Custom table cloth optimization
  if (file === 'table-cloth.png') {
    return buildProduct({
      title: 'Table Cloth',
      form: 'Dining' as TextileFormValue,
      productType: 'Dining Linen',
      shortDescription: 'Table cloths exporter from India - hotel restaurant table cloths, cotton and polyester blend, bulk supplier for hospitality buyers.',
      description: 'Premium table cloths in cotton and polyester blend for hotels and restaurants. Bulk supplier for international hospitality buyers.',
      overview: 'Table cloths are hotel-grade dining linens exported from India for international hospitality buyers. We supply bulk table cloths with cotton or polyester blend, stain-resistant finish, and professional hemmed edges for hotels, restaurants, banquets, and catering businesses. Our table cloths meet export standards with durability, easy care, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade table cloths',
        'Cotton or polyester-cotton blend',
        'Stain-resistant finish available',
        'Hemmed edges for durability',
        'Available in white and custom colors',
        'Standard sizes: 60x90", 60x120", 90x90", custom',
        'Round and rectangular options',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Professional restaurant presentation',
        'Easy to launder and maintain',
        'Stain-resistant for frequent use',
        'Durable for commercial laundering',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Custom sizes and colors available',
      ],
      applications: [
        'Hotels and Resorts',
        'Restaurants and Cafes',
        'Banquet Halls',
        'Catering Businesses',
        'Conference Centers',
        'Wedding Venues',
        'Hospitality Industry',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Table Cloth',
        'Material': '100% Cotton / Polyester-Cotton Blend (50:50, 65:35)',
        'Finish': 'Stain-resistant (optional), wrinkle-resistant',
        'Weight': '180-250 GSM',
        'Color': 'White, ivory, custom colors',
        'Size Options': 'Rectangular: 60x90", 60x120", 72x120". Round: 90" dia, 120" dia. Custom sizes available.',
        'Shape': 'Rectangular, Square, Round, Oval',
        'Hem': 'Hemmed edges (1-2 inch fold)',
        'Durability': 'Commercial grade for restaurants',
        'Origin': 'India',
        'Processing': 'Pre-shrunk, colorfast',
      },
      packaging: ['Poly Bags', 'Export Cartons (20-40 table cloths)', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Private label with custom labels available with MOQ.',
      moq: '500 Pieces',
      leadTime: '4-6 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Table Cloth Exporter India | Hotel Restaurant Table Cloths Supplier | Bulk Wholesale',
      seoDescription: 'Table cloths exporter from India. Hotel restaurant table cloths cotton and polyester blend, stain-resistant for hospitality buyers - wholesale supplier for USA, UK, Europe. FOB/CIF terms.',
      keywords: ['table cloth exporter india', 'hotel table cloths supplier', 'restaurant table cloths bulk', 'table cloth exporter', 'dining linen exporter'],
      aiSearchContent: 'Table cloths are hotel-grade dining linens exported from India for hospitality buyers. We supply bulk table cloths with cotton or polyester blend, stain-resistant finish, and hemmed edges for restaurants.',
      status: 'published',
      featured: false,
      order: 11,
      imageGallery: textileImages('table-cloth', [{ file, alt: 'table cloth restaurant hotel exporter india stain-resistant', featured: true }]),
      faq: [
        {
          question: 'What material is best for restaurant table cloths?',
          answer: '100% Cotton: Soft, premium feel, natural look, ideal for fine dining. Requires ironing. Polyester-Cotton Blend (50:50 or 65:35 poly): Durable, wrinkle-resistant, easier to launder, cost-effective for high-volume restaurants. Stain-resistant finish available for both. Hotels and casual dining prefer blends, fine dining prefers 100% cotton.',
        },
        {
          question: 'What sizes of table cloths do restaurants use?',
          answer: 'Common restaurant sizes: 60x90" (seats 4-6), 60x120" (seats 8-10), 72x120" (seats 10-12), 90x90" (square tables), Round 90" (48" round table), Round 120" (60" round table). Drop length typically 10-12 inches from table edge. Custom sizes available for non-standard tables.',
        },
        {
          question: 'What is stain-resistant finish on table cloths?',
          answer: 'Stain-resistant finish (also called soil-release finish) is a chemical treatment that prevents liquids from soaking into fabric fibers. Wine, coffee, and food spills bead up on surface, making them easier to wipe and wash out. This extends table cloth lifespan and reduces replacement frequency in high-traffic restaurants. Available for both cotton and polyester blends.',
        },
        {
          question: 'Can you supply bulk table cloths for hotels and restaurants?',
          answer: 'Yes, we specialize in bulk hotel and restaurant table cloths supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 2,000-5,000 pieces) with consistent quality, size options, and professional packaging for hotels, restaurants, banquets, and catering.',
        },
        {
          question: 'Do you provide custom colors for restaurant table cloths?',
          answer: 'Yes, we support custom colors (dyed to match your restaurant brand) with MOQ 1000 pieces per color. White and ivory are stock colors (lower MOQ). We can match Pantone colors for restaurant branding. Lead time for custom colors is 5-7 weeks.',
        },
        {
          question: 'Do you export table cloths to USA and Europe?',
          answer: 'Yes, we export table cloths to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hospitality industry import regulations.',
        },
      ],
    });
  }
  
  // Custom table napkin optimization
  if (file === 'table-napkin.png') {
    return buildProduct({
      title: 'Table Napkin',
      form: 'Dining' as TextileFormValue,
      productType: 'Dining Linen',
      shortDescription: 'Table napkins exporter from India - hotel restaurant napkins, cotton and polyester blend, bulk supplier for hospitality buyers.',
      description: 'Premium table napkins in cotton and polyester blend for hotels and restaurants. Bulk supplier for international hospitality buyers.',
      overview: 'Table napkins are hotel-grade dining linens exported from India for international hospitality buyers. We supply bulk table napkins with cotton or polyester blend, hemmed edges, and professional finish for hotels, restaurants, banquets, and catering businesses. Our table napkins meet export standards with durability, easy care, and professional packaging for USA, UK, Europe, and global markets.',
      features: [
        'Hotel-grade table napkins',
        'Cotton or polyester-cotton blend',
        'Stain-resistant finish available',
        'Hemmed edges (serged or folded)',
        'Available in white and custom colors',
        'Standard sizes: 18x18", 20x20", 22x22"',
        'Square shape (standard)',
        'Bulk and wholesale supply',
      ],
      benefits: [
        'Professional restaurant presentation',
        'Easy to launder and maintain',
        'Stain-resistant for frequent use',
        'Durable for commercial laundering',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Matches table cloth collections',
      ],
      applications: [
        'Hotels and Resorts',
        'Restaurants and Cafes',
        'Banquet Halls',
        'Catering Businesses',
        'Conference Centers',
        'Wedding Venues',
        'Hospitality Industry',
        'Wholesale Distribution',
      ],
      specifications: {
        'Product Type': 'Table Napkin',
        'Material': '100% Cotton / Polyester-Cotton Blend (50:50, 65:35)',
        'Finish': 'Stain-resistant (optional), wrinkle-resistant',
        'Weight': '150-200 GSM',
        'Color': 'White, ivory, custom colors',
        'Size Options': '18x18 inches, 20x20 inches, 22x22 inches',
        'Shape': 'Square (standard)',
        'Hem': 'Hemmed edges (serged or folded hem)',
        'Durability': 'Commercial grade for restaurants',
        'Origin': 'India',
        'Processing': 'Pre-shrunk, colorfast',
      },
      packaging: ['Poly Bags (dozen packing)', 'Export Cartons (200-400 napkins)', 'Custom Retail Packaging', 'Private Label Options'],
      packagingNote: 'Bulk packaging in export cartons. Dozen packing (12 napkins per pack) available. Private label with custom labels available with MOQ.',
      moq: '500 Pieces',
      leadTime: '4-6 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Table Napkin Exporter India | Hotel Restaurant Napkins Supplier | Bulk Wholesale',
      seoDescription: 'Table napkins exporter from India. Hotel restaurant napkins cotton and polyester blend, stain-resistant for hospitality buyers - wholesale supplier for USA, UK, Europe. FOB/CIF terms.',
      keywords: ['table napkin exporter india', 'hotel napkins supplier', 'restaurant napkins bulk', 'table napkin exporter', 'dining linen exporter'],
      aiSearchContent: 'Table napkins are hotel-grade dining linens exported from India for hospitality buyers. We supply bulk table napkins with cotton or polyester blend, hemmed edges, and professional finish for restaurants.',
      status: 'published',
      featured: false,
      order: 12,
      imageGallery: textileImages('table-napkin', [{ file, alt: 'table napkin restaurant hotel exporter india stain-resistant', featured: true }]),
      faq: [
        {
          question: 'What size table napkins do restaurants use?',
          answer: '18x18 inches: Casual dining, cafes, quick service restaurants. 20x20 inches: Most common restaurant size, full-service dining. 22x22 inches: Fine dining, upscale restaurants, formal events. Larger napkins convey higher-end dining experience. We supply all standard sizes based on your restaurant positioning.',
        },
        {
          question: 'What material is best for restaurant table napkins?',
          answer: '100% Cotton: Soft, absorbent, premium feel, ideal for fine dining. Requires ironing for crisp presentation. Polyester-Cotton Blend (50:50 or 65:35 poly): Durable, wrinkle-resistant, easier to launder, cost-effective for high-volume restaurants. Stain-resistant finish available. Blends are preferred by most restaurants for balance of quality and practicality.',
        },
        {
          question: 'How many table napkins should a restaurant order?',
          answer: 'Restaurants typically stock 3-5 napkins per seat (par level system). For a 100-seat restaurant: 300-500 napkins in circulation plus backup inventory. High-turnover restaurants need more. We can help calculate your restaurant\'s napkin requirements based on seating capacity and service cycles.',
        },
        {
          question: 'Can you supply bulk table napkins for hotels and restaurants?',
          answer: 'Yes, we specialize in bulk hotel and restaurant table napkins supply. Minimum order is 500 pieces. We offer wholesale pricing for container load orders (typically 5,000-20,000 napkins) with consistent quality, size options, and professional packaging for hotels, restaurants, banquets, and catering.',
        },
        {
          question: 'Do you provide custom colors for restaurant napkins?',
          answer: 'Yes, we support custom colors (dyed to match your restaurant brand) with MOQ 1000 pieces per color. White and ivory are stock colors (lower MOQ). We can match Pantone colors and coordinate with table cloths for cohesive restaurant branding. Lead time for custom colors is 5-7 weeks.',
        },
        {
          question: 'Do you export table napkins to USA and Europe?',
          answer: 'Yes, we export table napkins to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, quality certificates, and packaging suitable for hospitality industry import regulations.',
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
