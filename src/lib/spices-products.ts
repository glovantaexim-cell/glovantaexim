import { SITE_CONFIG } from '@/lib/constants';
import { generateSlug, getCloudinaryUrl } from '@/lib/utils';

export type SpiceFormValue = 'Whole' | 'Powder' | 'Blended' | 'Customized';

export interface ProductImageAsset {
  src: string;
  alt: string;
  cloudinaryPublicId: string;
  order: number;
  featured: boolean;
}

export interface SpiceProduct {
  title: string;
  slug: string;
  form: SpiceFormValue;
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

const spiceImages = (_slug: string, images: Array<{ file: string; alt: string; featured?: boolean }>): ProductImageAsset[] =>
  images.map((image, index) => ({
    src: `/spices/${image.file}`,
    alt: image.alt,
    cloudinaryPublicId: `spices/${image.file.replace(/\.[^.]+$/, '')}`,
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
    answer: 'Yes. We can support OEM and private label supply for importers, distributors, food manufacturers, and retail brands.',
  },
];

const buildProduct = (input: Omit<SpiceProduct, 'slug' | 'canonicalUrl' | 'faq'> & { slug?: string; faq?: SpiceProduct['faq'] }): SpiceProduct => {
  const slug = input.slug || generateSlug(input.title);

  return {
    ...input,
    slug,
    faq: input.faq || buildFaq(input.title),
    canonicalUrl: `${baseUrl}/products/spices/${slug}`,
  };
};

export const spicesCategory = {
  slug: 'spices',
  title: 'Spices',
  description:
    'Premium Indian spices in whole and powder forms for food manufacturers, importers, and private label buyers.',
  heroTitle: 'Enterprise-Grade Spices Export',
  heroDescription:
    'Bulk-ready Indian spices with export-quality packaging, customizable specifications, and international B2B support.',
};

export const spicesCategoryKeywords = [
  'indian spices',
  'whole spices',
  'spice powders',
  'bulk spice export',
  'private label spices',
];

const files = [
  'ajwain-seed.png',
  'black-mustard-seed.png',
  'coriander-powder.png',
  'coriander-seed.png',
  'cumin-powder.png',
  'cumin-seed.png',
  'fennel-seed.png',
  'fenugreek-seeds.png',
  'red-chilli-powder.png',
  'turmeric-finger.png',
  'turmeric-powder.png',
  'yellow-mustard-seed.png'
];

export const spicesProducts: SpiceProduct[] = files.map((file, i) => {
  const title = file.replace('.png', '').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const form = title.includes('Powder') ? 'Powder' : 'Whole';
  const productType = form === 'Powder' ? 'Spice Powder' : 'Whole Spice';
  
  // Custom cumin seeds optimization (high priority - 493 GSC impressions)
  if (file === 'cumin-seed.png') {
    return buildProduct({
      title: 'Cumin Seeds',
      form: 'Whole' as SpiceFormValue,
      productType: 'Whole Spice',
      shortDescription: 'Premium quality cumin seeds (jeera) for export - bulk supplier for food manufacturers and wholesale distributors.',
      description: 'High-grade cumin seeds from India. Also known as jeera, our cumin seeds are sorted, cleaned, and packed for international B2B buyers.',
      overview: 'Cumin seeds (jeera) are aromatic whole spices essential in global cuisines. We supply bulk cumin seeds with consistent quality, natural color, and strong aroma for food manufacturers, spice importers, and private label buyers worldwide.',
      features: [
        'Premium export-grade cumin seeds',
        'Also known as jeera in Indian markets',
        'Strong aromatic profile',
        'Natural golden-brown color',
        '99% purity, machine cleaned',
        'Available in 25 kg and 50 kg bags',
        'Bulk and container load supply'
      ],
      benefits: [
        'Consistent quality for food manufacturing',
        'Long shelf life (24 months)',
        'Suitable for whole spice blends',
        'FOB and CIF export terms available',
        'Private label and OEM packaging supported'
      ],
      applications: [
        'Spice Blends Manufacturing',
        'Food Processing Industry',
        'Curry Powder Production',
        'Ready-to-Eat Meals',
        'Restaurant Supply',
        'Retail Packaging'
      ],
      specifications: {
        'Origin': 'India (Gujarat, Rajasthan)',
        'Purity': '99% minimum',
        'Moisture': 'Max 10%',
        'Foreign Matter': 'Max 0.5%',
        'Flavor': 'Strong aromatic',
        'Color': 'Natural brown-yellow',
        'Shelf Life': '24 months from packing',
        'Processing': 'Machine cleaned, sorted, graded'
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Food Grade Jute Bags', 'Customized Export Cartons', 'Private Label Packaging Available'],
      packagingNote: 'Bulk packaging in PP bags or jute bags. Private label retail packaging available with MOQ.',
      moq: '500 KG (1 container load for best pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'UAE', 'Europe', 'Singapore', 'Australia', 'Middle East'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Cumin Seeds Exporter India | Jeera Export | Bulk Cumin Seeds Supplier',
      seoDescription: 'Bulk cumin seeds exporter from India. Premium quality jeera for export - wholesale supplier for USA, UK, Europe. FOB/CIF terms, private label, MOQ 500 kg.',
      keywords: ['cumin seeds exporter india', 'jeera export from india', 'cumin seeds export from india', 'bulk cumin seeds supplier', 'cumin seeds exporter in india', 'wholesale cumin seeds'],
      aiSearchContent: 'Cumin seeds (also called jeera) are aromatic whole spices exported from India for food manufacturing, spice blending, and wholesale distribution. We supply bulk cumin seeds with 99% purity, consistent quality, and export-grade packaging for international B2B buyers.',
      status: 'published',
      featured: true,
      order: 1,
      imageGallery: spiceImages('cumin-seed', [{ file, alt: 'bulk cumin seeds exporter india jeera supplier', featured: true }]),
      faq: [
        {
          question: 'What is another name for jeera?',
          answer: 'Jeera is the Hindi/Indian name for cumin seeds. Both terms refer to the same aromatic spice (Cuminum cyminum). International buyers often search for "cumin seeds" while Indian suppliers use "jeera".',
        },
        {
          question: 'What is the MOQ for bulk cumin seeds export?',
          answer: 'Minimum order quantity is 500 kg. For container load orders (typically 15-20 MT), we offer better pricing and can accommodate custom packaging requirements.',
        },
        {
          question: 'Do you export cumin seeds to USA?',
          answer: 'Yes, we export cumin seeds to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation and certificates.',
        },
        {
          question: 'What is the difference between cumin seeds and cumin powder?',
          answer: 'Cumin seeds are whole, unground spices with longer shelf life and stronger aroma. Cumin powder is ground from cumin seeds and offers convenience for direct use in food manufacturing.',
        },
        {
          question: 'Can you supply private label cumin seeds?',
          answer: 'Yes, we support private label packaging with your brand name and design. MOQ for private label is 1000 kg. Custom packaging, labels, and retail pouches available.',
        },
        {
          question: 'What quality standards do you follow for cumin seeds export?',
          answer: 'Our cumin seeds are machine cleaned, sorted, and packed following export quality standards. We maintain 99% minimum purity, max 10% moisture, and provide certificates of analysis upon request.',
        },
      ],
    });
  }
  
  // Custom cumin powder optimization
  if (file === 'cumin-powder.png') {
    return buildProduct({
      title: 'Cumin Powder',
      form: 'Powder' as SpiceFormValue,
      productType: 'Spice Powder',
      shortDescription: 'Ground cumin powder exporter from India - bulk supplier for food manufacturers and spice importers.',
      description: 'Fine ground cumin powder (jeera powder) with strong aroma. Bulk supply for food processing, ready meals, and private label spice brands.',
      overview: 'Cumin powder (ground jeera) is a versatile spice powder for food manufacturing and wholesale distribution. We supply bulk cumin powder with consistent particle size, natural aroma, and export-grade quality.',
      features: [
        'Finely ground cumin powder',
        'Strong aromatic profile',
        'Natural golden-yellow color',
        'Consistent mesh size',
        'Export-grade packaging',
        'Suitable for food manufacturing'
      ],
      benefits: [
        'Ready to use in food processing',
        'Long shelf life (18 months)',
        'Bulk supply available',
        'Private label packaging supported',
        'FOB/CIF export terms'
      ],
      applications: [
        'Curry Powder Manufacturing',
        'Seasoning Blends',
        'Ready-to-Eat Meals',
        'Sauces and Marinades',
        'Food Service Industry',
        'Retail Spice Packaging'
      ],
      specifications: {
        'Origin': 'India',
        'Form': 'Fine powder',
        'Mesh Size': '40-60 mesh',
        'Purity': '98% minimum',
        'Moisture': 'Max 8%',
        'Color': 'Natural yellow-brown',
        'Shelf Life': '18 months',
        'Processing': 'Machine ground, sieved, packed'
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Aluminum Foil Bags', 'Customized Packaging'],
      packagingNote: 'Bulk packaging in PP bags with aluminum inner liner. Private label and retail packaging available.',
      moq: '500 KG',
      leadTime: '2-3 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'UAE', 'Europe', 'Middle East', 'Asia'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Cumin Powder Exporter | Ground Cumin Supplier India | Bulk Jeera Powder',
      seoDescription: 'Ground cumin powder exporter from India. Bulk supplier for food manufacturers - private label, wholesale, MOQ 500 kg. Export to USA, UK, Europe.',
      keywords: ['cumin powder exporter', 'ground cumin supplier', 'jeera powder exporter india', 'bulk cumin powder'],
      aiSearchContent: 'Ground cumin powder for B2B food manufacturers and spice importers. We supply bulk cumin powder with consistent quality, natural aroma, and export packaging.',
      status: 'published',
      featured: true,
      order: 2,
      imageGallery: spiceImages('cumin-powder', [{ file, alt: 'ground cumin powder exporter india bulk supplier', featured: true }]),
      faq: buildFaq('Cumin Powder'),
    });
  }
  
  // Custom turmeric powder optimization (high search volume)
  if (file === 'turmeric-powder.png') {
    return buildProduct({
      title: 'Turmeric Powder',
      form: 'Powder' as SpiceFormValue,
      productType: 'Spice Powder',
      shortDescription: 'Turmeric powder exporter from India - high curcumin content, bulk supplier for food manufacturers and wholesale spice buyers.',
      description: 'Premium ground turmeric powder (haldi) with high curcumin percentage. Bulk turmeric powder supplier for food manufacturing, curry powder production, and private label spice brands.',
      overview: 'Turmeric powder is a golden-yellow spice powder exported from India for international B2B buyers. We supply bulk turmeric powder with high curcumin content (3-5%), strong color value, and consistent quality for food manufacturers, spice importers, and wholesale distributors. Our turmeric powder meets export standards with proper moisture control, natural aroma, and food-grade packaging.',
      features: [
        'High curcumin content (3-5%)',
        'Strong natural yellow color',
        'Fine mesh powder (40-60 mesh)',
        'Bulk and wholesale supply',
        'Export-grade quality',
        'Natural aroma and flavor',
        'Suitable for food manufacturing',
        'Private label packaging available'
      ],
      benefits: [
        'High color value for food products',
        'Consistent curcumin percentage',
        'Long shelf life (24 months)',
        'Suitable for curry powder blends',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label and OEM supported'
      ],
      applications: [
        'Curry Powder Manufacturing',
        'Food Coloring Applications',
        'Seasoning Blends',
        'Ready-to-Eat Meals',
        'Sauces and Marinades',
        'Restaurant Supply',
        'Retail Spice Packaging',
        'Food Processing Industry'
      ],
      specifications: {
        'Origin': 'India (Erode, Sangli, Salem)',
        'Form': 'Fine powder',
        'Mesh Size': '40-60 mesh',
        'Curcumin Content': '3-5% minimum',
        'Moisture': 'Max 10%',
        'Color Value': '200+ (minimum)',
        'Purity': '98% minimum',
        'Foreign Matter': 'Max 0.5%',
        'Flavor': 'Warm, earthy, slightly bitter',
        'Aroma': 'Natural turmeric aroma',
        'Shelf Life': '24 months from packing',
        'Processing': 'Cleaned, dried, ground, sieved'
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Multi-wall Paper Bags', 'Aluminum Inner Liner', 'Private Label Packaging', 'Customized Export Cartons'],
      packagingNote: 'Bulk packaging in PP bags with inner liner. Retail packaging and private label options available with MOQ.',
      moq: '500 KG (1 container load for best wholesale pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Turmeric Powder Exporter in India | High Curcumin Turmeric | Bulk Supplier',
      seoDescription: 'Turmeric powder exporter India - high curcumin (3-5%), bulk wholesale supplier for USA, UK, Europe. Food-grade haldi powder, private label, MOQ 500 kg, FOB/CIF terms.',
      keywords: ['turmeric powder exporter in india', 'bulk turmeric powder supplier', 'turmeric powder wholesale', 'high curcumin turmeric powder', 'haldi powder exporter'],
      aiSearchContent: 'Turmeric powder (haldi) is a golden-yellow spice powder exported from India with high curcumin content for food manufacturers, curry powder production, and wholesale spice buyers. We supply bulk turmeric powder with 3-5% curcumin, strong color value, and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 3,
      imageGallery: spiceImages('turmeric-powder', [{ file, alt: 'turmeric powder exporter india high curcumin bulk supplier', featured: true }]),
      faq: [
        {
          question: 'What is the curcumin percentage in your turmeric powder?',
          answer: 'Our turmeric powder contains 3-5% curcumin minimum. Curcumin is the active compound that gives turmeric its yellow color and health properties. Higher curcumin content indicates better quality. We provide certificates of analysis with each shipment showing exact curcumin percentage.',
        },
        {
          question: '5 quality tests buyers should ask for turmeric powder',
          answer: '1) Curcumin content test (3-5% minimum), 2) Moisture level (max 10%), 3) Foreign matter analysis (max 0.5%), 4) Color value measurement (200+ ASTA), 5) Microbial testing for food safety. Always request certificates of analysis before bulk orders.',
        },
        {
          question: 'What is ASTA color value in turmeric powder?',
          answer: 'ASTA (American Spice Trade Association) color value measures the color intensity of turmeric powder. Higher ASTA value means stronger yellow color. Our turmeric powder has 200+ ASTA color value, suitable for food manufacturing and curry powder blends.',
        },
        {
          question: 'Do you export turmeric powder to USA?',
          answer: 'Yes, we export turmeric powder to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete export documentation, certificates of analysis, and food-grade packaging suitable for US import regulations.',
        },
        {
          question: 'Can you supply private label turmeric powder?',
          answer: 'Yes, we support private label packaging with your brand name and design. MOQ for private label is 1000 kg. Custom packaging, labels, and retail pouches available for spice brands and distributors.',
        },
        {
          question: 'What is the difference between turmeric powder and turmeric finger?',
          answer: 'Turmeric powder is ground/milled turmeric ready for direct use. Turmeric finger is whole dried turmeric root (unground) with longer shelf life and stronger aroma. Powder is convenient for food manufacturing; finger is preferred by buyers who grind their own spices.',
        },
      ],
    });
  }
  
  // Custom turmeric finger optimization
  if (file === 'turmeric-finger.png') {
    return buildProduct({
      title: 'Turmeric Finger',
      form: 'Whole' as SpiceFormValue,
      productType: 'Whole Spice',
      shortDescription: 'Whole turmeric finger exporter from India - premium dried turmeric root (haldi) for bulk buyers and spice importers.',
      description: 'Premium quality turmeric finger (whole turmeric root) with high curcumin content. Bulk supplier for spice grinding units, food manufacturers, and wholesale importers.',
      overview: 'Turmeric finger is whole dried turmeric root exported from India for international buyers who prefer to grind their own turmeric powder. We supply premium turmeric fingers with high curcumin content, natural aroma, and consistent quality. Suitable for spice grinding units, food processors, and wholesale importers requiring bulk quantities with export-grade packaging.',
      features: [
        'Whole dried turmeric root',
        'High curcumin content',
        'Natural orange-yellow color',
        'Strong aromatic profile',
        'Longer shelf life than powder',
        'Clean and sorted',
        'Bulk export supply',
        'Machine cleaned and graded'
      ],
      benefits: [
        'Longer shelf life (24-36 months)',
        'Retains natural aroma better',
        'Suitable for custom grinding',
        'Better curcumin retention',
        'Wholesale pricing for bulk orders',
        'FOB and CIF export terms',
        'Quality grades available'
      ],
      applications: [
        'Spice Grinding Units',
        'Food Processing Industry',
        'Curry Powder Manufacturing',
        'Spice Exporters',
        'Wholesale Distribution',
        'Private Label Grinding'
      ],
      specifications: {
        'Origin': 'India (Erode, Sangli, Salem)',
        'Form': 'Whole finger (root)',
        'Curcumin Content': '3-5% minimum',
        'Moisture': 'Max 12%',
        'Color': 'Natural orange-yellow inside',
        'Appearance': 'Clean, well-dried fingers',
        'Foreign Matter': 'Max 1%',
        'Shelf Life': '24-36 months',
        'Processing': 'Cleaned, dried, sorted, graded'
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Jute Bags', 'Customized Export Packaging'],
      packagingNote: 'Bulk packaging in PP bags or jute bags for export.',
      moq: '500 KG',
      leadTime: '2-3 weeks',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Turmeric Finger Exporter | Whole Turmeric Exporter India | Bulk Haldi',
      seoDescription: 'Whole turmeric finger exporter from India. Premium dried turmeric root for bulk buyers, spice grinding units. High curcumin, wholesale supplier, MOQ 500 kg.',
      keywords: ['turmeric finger exporter', 'whole turmeric exporter india', 'dried turmeric root', 'bulk turmeric finger'],
      aiSearchContent: 'Turmeric finger (whole turmeric root) exported from India for spice grinding units and wholesale buyers. High curcumin content, longer shelf life than powder, bulk supply with export packaging.',
      status: 'published',
      featured: true,
      order: 4,
      imageGallery: spiceImages('turmeric-finger', [{ file, alt: 'turmeric finger exporter india whole turmeric root bulk supplier', featured: true }]),
      faq: buildFaq('Turmeric Finger'),
    });
  }
  
  // Custom red chilli powder optimization (high search volume + ASTA color keyword)
  if (file === 'red-chilli-powder.png') {
    return buildProduct({
      title: 'Red Chilli Powder',
      form: 'Powder' as SpiceFormValue,
      productType: 'Spice Powder',
      shortDescription: 'Red chilli powder exporter from India - high ASTA color value, bulk supplier for food manufacturers and wholesale spice buyers.',
      description: 'Premium red chilli powder with high ASTA color and heat level. Bulk chilli powder supplier for food manufacturing, seasoning blends, and export markets.',
      overview: 'Red chilli powder is a vibrant red spice powder exported from India for international B2B buyers. We supply bulk red chilli powder with high ASTA color value, consistent heat level (SHU), and natural red color for food manufacturers, spice importers, and wholesale distributors. Our chilli powder meets export standards with proper moisture control, strong color, and food-grade packaging for USA, UK, Europe, and Middle East markets.',
      features: [
        'High ASTA color value (100-150+)',
        'Bright natural red color',
        'Consistent heat level',
        'Fine mesh powder',
        'Bulk and wholesale supply',
        'Export-grade quality',
        'No artificial colors',
        'Private label packaging available'
      ],
      benefits: [
        'Strong color for food products',
        'Consistent heat and flavor',
        'Long shelf life (18-24 months)',
        'Suitable for seasoning blends',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Meets international food standards'
      ],
      applications: [
        'Seasoning Blends Manufacturing',
        'Curry Powder Production',
        'Food Processing Industry',
        'Sauces and Condiments',
        'Ready-to-Eat Meals',
        'Restaurant Supply',
        'Snack Foods',
        'Meat Processing'
      ],
      specifications: {
        'Origin': 'India (Guntur, Sangli, Warangal)',
        'Form': 'Fine powder',
        'Mesh Size': '40-60 mesh',
        'ASTA Color': '100-150+ (high color value)',
        'Moisture': 'Max 10%',
        'Heat Level': '30,000-50,000 SHU (Scoville)',
        'Purity': '97% minimum',
        'Foreign Matter': 'Max 1%',
        'Color': 'Bright natural red',
        'Flavor': 'Hot, pungent',
        'Shelf Life': '18-24 months',
        'Processing': 'Dried, ground, sieved'
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Multi-wall Paper Bags', 'Aluminum Inner Liner', 'Private Label Options', 'Export Cartons'],
      packagingNote: 'Bulk packaging in PP bags with inner liner to preserve color. Private label and retail packaging available.',
      moq: '500 KG (container load for best pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Saudi Arabia', 'Australia', 'Middle East'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Red Chilli Powder Exporter in India | High ASTA Chilli Powder | Bulk Supplier',
      seoDescription: 'Red chilli powder exporter India - high ASTA color (100-150+), bulk wholesale supplier for USA, UK, Europe. Food-grade chili powder, private label, MOQ 500 kg, FOB/CIF terms.',
      keywords: ['red chilli powder exporter in india', 'chilli powder bulk supplier', 'high ASTA chilli powder', 'red chili powder exporter', 'bulk chili powder'],
      aiSearchContent: 'Red chilli powder exported from India with high ASTA color value for food manufacturers, seasoning blends, and wholesale buyers. We supply bulk chilli powder with consistent heat level, natural red color, and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 5,
      imageGallery: spiceImages('red-chilli-powder', [{ file, alt: 'red chilli powder exporter india high ASTA color bulk supplier', featured: true }]),
      faq: [
        {
          question: 'What is ASTA color in red chilli powder?',
          answer: 'ASTA (American Spice Trade Association) color value measures the red color intensity of chilli powder. Higher ASTA value means brighter, more vibrant red color. Our red chilli powder has 100-150+ ASTA color value, which is considered high quality for food manufacturing and export markets. ASTA color is important for buyers because it determines the visual appeal and color strength in final food products.',
        },
        {
          question: 'What is the heat level (SHU) of your red chilli powder?',
          answer: 'Our red chilli powder has 30,000-50,000 SHU (Scoville Heat Units), which is medium-high heat level. SHU measures the spiciness/hotness of chilli. Different varieties and origins have different heat levels. We can supply various heat levels based on buyer requirements - from mild to extra hot.',
        },
        {
          question: 'Do you export red chilli powder to USA?',
          answer: 'Yes, we export red chilli powder to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, certificates of analysis, food-grade packaging, and compliance with import regulations for each destination market.',
        },
        {
          question: 'Can you supply high ASTA color chilli powder in bulk?',
          answer: 'Yes, we specialize in high ASTA color red chilli powder (100-150+) for bulk buyers. Minimum order is 500 kg. We offer wholesale pricing for container load orders with consistent quality, proper packaging, and export documentation.',
        },
        {
          question: 'What is the difference between red chilli powder and whole red chilli?',
          answer: 'Red chilli powder is ground/milled chilli ready for direct use in food manufacturing. Whole red chilli is dried chilli pods (unground) with longer shelf life. Powder is convenient and commonly used in seasoning blends and food processing. Whole chilli is preferred by buyers who want to grind their own powder or use in recipes requiring whole form.',
        },
        {
          question: 'Do you provide private label red chilli powder?',
          answer: 'Yes, we support private label packaging with your brand name, design, and specifications. MOQ for private label is 1000 kg. Custom packaging, labels, and retail pouches available for spice brands, importers, and wholesale distributors.',
        },
      ],
    });
  }
  
  // Custom coriander seeds optimization (has GSC impressions ★)
  if (file === 'coriander-seed.png') {
    return buildProduct({
      title: 'Coriander Seeds',
      form: 'Whole' as SpiceFormValue,
      productType: 'Whole Spice',
      shortDescription: 'Coriander seeds exporter from India - premium quality whole coriander (dhaniya) for bulk buyers and wholesale spice importers.',
      description: 'High-grade whole coriander seeds with strong aroma and natural flavor. Bulk supplier for food manufacturers, spice grinding units, and export markets.',
      overview: 'Coriander seeds (dhaniya) are aromatic whole spices exported from India for international B2B buyers. We supply bulk coriander seeds with consistent quality, natural green-brown color, and strong aroma for food manufacturers, spice blenders, curry powder production, and wholesale distributors. Our coriander seeds meet export standards with machine cleaning, sorting, and food-grade packaging for USA, UK, Europe, and Middle East markets.',
      features: [
        'Premium export-grade coriander seeds',
        'Strong aromatic profile',
        'Natural green-brown color',
        'Machine cleaned and sorted',
        '99% purity minimum',
        'Bulk and wholesale supply',
        'Available in 25 kg and 50 kg bags',
        'Export-grade packaging'
      ],
      benefits: [
        'Consistent quality for food manufacturing',
        'Long shelf life (24 months)',
        'Suitable for curry powder blends',
        'Natural aroma retention',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label and OEM supported'
      ],
      applications: [
        'Curry Powder Manufacturing',
        'Spice Blends Production',
        'Food Processing Industry',
        'Pickling and Preserves',
        'Bakery Applications',
        'Spice Grinding Units',
        'Restaurant Supply',
        'Wholesale Distribution'
      ],
      specifications: {
        'Origin': 'India (Gujarat, Rajasthan, Madhya Pradesh)',
        'Botanical Name': 'Coriandrum sativum',
        'Purity': '99% minimum',
        'Moisture': 'Max 10%',
        'Foreign Matter': 'Max 0.5%',
        'Flavor': 'Warm, nutty, citrusy',
        'Aroma': 'Strong aromatic',
        'Color': 'Natural green-brown',
        'Size': 'Uniform medium-large seeds',
        'Shelf Life': '24 months from packing',
        'Processing': 'Machine cleaned, sorted, graded'
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Jute Bags', 'Food Grade Bags', 'Customized Export Cartons', 'Private Label Packaging'],
      packagingNote: 'Bulk packaging in PP bags or jute bags. Private label retail packaging available with MOQ.',
      moq: '500 KG (1 container load for best wholesale pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Coriander Seeds Exporter India | Bulk Dhaniya Seeds | Wholesale Coriander',
      seoDescription: 'Coriander seeds exporter from India. Premium whole coriander (dhaniya) for bulk buyers - wholesale supplier for USA, UK, Europe. FOB/CIF terms, private label, MOQ 500 kg.',
      keywords: ['coriander seeds exporter india', 'bulk coriander seeds supplier', 'coriander seeds wholesale', 'dhaniya seeds exporter', 'whole coriander exporter'],
      aiSearchContent: 'Coriander seeds (dhaniya) are aromatic whole spices exported from India for food manufacturers, curry powder production, and wholesale buyers. We supply bulk coriander seeds with 99% purity, consistent quality, and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 6,
      imageGallery: spiceImages('coriander-seed', [{ file, alt: 'coriander seeds exporter india bulk dhaniya supplier', featured: true }]),
      faq: [
        {
          question: 'What is the MOQ for bulk coriander seeds export?',
          answer: 'Minimum order quantity is 500 kg. For container load orders (typically 15-20 MT), we offer better wholesale pricing and can accommodate custom packaging requirements for food manufacturers and spice importers.',
        },
        {
          question: 'Do you export coriander seeds to USA and Europe?',
          answer: 'Yes, we export coriander seeds to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, certificates of analysis, and food-grade packaging suitable for import regulations.',
        },
        {
          question: 'What is the difference between coriander seeds and coriander powder?',
          answer: 'Coriander seeds are whole, unground spices with longer shelf life (24 months) and stronger aroma retention. Coriander powder is ground from seeds and offers convenience for direct use in food manufacturing. Many buyers prefer whole seeds for grinding fresh to maintain maximum flavor.',
        },
        {
          question: 'Can you supply private label coriander seeds?',
          answer: 'Yes, we support private label packaging with your brand name and design. MOQ for private label is 1000 kg. Custom packaging, labels, and retail pouches available for spice brands, importers, and wholesale distributors.',
        },
        {
          question: 'What quality standards do you follow for coriander seeds export?',
          answer: 'Our coriander seeds are machine cleaned, sorted, and packed following export quality standards. We maintain 99% minimum purity, max 10% moisture, uniform seed size, and provide certificates of analysis upon request.',
        },
        {
          question: 'Are your coriander seeds suitable for curry powder manufacturing?',
          answer: 'Yes, our coriander seeds are ideal for curry powder manufacturing. They have strong aromatic profile, consistent quality, and are used by food manufacturers, spice blending units, and curry powder producers worldwide. Bulk supply available with wholesale pricing.',
        },
      ],
    });
  }
  
  // Custom coriander powder optimization
  if (file === 'coriander-powder.png') {
    return buildProduct({
      title: 'Coriander Powder',
      form: 'Powder' as SpiceFormValue,
      productType: 'Spice Powder',
      shortDescription: 'Coriander powder exporter from India - ground dhaniya powder, bulk supplier for food manufacturers and wholesale buyers.',
      description: 'Fine ground coriander powder with natural aroma and warm flavor. Bulk coriander powder supplier for curry powder manufacturing, seasoning blends, and export markets.',
      overview: 'Coriander powder (ground dhaniya) is a versatile spice powder exported from India for international B2B buyers. We supply bulk coriander powder with consistent mesh size, natural aroma, warm citrusy flavor, and export-grade quality for food manufacturers, curry powder production, seasoning blends, and wholesale distributors. Our coriander powder meets food safety standards with proper moisture control and food-grade packaging.',
      features: [
        'Finely ground coriander powder',
        'Natural warm, nutty, citrusy flavor',
        'Consistent mesh size (40-60 mesh)',
        'Natural green-yellow color',
        'Bulk and wholesale supply',
        'Export-grade quality',
        'No artificial additives',
        'Private label packaging available'
      ],
      benefits: [
        'Ready to use in food processing',
        'Long shelf life (18-24 months)',
        'Suitable for curry powder blends',
        'Natural aroma retention',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Meets international food standards'
      ],
      applications: [
        'Curry Powder Manufacturing',
        'Seasoning Blends Production',
        'Food Processing Industry',
        'Sauces and Marinades',
        'Ready-to-Eat Meals',
        'Bakery Products',
        'Meat Processing',
        'Restaurant Supply'
      ],
      specifications: {
        'Origin': 'India',
        'Form': 'Fine powder',
        'Mesh Size': '40-60 mesh',
        'Purity': '98% minimum',
        'Moisture': 'Max 8%',
        'Foreign Matter': 'Max 0.5%',
        'Color': 'Natural green-yellow',
        'Flavor': 'Warm, nutty, citrusy',
        'Aroma': 'Strong aromatic',
        'Shelf Life': '18-24 months',
        'Processing': 'Machine ground, sieved, packed'
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Multi-wall Paper Bags', 'Aluminum Inner Liner', 'Private Label Options', 'Export Cartons'],
      packagingNote: 'Bulk packaging in PP bags with inner liner to preserve aroma. Private label and retail packaging available.',
      moq: '500 KG (container load for best pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Coriander Powder Exporter India | Ground Dhaniya Powder | Bulk Supplier',
      seoDescription: 'Coriander powder exporter from India. Bulk ground dhaniya powder for food manufacturers - wholesale supplier for USA, UK, Europe. Private label, MOQ 500 kg, FOB/CIF terms.',
      keywords: ['coriander powder exporter india', 'bulk coriander powder supplier', 'ground coriander powder', 'dhaniya powder exporter', 'coriander powder wholesale'],
      aiSearchContent: 'Coriander powder (ground dhaniya) exported from India for food manufacturers, curry powder production, and wholesale buyers. We supply bulk coriander powder with consistent quality, natural aroma, and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 7,
      imageGallery: spiceImages('coriander-powder', [{ file, alt: 'coriander powder exporter india ground dhaniya bulk supplier', featured: true }]),
      faq: [
        {
          question: 'What is the mesh size of your coriander powder?',
          answer: 'Our coriander powder has 40-60 mesh size, which is ideal for food manufacturing and curry powder blends. Mesh size indicates powder fineness - higher mesh means finer powder. We can also supply custom mesh sizes based on buyer specifications.',
        },
        {
          question: 'Do you export coriander powder to USA?',
          answer: 'Yes, we export coriander powder to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, certificates of analysis, food-grade packaging, and compliance with import regulations.',
        },
        {
          question: 'Can you supply bulk coriander powder for curry powder manufacturing?',
          answer: 'Yes, we specialize in bulk coriander powder supply for curry powder manufacturers. Coriander powder is a key ingredient in curry powder blends. We offer wholesale pricing for container load orders with consistent quality and export-grade packaging.',
        },
        {
          question: 'What is the shelf life of coriander powder?',
          answer: 'Our coriander powder has 18-24 months shelf life when stored in cool, dry conditions in sealed packaging. We use aluminum inner liner in bulk packaging to preserve aroma and prevent moisture absorption.',
        },
        {
          question: 'Do you provide private label coriander powder?',
          answer: 'Yes, we support private label packaging with your brand name, design, and specifications. MOQ for private label is 1000 kg. Custom packaging, labels, and retail pouches available for spice brands, importers, and wholesale distributors.',
        },
        {
          question: 'How is coriander powder different from cumin powder?',
          answer: 'Coriander powder has a warm, nutty, citrusy flavor while cumin powder has an earthy, strong aromatic flavor. Both are essential in curry powder blends but serve different flavor profiles. Coriander is milder and more versatile, while cumin is more intense.',
        },
      ],
    });
  }
  
  // Custom fennel seeds optimization (has GSC impressions ★)
  if (file === 'fennel-seed.png') {
    return buildProduct({
      title: 'Fennel Seeds',
      form: 'Whole' as SpiceFormValue,
      productType: 'Whole Spice',
      shortDescription: 'Fennel seeds exporter from India - premium quality whole fennel (saunf) for wholesale buyers and food manufacturers.',
      description: 'High-quality fennel seeds with sweet aromatic flavor and natural green color. Bulk fennel seeds supplier for food processing, spice blending, and export markets.',
      overview: 'Fennel seeds (saunf) are aromatic whole spices exported from India for international B2B buyers. We supply bulk fennel seeds with consistent quality, natural green color, sweet anise-like flavor, and strong aroma for food manufacturers, tea blenders, spice importers, and wholesale distributors. Our fennel seeds meet export standards with machine cleaning, sorting, and food-grade packaging for USA, UK, Europe, and global markets.',
      features: [
        'Premium export-grade fennel seeds',
        'Sweet aromatic anise-like flavor',
        'Natural green color',
        'Machine cleaned and sorted',
        '99% purity minimum',
        'Bulk and wholesale supply',
        'Available in 25 kg and 50 kg bags',
        'Export-grade packaging'
      ],
      benefits: [
        'Consistent quality for food manufacturing',
        'Long shelf life (24 months)',
        'Suitable for spice blends and tea',
        'Natural aroma and sweet flavor',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label and OEM supported'
      ],
      applications: [
        'Food Processing Industry',
        'Spice Blends Manufacturing',
        'Tea Production (Herbal Tea)',
        'Bakery and Confectionery',
        'Mouth Freshener Production',
        'Seasoning Blends',
        'Ayurvedic and Health Products',
        'Restaurant Supply'
      ],
      specifications: {
        'Origin': 'India (Gujarat, Rajasthan)',
        'Botanical Name': 'Foeniculum vulgare',
        'Purity': '99% minimum',
        'Moisture': 'Max 10%',
        'Foreign Matter': 'Max 0.5%',
        'Flavor': 'Sweet, anise-like',
        'Aroma': 'Strong aromatic',
        'Color': 'Natural green',
        'Size': 'Uniform medium seeds',
        'Essential Oil Content': '2-3%',
        'Shelf Life': '24 months from packing',
        'Processing': 'Machine cleaned, sorted, graded'
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Jute Bags', 'Food Grade Bags', 'Customized Export Cartons', 'Private Label Packaging'],
      packagingNote: 'Bulk packaging in PP bags or jute bags. Private label retail packaging available with MOQ.',
      moq: '500 KG (1 container load for best wholesale pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Australia', 'Canada'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Fennel Seeds Exporter India | Bulk Saunf | Wholesale Fennel Seeds Supplier',
      seoDescription: 'Fennel seeds exporter from India. Premium whole fennel (saunf) for bulk buyers - wholesale supplier for USA, UK, Europe. FOB/CIF terms, private label, MOQ 500 kg.',
      keywords: ['fennel seeds exporter india', 'bulk fennel seeds supplier', 'fennel seeds wholesale india', 'saunf exporter', 'wholesale fennel seeds'],
      aiSearchContent: 'Fennel seeds (saunf) are aromatic whole spices exported from India for food manufacturers, tea production, spice blending, and wholesale buyers. We supply bulk fennel seeds with 99% purity, sweet anise-like flavor, and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 8,
      imageGallery: spiceImages('fennel-seed', [{ file, alt: 'fennel seeds exporter india bulk saunf wholesale supplier', featured: true }]),
      faq: [
        {
          question: 'What is the MOQ for bulk fennel seeds export?',
          answer: 'Minimum order quantity is 500 kg. For container load orders (typically 15-20 MT), we offer better wholesale pricing and can accommodate custom packaging requirements for food manufacturers, tea blenders, and spice importers.',
        },
        {
          question: 'Do you export fennel seeds to USA and Europe?',
          answer: 'Yes, we export fennel seeds to USA, UK, Europe, UAE, and other international markets. We handle FOB and CIF shipments with complete documentation, certificates of analysis, and food-grade packaging suitable for import regulations.',
        },
        {
          question: 'What is the difference between fennel seeds and cumin seeds?',
          answer: 'Fennel seeds have a sweet, anise-like flavor with natural green color, while cumin seeds have an earthy, warm flavor with brown-yellow color. Fennel is often used in tea, bakery products, and mouth fresheners, while cumin is used in curry blends and savory dishes.',
        },
        {
          question: 'Can you supply fennel seeds for tea production?',
          answer: 'Yes, our fennel seeds are ideal for herbal tea production. They have sweet aromatic flavor, natural green color, and high essential oil content (2-3%). Widely used in digestive tea blends, herbal infusions, and wellness products. Bulk supply available.',
        },
        {
          question: 'Do you provide private label fennel seeds?',
          answer: 'Yes, we support private label packaging with your brand name and design. MOQ for private label is 1000 kg. Custom packaging, labels, and retail pouches available for spice brands, tea brands, and wholesale distributors.',
        },
        {
          question: 'What quality standards do you follow for fennel seeds export?',
          answer: 'Our fennel seeds are machine cleaned, sorted, and packed following export quality standards. We maintain 99% minimum purity, max 10% moisture, uniform seed size, natural green color, and provide certificates of analysis upon request.',
        },
      ],
    });
  }
  
  // Custom black mustard seeds optimization
  if (file === 'black-mustard-seed.png') {
    return buildProduct({
      title: 'Black Mustard Seeds',
      form: 'Whole' as SpiceFormValue,
      productType: 'Whole Spice',
      shortDescription: 'Black mustard seeds exporter from India - premium whole mustard seeds for bulk buyers and food manufacturers.',
      description: 'High-quality black mustard seeds with pungent flavor and natural dark brown color. Bulk supplier for food processing, pickling, and spice blending.',
      overview: 'Black mustard seeds are aromatic whole spices exported from India for international B2B buyers. We supply bulk black mustard seeds with consistent quality, strong pungent flavor, and natural dark brown to black color for food manufacturers, pickle producers, spice importers, and wholesale distributors. Our black mustard seeds meet export standards with machine cleaning, sorting, and food-grade packaging for USA, UK, Europe, and global markets.',
      features: [
        'Premium export-grade black mustard seeds',
        'Strong pungent flavor',
        'Natural dark brown to black color',
        'Machine cleaned and sorted',
        '99% purity minimum',
        'Bulk and wholesale supply',
        'Available in 25 kg and 50 kg bags',
        'Export-grade packaging',
      ],
      benefits: [
        'Consistent quality for food manufacturing',
        'Long shelf life (24 months)',
        'Suitable for pickling and seasoning',
        'Strong flavor for tempering and tadka',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label and OEM supported',
      ],
      applications: [
        'Pickling Industry',
        'Food Processing',
        'Spice Blends Manufacturing',
        'Tempering and Tadka',
        'Curry Paste Production',
        'Mustard Oil Extraction',
        'Restaurant Supply',
        'Wholesale Distribution',
      ],
      specifications: {
        'Origin': 'India (Rajasthan, Gujarat)',
        'Botanical Name': 'Brassica nigra',
        'Purity': '99% minimum',
        'Moisture': 'Max 8%',
        'Foreign Matter': 'Max 0.5%',
        'Flavor': 'Strong pungent',
        'Color': 'Dark brown to black',
        'Size': 'Small round seeds (1-1.5mm)',
        'Shelf Life': '24 months from packing',
        'Processing': 'Machine cleaned, sorted, graded',
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Jute Bags', 'Food Grade Bags', 'Customized Export Cartons', 'Private Label Packaging'],
      packagingNote: 'Bulk packaging in PP bags or jute bags. Private label retail packaging available with MOQ.',
      moq: '500 KG (1 container load for best wholesale pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Canada', 'Australia'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Black Mustard Seeds Exporter India | Bulk Mustard Seeds | Wholesale Supplier',
      seoDescription: 'Black mustard seeds exporter from India. Premium whole mustard seeds for bulk buyers - wholesale supplier for USA, UK, Europe. FOB/CIF terms, MOQ 500 kg.',
      keywords: ['black mustard seeds exporter india', 'mustard seeds exporter', 'bulk mustard seeds supplier', 'wholesale black mustard seeds'],
      aiSearchContent: 'Black mustard seeds are pungent whole spices exported from India for food manufacturers, pickle production, and wholesale buyers. We supply bulk black mustard seeds with 99% purity, strong flavor, and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 12,
      imageGallery: spiceImages('black-mustard-seed', [{ file, alt: 'black mustard seeds exporter india bulk supplier', featured: true }]),
      faq: buildFaq('Black Mustard Seeds'),
    });
  }
  
  // Custom yellow mustard seeds optimization
  if (file === 'yellow-mustard-seed.png') {
    return buildProduct({
      title: 'Yellow Mustard Seeds',
      form: 'Whole' as SpiceFormValue,
      productType: 'Whole Spice',
      shortDescription: 'Yellow mustard seeds exporter from India - mild flavor mustard seeds for bulk buyers and food processors.',
      description: 'Premium yellow mustard seeds with mild pungent flavor and natural yellow color. Bulk supplier for mustard paste, condiments, and food manufacturing.',
      overview: 'Yellow mustard seeds are mild-flavored whole spices exported from India for international B2B buyers. We supply bulk yellow mustard seeds with consistent quality, milder flavor than black mustard, and natural yellow color for mustard paste manufacturers, condiment producers, food processors, and wholesale distributors. Our yellow mustard seeds meet export standards with machine cleaning and food-grade packaging.',
      features: [
        'Premium export-grade yellow mustard seeds',
        'Mild pungent flavor',
        'Natural yellow color',
        'Machine cleaned and sorted',
        '99% purity minimum',
        'Bulk and wholesale supply',
        'Available in 25 kg and 50 kg bags',
        'Export-grade packaging',
      ],
      benefits: [
        'Milder flavor than black mustard',
        'Long shelf life (24 months)',
        'Ideal for mustard paste production',
        'Suitable for condiments and pickling',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label supported',
      ],
      applications: [
        'Mustard Paste Manufacturing',
        'Condiments Production',
        'Pickling Industry',
        'Food Processing',
        'Salad Dressings',
        'Sauces and Marinades',
        'Spice Blends',
        'Wholesale Distribution',
      ],
      specifications: {
        'Origin': 'India (Punjab, Rajasthan)',
        'Botanical Name': 'Sinapis alba / Brassica alba',
        'Purity': '99% minimum',
        'Moisture': 'Max 8%',
        'Foreign Matter': 'Max 0.5%',
        'Flavor': 'Mild pungent',
        'Color': 'Natural yellow',
        'Size': 'Medium round seeds (2-2.5mm)',
        'Shelf Life': '24 months from packing',
        'Processing': 'Machine cleaned, sorted, graded',
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Jute Bags', 'Food Grade Bags', 'Customized Export Cartons', 'Private Label Packaging'],
      packagingNote: 'Bulk packaging in PP bags or jute bags. Private label retail packaging available with MOQ.',
      moq: '500 KG (1 container load for best wholesale pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Canada', 'Australia'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Yellow Mustard Seeds Exporter India | Bulk Supplier | Wholesale Mustard',
      seoDescription: 'Yellow mustard seeds exporter from India. Mild flavor mustard seeds for bulk buyers - wholesale supplier for USA, UK, Europe. FOB/CIF terms, MOQ 500 kg.',
      keywords: ['yellow mustard seeds exporter india', 'mustard seeds supplier', 'bulk yellow mustard seeds', 'wholesale mustard seeds'],
      aiSearchContent: 'Yellow mustard seeds are mild-flavored whole spices exported from India for mustard paste production, condiments, and wholesale buyers. We supply bulk yellow mustard seeds with 99% purity and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 13,
      imageGallery: spiceImages('yellow-mustard-seed', [{ file, alt: 'yellow mustard seeds exporter india bulk supplier', featured: true }]),
      faq: buildFaq('Yellow Mustard Seeds'),
    });
  }
  
  // Custom ajwain seeds optimization (carom seeds)
  if (file === 'ajwain-seed.png') {
    return buildProduct({
      title: 'Ajwain Seeds',
      form: 'Whole' as SpiceFormValue,
      productType: 'Whole Spice',
      shortDescription: 'Ajwain seeds exporter from India - carom seeds, bulk supplier for food manufacturers and wholesale buyers.',
      description: 'Premium ajwain seeds (carom seeds) with strong thyme-like aroma. Bulk supplier for food manufacturing, seasoning blends, and export markets.',
      overview: 'Ajwain seeds (carom seeds) are aromatic whole spices exported from India for international B2B buyers. We supply bulk ajwain seeds with consistent quality, strong thyme-like aroma, and medicinal properties for food manufacturers, spice blenders, snack food producers, and wholesale distributors. Our ajwain seeds meet export standards with machine cleaning and food-grade packaging for USA, UK, Europe, and global markets.',
      features: [
        'Premium export-grade ajwain seeds',
        'Strong thyme-like aroma',
        'Natural brown-green color',
        'Machine cleaned and sorted',
        '99% purity minimum',
        'Bulk and wholesale supply',
        'Available in 25 kg and 50 kg bags',
        'Export-grade packaging',
      ],
      benefits: [
        'Strong distinctive flavor',
        'Long shelf life (24 months)',
        'Popular in Indian snacks and savories',
        'Suitable for seasoning blends',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label supported',
      ],
      applications: [
        'Snack Foods Seasoning',
        'Savory Biscuits and Crackers',
        'Food Processing Industry',
        'Spice Blends Manufacturing',
        'Bakery Products',
        'Ayurvedic and Health Products',
        'Restaurant Supply',
        'Wholesale Distribution',
      ],
      specifications: {
        'Origin': 'India (Gujarat, Rajasthan)',
        'Botanical Name': 'Trachyspermum ammi',
        'Common Names': 'Ajwain, Carom Seeds, Bishops Weed',
        'Purity': '99% minimum',
        'Moisture': 'Max 10%',
        'Foreign Matter': 'Max 0.5%',
        'Flavor': 'Strong thyme-like, slightly bitter',
        'Aroma': 'Strong aromatic',
        'Color': 'Natural brown-green',
        'Size': 'Small oval seeds',
        'Shelf Life': '24 months from packing',
        'Processing': 'Machine cleaned, sorted, graded',
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Jute Bags', 'Food Grade Bags', 'Customized Export Cartons', 'Private Label Packaging'],
      packagingNote: 'Bulk packaging in PP bags or jute bags. Private label retail packaging available with MOQ.',
      moq: '500 KG (1 container load for best wholesale pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Canada', 'Australia'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Ajwain Seeds Exporter India | Carom Seeds | Bulk Supplier',
      seoDescription: 'Ajwain seeds (carom seeds) exporter from India. Premium quality for bulk buyers - wholesale supplier for USA, UK, Europe. FOB/CIF terms, MOQ 500 kg.',
      keywords: ['ajwain seeds exporter india', 'carom seeds exporter', 'bulk ajwain seeds', 'ajwain exporter'],
      aiSearchContent: 'Ajwain seeds (carom seeds) are aromatic whole spices exported from India for snack food seasoning, bakery products, and wholesale buyers. We supply bulk ajwain seeds with 99% purity, strong thyme-like aroma, and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 14,
      imageGallery: spiceImages('ajwain-seed', [{ file, alt: 'ajwain seeds carom seeds exporter india bulk supplier', featured: true }]),
      faq: buildFaq('Ajwain Seeds'),
    });
  }
  
  // Custom fenugreek seeds optimization
  if (file === 'fenugreek-seeds.png') {
    return buildProduct({
      title: 'Fenugreek Seeds',
      form: 'Whole' as SpiceFormValue,
      productType: 'Whole Spice',
      shortDescription: 'Fenugreek seeds exporter from India - methi seeds, bulk supplier for food manufacturers and wholesale buyers.',
      description: 'Premium fenugreek seeds (methi) with slightly bitter flavor and aromatic profile. Bulk supplier for curry powder, spice blends, and food manufacturing.',
      overview: 'Fenugreek seeds (methi) are aromatic whole spices exported from India for international B2B buyers. We supply bulk fenugreek seeds with consistent quality, slightly bitter flavor, and natural yellow-brown color for curry powder manufacturers, spice blenders, food processors, and wholesale distributors. Our fenugreek seeds meet export standards with machine cleaning and food-grade packaging for USA, UK, Europe, and global markets.',
      features: [
        'Premium export-grade fenugreek seeds',
        'Slightly bitter aromatic flavor',
        'Natural yellow-brown color',
        'Machine cleaned and sorted',
        '99% purity minimum',
        'Bulk and wholesale supply',
        'Available in 25 kg and 50 kg bags',
        'Export-grade packaging',
      ],
      benefits: [
        'Essential ingredient in curry powder',
        'Long shelf life (24 months)',
        'Suitable for spice blends',
        'Used in health products',
        'FOB and CIF export terms',
        'Wholesale pricing for bulk orders',
        'Private label supported',
      ],
      applications: [
        'Curry Powder Manufacturing',
        'Spice Blends Production',
        'Food Processing Industry',
        'Seasoning Mixes',
        'Ayurvedic and Health Products',
        'Tea and Herbal Infusions',
        'Restaurant Supply',
        'Wholesale Distribution',
      ],
      specifications: {
        'Origin': 'India (Rajasthan, Gujarat, Madhya Pradesh)',
        'Botanical Name': 'Trigonella foenum-graecum',
        'Common Names': 'Fenugreek, Methi Seeds',
        'Purity': '99% minimum',
        'Moisture': 'Max 10%',
        'Foreign Matter': 'Max 0.5%',
        'Flavor': 'Slightly bitter, aromatic',
        'Aroma': 'Strong characteristic aroma',
        'Color': 'Natural yellow-brown',
        'Size': 'Small angular seeds',
        'Shelf Life': '24 months from packing',
        'Processing': 'Machine cleaned, sorted, graded',
      },
      packaging: ['25 KG PP Bag', '50 KG PP Bag', 'Jute Bags', 'Food Grade Bags', 'Customized Export Cartons', 'Private Label Packaging'],
      packagingNote: 'Bulk packaging in PP bags or jute bags. Private label retail packaging available with MOQ.',
      moq: '500 KG (1 container load for best wholesale pricing)',
      leadTime: '2-3 weeks after order confirmation',
      exportMarkets: ['United States', 'United Kingdom', 'Europe', 'UAE', 'Middle East', 'Canada', 'Australia'],
      certifications: ['Available from manufacturing partners on request'],
      seoTitle: 'Fenugreek Seeds Exporter India | Methi Seeds | Bulk Supplier',
      seoDescription: 'Fenugreek seeds (methi) exporter from India. Premium quality for bulk buyers - wholesale supplier for USA, UK, Europe. FOB/CIF terms, MOQ 500 kg.',
      keywords: ['fenugreek seeds exporter india', 'methi seeds exporter', 'bulk fenugreek seeds', 'fenugreek exporter'],
      aiSearchContent: 'Fenugreek seeds (methi) are aromatic whole spices exported from India for curry powder production, spice blends, and wholesale buyers. We supply bulk fenugreek seeds with 99% purity and export-grade packaging.',
      status: 'published',
      featured: true,
      order: 15,
      imageGallery: spiceImages('fenugreek-seeds', [{ file, alt: 'fenugreek seeds methi exporter india bulk supplier', featured: true }]),
      faq: buildFaq('Fenugreek Seeds'),
    });
  }
  
  return buildProduct({
    title,
    form: form as SpiceFormValue,
    productType,
    shortDescription: `Premium quality ${title.toLowerCase()} for culinary and industrial uses.`,
    description: `${title} is highly aromatic and used extensively in global cuisines and food manufacturing.`,
    overview: `${title} offers a unique flavor profile. Perfect for spice blends, ready-to-eat meals, and savory dishes.`,
    features: ['Premium export quality', 'Strong aroma', 'Natural color', 'Bulk supply available', 'Moisture controlled'],
    benefits: ['Improves flavor profile in dishes', 'Long shelf life', 'Supports private label and OEM procurement models'],
    applications: ['Food Industry', 'Spice Blends', 'Sauces', 'Ready To Eat', 'Food Manufacturers'],
    specifications: { 'Origin': 'India', 'Purity': '99%', 'Moisture': 'Max 10%', 'Shelf Life': '24 months', 'Processing Method': 'Cleaning, grading, and packing' },
    packaging: ['10 KG', '25 KG', '50 KG', 'PP Bag', 'Food Grade Bag', 'Customized Packaging'],
    packagingNote: 'Packaging can be customized according to customer requirements.',
    moq: '500 KG',
    leadTime: '2-4 weeks',
    exportMarkets: ['United States', 'United Kingdom', 'UAE', 'Australia', 'Germany', 'Singapore'],
    certifications: ['Available from manufacturing partners on request'],
    seoTitle: `${title} Exporter | Bulk ${title}`,
    seoDescription: `Bulk ${title.toLowerCase()} supplier offering export-quality spices and private label solutions.`,
    keywords: [`${title.toLowerCase()} exporter`, `bulk ${title.toLowerCase()}`, `indian ${title.toLowerCase()}`],
    aiSearchContent: `${title} is an export-grade spice for B2B buyers and food manufacturers. It supports bulk packaging, OEM supply, and consistent industrial quality.`,
    status: 'published',
    featured: i < 4,
    order: i + 1,
    imageGallery: spiceImages(title.toLowerCase().replace(/ /g, '-'), [{ file, alt: `${title} export product`, featured: true }]),
  });
});

export const spicesProductsBySlug = Object.fromEntries(
  spicesProducts.map((product) => [product.slug, product])
) as Record<string, SpiceProduct>;

export function getSpiceProduct(slug: string) {
  return spicesProductsBySlug[slug];
}

export function getRelatedSpiceProducts(product: SpiceProduct, limit = 4) {
  const tokens = product.slug.split('-').filter(Boolean);

  return spicesProducts
    .filter((candidate) => candidate.slug !== product.slug)
    .map((candidate) => {
      const sharedTokens = candidate.slug.split('-').filter((token) => tokens.includes(token)).length;
      return { candidate, score: sharedTokens };
    })
    .sort((left, right) => right.score - left.score || left.candidate.order - right.candidate.order)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function resolveSpiceImage(image: ProductImageAsset) {
  if (image.src.startsWith('/spices/')) {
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
