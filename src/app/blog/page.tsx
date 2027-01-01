import { Metadata } from 'next';
import { getCollectionPageSchema, getBreadcrumbSchema } from '@/lib/structured-data';
import { db } from '@/db';
import { blogs } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';
import BlogClientView from '@/components/blog/BlogClientView';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.glovantaexim.com';

// Revalidate this page every 60 seconds to fetch fresh blog posts
export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Blog - Export Insights & Industry News',
  description: 'Read the latest insights on export business, industry trends, product guides, and tips for international trade.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: 'Blog - Export Insights & Industry News | Glovanta Exim',
    description: 'Read the latest insights on export business, industry trends, product guides, and tips for international trade.',
    type: 'website',
    url: `${SITE_URL}/blog`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - Export Insights & Industry News | Glovanta Exim',
    description: 'Read the latest insights on export business, industry trends, product guides, and tips for international trade.',
  },
};

async function getBlogPosts() {
  try {
    const publishedBlogs = await db
      .select()
      .from(blogs)
      .where(eq(blogs.status, 'published'))
      .orderBy(desc(blogs.publishDate));
    
    return publishedBlogs;
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
}

export default async function BlogPage() {
  const blogPosts = await getBlogPosts();
  
  const collectionPageSchema = getCollectionPageSchema({
    url: `${SITE_URL}/blog`,
    name: 'Blog - Export Insights & Industry News',
    description: 'Read the latest insights on export business, industry trends, product guides, and tips for international trade.',
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Blog', url: `${SITE_URL}/blog` },
  ]);

  return (
    <>
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }} 
      />
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} 
      />
      <BlogClientView blogPosts={blogPosts} />
    </>
  );
}
