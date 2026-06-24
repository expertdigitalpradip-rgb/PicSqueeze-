import React, { useState, useEffect } from 'react';
import { Search, Calendar, User, Clock, ArrowLeft, Tag, BookOpen, AlertCircle } from 'lucide-react';
import { BlogPost } from '../types';
import { cmsDb } from '../lib/cmsDb';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    // Only display published blog posts to public guests
    const allBlogs = cmsDb.getBlogs();
    const published = allBlogs.filter(p => p.status === 'published');
    setPosts(published);
  }, []);

  const categories = ['All', ...Array.from(new Set(posts.map(p => p.category)))];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.metaKeywords.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
      return 'June 23, 2026';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {selectedPost ? (
        // Detailed Blog Article View
        <article className="max-w-3xl mx-auto">
          {/* Back button */}
          <button 
            onClick={() => {
              setSelectedPost(null);
              try {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } catch (e) {
                console.warn('[Blog] window.scrollTo failed:', e);
              }
            }}
            className="group mb-8 flex items-center space-x-2 text-sm font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to all insights</span>
          </button>

          {/* Category Tag */}
          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400 mb-4">
            {selectedPost.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            {selectedPost.title}
          </h1>

          {/* Author / Date Meta info */}
          <div className="flex flex-wrap items-center gap-6 pb-6 border-b border-gray-100 dark:border-zinc-900 text-xs text-gray-500 dark:text-zinc-400 mb-8">
            <div className="flex items-center space-x-1.5">
              <User className="h-4 w-4 text-emerald-500" />
              <span className="font-semibold text-gray-700 dark:text-zinc-300">{selectedPost.author}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(selectedPost.publishDate)}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Clock className="h-4 w-4" />
              <span>5 min read</span>
            </div>
          </div>

          {/* Featured Image */}
          {selectedPost.featuredImage && (
            <div className="aspect-video w-full rounded-2xl overflow-hidden mb-10 shadow-lg">
              <img 
                src={selectedPost.featuredImage} 
                alt={selectedPost.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Core Content Body */}
          <div 
            className="prose prose-emerald dark:prose-invert max-w-none text-sm text-gray-700 dark:text-zinc-300 leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{ __html: selectedPost.content }}
          />

          {/* Tags */}
          {selectedPost.tags && selectedPost.tags.length > 0 && (
            <div className="mt-12 pt-6 border-t border-gray-100 dark:border-zinc-900">
              <h4 className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-3">Post Tags</h4>
              <div className="flex flex-wrap gap-2">
                {selectedPost.tags.map((tag, idx) => (
                  <span key={idx} className="inline-flex items-center space-x-1 rounded-lg bg-gray-50 border border-gray-200 px-2.5 py-1 text-xs text-gray-600 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400">
                    <Tag className="h-3 w-3" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>
      ) : (
        // Grid Directory Listing View
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Web Performance & Image Insights
            </h1>
            <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">
              Deep dives into digital optimization workflows, browser processing WebAssembly benchmarks, and image compression guidelines.
            </p>
          </div>

          {/* Search and Filters panel */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles, tags, or guidelines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 dark:focus:bg-zinc-850"
              />
            </div>

            {/* Categories scroll row */}
            <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600 dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-zinc-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Blogs Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article 
                  key={post.id}
                  onClick={() => {
                    setSelectedPost(post);
                    try {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } catch (e) {
                      console.warn('[Blog] window.scrollTo failed:', e);
                    }
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-150 bg-white dark:border-zinc-800 dark:bg-zinc-950/40 hover:shadow-xl hover:border-emerald-500/20 dark:hover:border-emerald-500/20 transition-all cursor-pointer duration-300"
                >
                  {/* Thumbnail */}
                  {post.featuredImage && (
                    <div className="aspect-video w-full overflow-hidden bg-gray-100 relative">
                      <img 
                        src={post.featuredImage} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 left-3 rounded-lg bg-emerald-600 px-2 py-1 text-2xs font-extrabold text-white">
                        {post.category}
                      </span>
                    </div>
                  )}

                  {/* Body details */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center space-x-1 text-2xs text-gray-400 mb-2">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(post.publishDate)}</span>
                    </div>

                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
                      {post.metaDescription}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-50 dark:border-zinc-900 flex items-center justify-between text-2xs text-gray-400">
                      <span className="font-semibold text-gray-600 dark:text-zinc-300">{post.author}</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center space-x-0.5 group-hover:translate-x-1 transition-transform">
                        <span>Read full article</span>
                        <BookOpen className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center rounded-2xl border border-dashed border-gray-200 p-12 dark:border-zinc-800 max-w-md mx-auto">
              <AlertCircle className="mx-auto h-8 w-8 text-gray-400" />
              <h3 className="mt-2 text-xs font-bold text-gray-900 dark:text-white">No articles located</h3>
              <p className="mt-1 text-2xs text-gray-500 dark:text-zinc-400">Try modifying your text search parameters or category filter above.</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
