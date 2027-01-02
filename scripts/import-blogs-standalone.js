// Standalone blog import script (no TypeScript, no aliases)
require('dotenv').config({ path: '.env.local' });

const { drizzle } = require('drizzle-orm/neon-serverless');
const { neonConfig, Pool } = require('@neondatabase/serverless');
const { eq } = require('drizzle-orm');
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

// Disable connection pooling for scripts
neonConfig.fetchConnectionCache = true;

// Database connection
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

// Define blogs table schema inline
const { pgTable, serial, text, timestamp, json } = require('drizzle-orm/pg-core');

const blogs = pgTable('blogs', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  excerpt: text('excerpt'),
  content: text('content').notNull(),
  author: text('author').notNull(),
  category: text('category'),
  tags: json('tags'),
  seoTitle: text('seo_title'),
  metaDescription: text('meta_description'),
  publishDate: timestamp('publish_date').notNull(),
  status: text('status').notNull(),
  featuredImage: text('featured_image'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

async function importBlogs() {
  console.log('🚀 Starting blog import...\n');

  const blogsDir = path.join(process.cwd(), 'public', 'blog');
  const blogFiles = fs.readdirSync(blogsDir).filter(file => file.endsWith('.md'));

  console.log(`📁 Found ${blogFiles.length} markdown files\n`);

  let imported = 0;
  let updated = 0;

  for (const file of blogFiles) {
    try {
      const filePath = path.join(blogsDir, file);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const { data, content } = matter(fileContent);

      const slug = file.replace('.md', '');
      
      // Parse frontmatter with fallbacks
      const blogPost = {
        title: data.title || slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        slug: slug,
        excerpt: data.excerpt || data.description || content.substring(0, 200).replace(/[#*]/g, '').trim() + '...',
        content: content,
        author: data.author || 'Glovanta Exim',
        category: data.category || 'Export Guide',
        tags: Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : ['export', 'guide']),
        seoTitle: data.seoTitle || data.metaTitle || data.title || slug.split('-').join(' '),
        metaDescription: data.metaDescription || data.description || data.excerpt || content.substring(0, 150).replace(/[#*]/g, '').trim(),
        publishDate: data.publishDate ? new Date(data.publishDate) : new Date(),
        status: 'published',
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
            seoTitle: blogPost.seoTitle,
            metaDescription: blogPost.metaDescription,
            publishDate: blogPost.publishDate,
            status: blogPost.status,
            featuredImage: blogPost.featuredImage || existing[0].featuredImage,
            updatedAt: new Date(),
          })
          .where(eq(blogs.slug, blogPost.slug));
        
        updated++;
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
          seoTitle: blogPost.seoTitle,
          metaDescription: blogPost.metaDescription,
          publishDate: blogPost.publishDate,
          status: blogPost.status,
          featuredImage: blogPost.featuredImage,
        });
        
        imported++;
      }
    } catch (error) {
      console.error(`❌ Error importing ${file}:`, error.message);
    }
  }

  console.log('\n✅ Blog import complete!\n');
  console.log('📊 Summary:');
  console.log(`   New blogs imported: ${imported}`);
  console.log(`   Blogs updated: ${updated}`);
  
  const allBlogs = await db.select().from(blogs);
  console.log(`   Total blogs in database: ${allBlogs.length}`);
  console.log(`   Published blogs: ${allBlogs.filter(b => b.status === 'published').length}`);
  console.log('\n🌐 View blogs at: http://localhost:3000/blog\n');
  
  await pool.end();
}

// Run import
importBlogs()
  .then(() => {
    console.log('✨ Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Import failed:', error.message);
    console.error(error);
    process.exit(1);
  });
