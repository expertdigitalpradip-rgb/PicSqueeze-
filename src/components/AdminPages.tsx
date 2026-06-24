import React, { useState, useEffect } from 'react';
import { 
  FileText, Plus, Save, Trash2, Edit, CheckCircle, HelpCircle, 
  Eye, ToggleLeft, ToggleRight, X, AlertCircle
} from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { CMSPage } from '../types';

interface PagesProps {
  triggerToast: (txt: string) => void;
  setConfirmDialog: (dialog: { text: string; onConfirm: () => void } | null) => void;
}

export default function AdminPages({ triggerToast, setConfirmDialog }: PagesProps) {
  const [pages, setPages] = useState<CMSPage[]>([]);
  const [editingPage, setEditingPage] = useState<CMSPage | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);

  // Template for brand new pages
  const emptyPage: CMSPage = {
    id: '',
    title: '',
    slug: '',
    content: '',
    lastUpdated: '',
    isActive: true,
    metaTitle: '',
    metaDescription: '',
    metaKeywords: ''
  };

  const [formState, setFormState] = useState<CMSPage>({ ...emptyPage });

  useEffect(() => {
    setPages(cmsDb.getPages());
  }, []);

  const refreshList = () => {
    setPages(cmsDb.getPages());
  };

  const handleEdit = (page: CMSPage) => {
    setEditingPage(page);
    setFormState({ ...page });
    setIsCreatingNew(false);
  };

  const handleCreateNewClick = () => {
    setIsCreatingNew(true);
    setEditingPage(null);
    setFormState({
      ...emptyPage,
      id: 'page-' + Math.random().toString(36).substring(2, 9)
    });
  };

  const handleCancel = () => {
    setEditingPage(null);
    setIsCreatingNew(false);
    setFormState({ ...emptyPage });
  };

  const handleChange = (field: keyof CMSPage, value: any) => {
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.title || !formState.slug) {
      triggerToast('Title and Slug are absolutely required.');
      return;
    }

    // Auto prepend slash if missing on slug
    let finalSlug = formState.slug.trim();
    if (finalSlug !== '/' && !finalSlug.startsWith('/')) {
      finalSlug = '/' + finalSlug;
    }

    const updatedPage: CMSPage = {
      ...formState,
      slug: finalSlug,
      lastUpdated: new Date().toISOString()
    };

    cmsDb.savePage(updatedPage);
    refreshList();
    handleCancel();
    triggerToast(`CMS Page saved successfully.`);
  };

  const handleDelete = (id: string, title: string) => {
    setConfirmDialog({
      text: `Are you sure you want to permanently delete the page "${title}"? This cannot be undone.`,
      onConfirm: () => {
        cmsDb.deletePage(id);
        refreshList();
        setConfirmDialog(null);
        triggerToast('CMS page removed.');
      }
    });
  };

  const handleToggleActive = (page: CMSPage) => {
    const updated = { ...page, isActive: !page.isActive };
    cmsDb.savePage(updated);
    refreshList();
    triggerToast(`Page status modified.`);
  };

  const formatDate = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'June 23, 2026';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <span>Static Pages Management</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              CMS Engines
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Author and format about pages, privacy, contact layouts, and custom search optimize tags.</p>
        </div>

        {!editingPage && !isCreatingNew && (
          <button
            onClick={handleCreateNewClick}
            className="mt-4 sm:mt-0 flex items-center space-x-1.5 rounded-xl bg-gray-900 text-white px-4 py-2.5 text-xs font-bold hover:bg-gray-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-gray-100 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Create New CMS Page</span>
          </button>
        )}
      </div>

      {editingPage || isCreatingNew ? (
        /* Creator & Editor Page Editor view */
        <form onSubmit={handleSave} className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-900">
            <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
              {isCreatingNew ? 'Create New Static Page' : `Editing Page: ${editingPage?.title}`}
            </h3>
            <button 
              type="button" 
              onClick={handleCancel}
              className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Page Title</label>
              <input 
                type="text"
                required
                placeholder="e.g., FAQ & Technical Specs"
                value={formState.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
              />
            </div>

            {/* Slug */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">URL Route Slug</label>
              <input 
                type="text"
                required
                placeholder="e.g., /faq-details"
                value={formState.slug}
                onChange={(e) => handleChange('slug', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Page Content text area */}
          <div>
            <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Page Content Body (Simulated Rich Text Editor)</label>
            <textarea 
              rows={8}
              placeholder="Provide clean HTML or detailed paragraph copies..."
              value={formState.content}
              onChange={(e) => handleChange('content', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 font-mono"
            />
          </div>

          {/* Embedded Custom page-specific SEO attributes */}
          <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-5 dark:border-zinc-900 dark:bg-zinc-900/10 space-y-5">
            <h4 className="text-3xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Page-Specific SEO Metadata Overlay</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Meta Title */}
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Meta Title Override</label>
                <input 
                  type="text"
                  placeholder="e.g. Frequently Asked Questions | PicSqueeze"
                  value={formState.metaTitle}
                  onChange={(e) => handleChange('metaTitle', e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
                />
              </div>

              {/* Meta Keywords */}
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">SEO Keywords</label>
                <input 
                  type="text"
                  placeholder="webp, png, crop, resizing images, faqs"
                  value={formState.metaKeywords}
                  onChange={(e) => handleChange('metaKeywords', e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Meta Description */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Meta Description</label>
              <textarea 
                rows={2}
                placeholder="Briefly state what this specific static page summarizes for Google robots."
                value={formState.metaDescription}
                onChange={(e) => handleChange('metaDescription', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white p-3.5 text-xs text-gray-900 focus:border-emerald-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100 dark:border-zinc-900">
            <button 
              type="button" 
              onClick={handleCancel}
              className="rounded-xl border border-gray-200 bg-white hover:bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850 transition-all"
            >
              Cancel Edit
            </button>
            <button 
              type="submit" 
              className="flex items-center space-x-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-extrabold text-white transition-all shadow-md"
            >
              <Save className="h-4 w-4" />
              <span>Save & Publish Static Page</span>
            </button>
          </div>
        </form>
      ) : (
        /* List View */
        <div className="rounded-2xl border border-gray-150 bg-white overflow-hidden shadow-sm dark:border-zinc-850 dark:bg-zinc-950/40">
          <table className="min-w-full divide-y divide-gray-100 dark:divide-zinc-900 text-left text-xs">
            <thead className="bg-gray-50 text-gray-400 dark:bg-zinc-900/60 dark:text-zinc-500">
              <tr>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider">Page Name</th>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider">Route Slug</th>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider">Last Modified</th>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-4xs font-extrabold uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-900 text-gray-600 dark:text-zinc-300">
              {pages.map((page) => (
                <tr key={page.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/25 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-4 w-4 text-gray-400 dark:text-zinc-500 shrink-0" />
                      <div>
                        <p className="font-extrabold text-gray-900 dark:text-white">{page.title}</p>
                        <p className="text-3xs text-gray-400 mt-0.5 truncate max-w-sm">{page.metaDescription || 'No custom meta description assigned.'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-3xs text-emerald-600 dark:text-emerald-400">
                    {page.slug}
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-medium">
                    {formatDate(page.lastUpdated)}
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleToggleActive(page)}
                      className="inline-flex items-center space-x-1 hover:opacity-80"
                    >
                      {page.isActive ? (
                        <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                          Active Public
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-0.5 text-3xs font-extrabold text-red-700 dark:bg-red-950/40 dark:text-red-400">
                          Suspended
                        </span>
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2.5">
                      <button
                        onClick={() => handleEdit(page)}
                        className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-zinc-900 dark:hover:text-white"
                        title="Edit Core Content"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      
                      {page.id !== 'page-home' && page.id !== 'page-privacy' && (
                        <button
                          onClick={() => handleDelete(page.id, page.title)}
                          className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20"
                          title="Delete Static Page"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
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
