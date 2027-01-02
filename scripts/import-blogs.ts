// Load environment variables first
import { config } from 'dotenv';
import path from 'path';
config({ path: path.resolve(process.cwd(), '.env.local') });

import { db } from '@/db';
import { blogs } from '@/db/schema';
import fs from 'fs';
import matter from 'gray-matter';

interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  publishDate: Date;
  status: 'published';
  featured: boolean;
  featuredImage?: string;
}

async function importBlogs() {
  console.log('🚀 Starting blog import...\n');

  const blogsDir = path.join(process.cwd(), 'public', 'blog');
  const blogFiles = fs.readdirSync(blogsDir).filter(file => file.endsWith('.md'));

  console.log(`📁 Found ${blogFiles.length} markdown files\n`);

  for (const file of blogFiles) {
    try {
      const filePath = path.join(blogsDir, file);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const { data, content } = matter(fileContent);

      const slug = file.replace('.md', '');
      
      // Parse frontmatter
      const blogPost: BlogPost = {
        title: data.title || 'Untitled',
        slug: slug,
        excerpt: data.excerpt || data.description || content.substring(0, 200) + '...',
        content: content,
        author: data.author || 'Glovanta Exim',
        category: data.category || 'Export Guide',
        tags: data.tags || [],
        metaTitle: data.metaTitle || data.title || 'Untitled',
        metaDescription: data.metaDescription || data.description || data.excerpt || '',
        publishDate: data.publishDate ? new Date(data.publishDate) : new Date(),
        status: 'published',
        featured: data.featured || false,
        featuredImage: data.featuredImage || null,
      };

      // Check if blog already exists
      const existing = await db.select().from(blogs).where(eq(blogs.slug, blogPost.slug)).limit(1);

      if (existing.length > 0) {
        console.log(`⚠️  Blog already exists: ${blogPost.title}`);
        console.log(`   Updating: /blog/${blogPost.slug}\n`);
        
        // Update existing blog
        await db.update(blogs)
          .set({
            title: blogPost.title,
            excerpt: blogPost.excerpt,
            content: blogPost.content,
            author: blogPost.author,
            category: blogPost.category,
            tags: blogPost.tags,
            metaTitle: blogPost.metaTitle,
            metaDescription: blogPost.metaDescription,
            publishDate: blogPost.publishDate,
            status: blogPost.status,
            featured: blogPost.featured,
            featuredImage: blogPost.featuredImage,
          })
          .where(eq(blogs.slug, blogPost.slug));
      } else {
        console.log(`✅ Importing: ${blogPost.title}`);
        console.log(`   URL: /blog/${blogPost.slug}`);
        console.log(`   Category: ${blogPost.category}`);
        console.log(`   Tags: ${blogPost.tags.join(', ')}\n`);

        // Insert new blog
        await db.insert(blogs).values({
          title: blogPost.title,
          slug: blogPost.slug,
          excerpt: blogPost.excerpt,
          content: blogPost.content,
          author: blogPost.author,
          category: blogPost.category,
          tags: blogPost.tags,
          metaTitle: blogPost.metaTitle,
          metaDescription: blogPost.metaDescription,
          publishDate: blogPost.publishDate,
          status: blogPost.status,
          featured: blogPost.featured,
          featuredImage: blogPost.featuredImage,
        });
      }
    } catch (error) {
      console.error(`❌ Error importing ${file}:`, error);
    }
  }

  console.log('\n✅ Blog import complete!\n');
  console.log('📊 Summary:');
  const allBlogs = await db.select().from(blogs);
  console.log(`   Total blogs in database: ${allBlogs.length}`);
  console.log(`   Published blogs: ${allBlogs.filter(b => b.status === 'published').length}`);
  console.log('\n🌐 View blogs at: /blog\n');
}

// Import eq function
import { eq } from 'drizzle-orm';

// Run import
importBlogs()
  .then(() => {
    console.log('✨ Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Import failed:', error);
    process.exit(1);
  });
