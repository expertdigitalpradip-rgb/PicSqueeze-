import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Plus, Save, Trash2, Edit, CheckCircle, 
  Eye, Calendar, User, Tag, ArrowRight, X, AlertCircle
} from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { BlogPost } from '../types';

interface BlogsProps {
  triggerToast: (txt: string) => void;
  setConfirmDialog: (dialog: { text: string; onConfirm: () => void } | null) => void;
}

export default function AdminBlogs({ triggerToast, setConfirmDialog }: BlogsProps) {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [isCreating, setIsCreating] = useState<boolean>(false);

  const emptyBlog: BlogPost = {
    id: '',
    title: '',
    slug: '',
    content: '',
    featuredImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
    author: 'Chief Architect, Dev Team',
    category: 'Security & Web Dev',
    tags: ['WebPerf', 'Security'],
    status: 'draft',
    publishDate: new Date().toISOString(),
    metaTitle: '',
    metaDescription: '',
    metaKeywords: ''
  };

  const [formState, setFormState] = useState<BlogPost>({ ...emptyBlog });
  const [tagInput, setTagInput] = useState<string>('');

  useEffect(() => {
    setBlogs(cmsDb.getBlogs());
  }, []);

  const refreshList = () => {
    setBlogs(cmsDb.getBlogs());
  };

  const handleEdit = (post: BlogPost) => {
    setEditingBlog(post);
    setFormState({ ...post });
    setIsCreating(false);
  };

  const handleCreateNew = () => {
    setIsCreating(true);
    setEditingBlog(null);
    setFormState({
      ...emptyBlog,
      id: 'blog-' + Date.now()
    });
  };

  const handleCancel = () => {
    setEditingBlog(null);
    setIsCreating(false);
    setFormState({ ...emptyBlog });
    setTagInput('');
  };

  const handleTitleChange = (val: string) => {
    // Generate a beautiful, clean URL route slug from the title
    const cleanSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    
    setFormState(prev => ({
      ...prev,
      title: val,
      slug: cleanSlug,
      metaTitle: `${val} | PicSqueeze Insights`
    }));
  };

  const handleChange = (field: keyof BlogPost, value: any) => {
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Tag helper controls
  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const tag = tagInput.trim().replace(/,/g, '');
      if (tag && !formState.tags.includes(tag)) {
        handleChange('tags', [...formState.tags, tag]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    handleChange('tags', formState.tags.filter(t => t !== tagToRemove));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.title || !formState.slug) {
      triggerToast('Title and Slug are required to publish blogs.');
      return;
    }

    cmsDb.saveBlog(formState);
    refreshList();
    handleCancel();
    triggerToast('Blog article successfully saved.');
  };

  const handleDelete = (id: string, title: string) => {
    setConfirmDialog({
      text: `Are you absolutely sure you want to delete the article titled "${title}"? This will immediately remove it from the public directory.`,
      onConfirm: () => {
        cmsDb.deleteBlog(id);
        refreshList();
        setConfirmDialog(null);
        triggerToast('Blog article archived and removed.');
      }
    });
  };

  const formatDate = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'June 23, 2026';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Blog Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <span>Corporate Blog & Insights</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              Articles Engine
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Draft or publish technical performance tutorials, format releases, and increase website organic search indexes.</p>
        </div>

        {!editingBlog && !isCreating && (
          <button
            onClick={handleCreateNew}
            className="mt-4 sm:mt-0 flex items-center space-x-1.5 rounded-xl bg-gray-900 text-white px-4 py-2.5 text-xs font-bold hover:bg-gray-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-gray-100 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Compose Article</span>
          </button>
        )}
      </div>

      {editingBlog || isCreating ? (
        /* Blog composer details sheet */
        <form onSubmit={handleSave} className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-900">
            <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
              {isCreating ? 'Write New Blog Post' : `Editing Article: ${editingBlog?.title}`}
            </h3>
            <button 
              type="button" 
              onClick={handleCancel}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left/Middle Column: Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Article Title</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. 10 Performance Tuning Secrets for Next.js 16 Apps"
                  value={formState.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 font-bold"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">URL Slug Path</label>
                <input 
                  type="text"
                  required
                  placeholder="nextjs-performance-tuning-secrets"
                  value={formState.slug}
                  onChange={(e) => handleChange('slug', e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:focus:border-emerald-500 font-mono"
                />
              </div>

              {/* Main HTML Text Content Editor */}
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Core Body (Supports raw HTML layout)</label>
                <textarea 
                  rows={14}
                  required
                  placeholder="<p>Begin your ultimate tech article here...</p>"
                  value={formState.content}
                  onChange={(e) => handleChange('content', e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            {/* Right Column: Metadata details sidepanel */}
            <div className="space-y-6">
              {/* Publication Status */}
              <div className="rounded-xl border border-gray-100 bg-gray-50/40 p-4.5 dark:border-zinc-900 dark:bg-zinc-900/10">
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2.5">Publish Status</label>
                <select
                  value={formState.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                >
                  <option value="draft">Draft Save</option>
                  <option value="published">Publish Public</option>
                  <option value="scheduled">Schedule Post</option>
                </select>
                
                <div className="mt-4">
                  <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Publication Date</label>
                  <input 
                    type="datetime-local"
                    value={formState.publishDate.substring(0, 16)}
                    onChange={(e) => handleChange('publishDate', new Date(e.target.value).toISOString())}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Categories & Authors */}
              <div className="rounded-xl border border-gray-100 bg-gray-50/40 p-4.5 dark:border-zinc-900 dark:bg-zinc-900/10 space-y-4">
                <div>
                  <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Author Name</label>
                  <input 
                    type="text"
                    required
                    value={formState.author}
                    onChange={(e) => handleChange('author', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Category</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Design Systems"
                    value={formState.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                  />
                </div>

                {/* Featured Thumbnail Image URL */}
                <div>
                  <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Featured Image URL</label>
                  <input 
                    type="text"
                    value={formState.featuredImage}
                    onChange={(e) => handleChange('featuredImage', e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white font-mono text-3xs"
                  />
                </div>
              </div>

              {/* Tags Section */}
              <div className="rounded-xl border border-gray-100 bg-gray-50/40 p-4.5 dark:border-zinc-900 dark:bg-zinc-900/10">
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Article Tags (Press Enter or comma)</label>
                <input 
                  type="text"
                  placeholder="Add tags..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white mb-3"
                />
                
                <div className="flex flex-wrap gap-1.5">
                  {formState.tags.map((t, idx) => (
                    <span key={idx} className="inline-flex items-center space-x-1 rounded bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
                      <span>{t}</span>
                      <button type="button" onClick={() => handleRemoveTag(t)} className="hover:text-red-600 font-black text-2xs ml-0.5">×</button>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Custom SEO Meta configurations */}
          <div className="rounded-xl border border-gray-100 bg-gray-50/30 p-5 dark:border-zinc-900 dark:bg-zinc-900/10 space-y-4">
            <h4 className="text-3xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Post SEO & Crawl Configurations</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Search Title Tag</label>
                <input 
                  type="text"
                  placeholder="Optimizing PNG Images up to 90% | PicSqueeze"
                  value={formState.metaTitle}
                  onChange={(e) => handleChange('metaTitle', e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Search Keywords Meta</label>
                <input 
                  type="text"
                  placeholder="png size, compress files, optimization speed"
                  value={formState.metaKeywords}
                  onChange={(e) => handleChange('metaKeywords', e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Search Description Tag</label>
              <textarea 
                rows={2}
                placeholder="A high performance guide detailing png quantizations parameters..."
                value={formState.metaDescription}
                onChange={(e) => handleChange('metaDescription', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white p-3.5 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100 dark:border-zinc-900">
            <button 
              type="button" 
              onClick={handleCancel}
              className="rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850 transition-all"
            >
              Cancel Composition
            </button>
            <button 
              type="submit" 
              className="flex items-center space-x-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-extrabold text-white transition-all shadow-md"
            >
              <Save className="h-4 w-4" />
              <span>Save & Sync Article</span>
            </button>
          </div>
        </form>
      ) : (
        /* Blogs List directory table view */
        <div className="rounded-2xl border border-gray-150 bg-white overflow-hidden shadow-sm dark:border-zinc-850 dark:bg-zinc-950/40">
          <table className="min-w-full divide-y divide-gray-100 dark:divide-zinc-900 text-left text-xs">
            <thead className="bg-gray-50 text-gray-400 dark:bg-zinc-900/60 dark:text-zinc-500">
              <tr>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider">Article Title</th>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider">Author / Category</th>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider">Publish Date</th>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-900 text-gray-600 dark:text-zinc-300">
              {blogs.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/25 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3.5 max-w-md">
                      {post.featuredImage && (
                        <img 
                          src={post.featuredImage} 
                          alt="" 
                          className="h-10 w-16 shrink-0 object-cover rounded-lg border border-gray-200 dark:border-zinc-850"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="font-extrabold text-gray-900 dark:text-white truncate">{post.title}</p>
                        <p className="text-3xs text-gray-400 font-mono truncate mt-0.5">/{post.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-extrabold text-gray-900 dark:text-white">{post.author}</p>
                    <span className="inline-flex rounded-md bg-gray-50 px-2 py-0.5 text-4xs font-extrabold uppercase text-gray-500 mt-1 dark:bg-zinc-900 dark:text-zinc-400">
                      {post.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-400">
                    {formatDate(post.publishDate)}
                  </td>
                  <td className="px-6 py-4">
                    {post.status === 'published' ? (
                      <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                        Published
                      </span>
                    ) : post.status === 'scheduled' ? (
                      <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 text-3xs font-extrabold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400">
                        Scheduled
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-md bg-yellow-50 px-2 py-0.5 text-3xs font-extrabold text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-400">
                        Draft Spec
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleEdit(post)}
                        className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-zinc-900 dark:hover:text-white"
                        title="Edit Article"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id, post.title)}
                        className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20"
                        title="Delete Article"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
