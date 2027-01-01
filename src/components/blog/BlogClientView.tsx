'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Search, User, ArrowRight } from 'lucide-react';

interface Blog {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  author: string;
  category: string | null;
  tags: string[];
  featuredImage: string | null;
  status: string;
  publishDate: Date | null;
  createdAt: Date;
}

interface BlogClientViewProps {
  blogPosts: Blog[];
}

const categories = [
  { id: 'all', label: 'All' },
  { id: 'Spices', label: 'Spices' },
  { id: 'Dehydrated Products', label: 'Dehydrated Products' },
  { id: 'Textiles', label: 'Textiles' },
  { id: 'Export Guide', label: 'Export Guide' },
  { id: 'Quality Standards', label: 'Quality Standards' },
];

export default function BlogClientView({ blogPosts }: BlogClientViewProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter blogs based on category and search query
  const filteredBlogs = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-200 to-blue-400 text-white overflow-hidden min-h-[450px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="/about-hero.png" 
            alt="Blog"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              Export Insights & Industry News
            </h1>
            <p className="text-xl text-white drop-shadow-md mb-8">
              Expert guides, market trends, and practical tips for international trade
            </p>
            
            {/* Search Bar */}
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 rounded-full text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white shadow-xl"
                />
                <button className="absolute right-2 top-2 p-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b sticky top-[72px] z-20 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all ${
                  activeCategory === category.id
                    ? 'bg-[#062b43] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
          {filteredBlogs.length > 0 && (
            <div className="text-center mt-4 text-sm text-slate-500">
              Showing {filteredBlogs.length} article{filteredBlogs.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          {filteredBlogs.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {filteredBlogs.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-shadow group">
                    {post.featuredImage ? (
                      <div className="h-48 overflow-hidden">
                        <img 
                          src={post.featuredImage} 
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-6xl">
                        {post.category === 'Spices' ? '🌶️' :
                         post.category === 'Dehydrated Products' ? '🥕' :
                         post.category === 'Textiles' ? '🛏️' :
                         post.category === 'Export Guide' ? '📦' :
                         post.category === 'Quality Standards' ? '✅' : '📝'}
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-3">
                        {post.category && (
                          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                            {post.category}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(post.publishDate || post.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                      )}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <Button variant="link" className="p-0 h-auto group/btn" asChild>
                          <Link href={`/blog/${post.slug}`}>
                            Read More
                            <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <div className="max-w-2xl mx-auto text-center py-20">
              <div className="bg-white rounded-2xl shadow-lg p-12 border border-gray-100">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {searchQuery ? 'No Results Found' : 'No Blog Posts Yet'}
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  {searchQuery 
                    ? `No articles match your search "${searchQuery}". Try different keywords or browse all articles.`
                    : activeCategory !== 'all'
                    ? `No articles in ${activeCategory} category yet. Check back soon or browse other categories.`
                    : 'We\'re working on creating valuable content for you. Check back soon for export insights, industry news, and practical tips for international trade.'
                  }
                </p>
                {(searchQuery || activeCategory !== 'all') && (
                  <Button 
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    size="lg" 
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    View All Articles
                  </Button>
                )}
                {!searchQuery && activeCategory === 'all' && (
                  <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                    <Link href="/">
                      Return to Home
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Never Miss an Update
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest export insights, industry news, and exclusive tips delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
