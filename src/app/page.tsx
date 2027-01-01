import PremiumHome from '@/components/home/PremiumHome';
import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/constants';
import { 
  getOrganizationSchema, 
  getWebsiteSchema, 
  getWebPageSchema,
  getFAQPageSchema 
} from '@/lib/structured-data';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.glovantaexim.com';

export const metadata: Metadata = {
  title: 'Indian Spices, Dehydrated Products and Home Textiles Exporter | Glovanta Exim',
  description: 'Bulk spices exporter India, dehydrated onion and garlic exporter, home and hotel textiles supplier. Private label, wholesale MOQ, samples and CoA. Export from Surat to USA, UK, Europe, Middle East.',
  keywords: 'indian spices exporter, spices exporter in india, dehydrated onion exporter india, home textiles exporter india, bulk spices exporter india, indian spice supplier, export company in surat, private label spices india, bulk indian spices supplier',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Indian Spices, Dehydrated Products and Home Textiles Exporter | Glovanta Exim',
    description: 'Bulk spices exporter India, dehydrated onion and garlic exporter, home and hotel textiles supplier. Private label, wholesale MOQ, samples and CoA. Export from Surat to USA, UK, Europe, Middle East.',
    type: 'website',
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/logo.png`,
        width: 250,
        height: 60,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indian Spices, Dehydrated Products and Home Textiles Exporter | Glovanta Exim',
    description: 'Bulk spices exporter India, dehydrated onion and garlic exporter, home and hotel textiles supplier. Private label, wholesale MOQ, samples and CoA. Export from Surat to USA, UK, Europe, Middle East.',
  },
};

export default function HomePage() {
  const organizationSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();
  const webpageSchema = getWebPageSchema({
    url: SITE_URL,
    name: 'Indian Spices, Dehydrated Onion & Garlic and Home Textiles Exporter from Surat | Glovanta Exim',
    description: 'Glovanta Exim exports Indian spices, dehydrated onion, garlic and ginger, and home & hotel textiles from Surat, India. Bulk supply, private label, samples and CoA available.',
  });

  const faqSchema = getFAQPageSchema([
    {
      question: 'What Products Does Glovanta Exim Export?',
      answer: 'We supply three main categories: Indian spices (turmeric, cumin, coriander, chilli, and more), dehydrated vegetables and ingredients (onion, garlic, tomato, herbal items), and home textiles (bed linens, towels, table linens for hospitality and residential use).',
    },
    {
      question: 'How Can International Buyers Submit an Inquiry?',
      answer: 'International buyers can submit inquiries through our contact form, WhatsApp, or email. We respond within 24 hours with details, pricing, MOQ, packaging options, and shipping information tailored to your requirements.',
    },
    {
      question: 'What Packaging Options Are Available?',
      answer: 'We offer flexible options including bulk bags, retail pouches, custom labeling, and private branding. Specifications can be tailored to meet your market requirements and import regulations.',
    },
    {
      question: 'Which Countries Does Glovanta Exim Ship To?',
      answer: 'We are an Indian spices exporter, dehydrated products supplier and home textiles exporter serving international buyers worldwide. Primary export markets include USA, UK, Europe, Middle East (UAE, Saudi Arabia), and Asia-Pacific. Our export company in Surat handles all documentation, customs clearance, FOB and CIF shipments for smooth international deliveries.',
    },
    {
      question: 'What Is the Minimum Order Quantity?',
      answer: 'Minimum order quantities vary by category and packaging type. We work with both small importers and large-scale buyers. Contact us with your specific requirements for accurate MOQ information.',
    },
    {
      question: 'Does Glovanta Provide Product Samples?',
      answer: 'Yes, we provide samples for evaluation before bulk orders. Sample costs and shipping charges apply. This ensures you can verify our quality meets your standards before committing to larger shipments.',
    },
  ]);

  return (
    <>
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} 
      />
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} 
      />
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }} 
      />
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} 
      />
      <PremiumHome />
    </>
  );
}
