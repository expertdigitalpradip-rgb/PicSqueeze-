import React, { useState, useEffect } from 'react';
import { Search, Save, Globe, Code, Sliders, CheckCircle, HelpCircle } from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { SEOSettings } from '../types';

interface SEOProps {
  triggerToast: (txt: string) => void;
}

export default function AdminSEO({ triggerToast }: SEOProps) {
  const [seo, setSeo] = useState<SEOSettings | null>(null);

  useEffect(() => {
    setSeo(cmsDb.getSEO());
  }, []);

  const handleChange = (field: keyof SEOSettings, value: string) => {
    if (!seo) return;
    setSeo(prev => prev ? ({ ...prev, [field]: value }) : null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seo) return;
    cmsDb.saveSEO(seo);
    triggerToast('Global Website SEO Settings successfully reconfigured & synchronized.');
  };

  if (!seo) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <span>Global SEO & Sitemap Setup</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              Web Crawlers
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Configure global indexing keywords, robots.txt, dynamic sitemaps, and third-party script integrations.</p>
        </div>
      </div>

      {/* SEO configuration form */}
      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Metadata: Col-span 2 */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-6">
            <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider pb-3 border-b border-gray-50 dark:border-zinc-900 flex items-center space-x-2">
              <Globe className="h-4.5 w-4.5 text-emerald-500" />
              <span>Search Engine Directives</span>
            </h3>

            {/* Title */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Global Meta Title (Default)</label>
              <input 
                type="text"
                required
                value={seo.websiteTitle}
                onChange={(e) => handleChange('websiteTitle', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 font-extrabold"
              />
            </div>

            {/* Keywords */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Global Focus Keywords (Comma separated)</label>
              <input 
                type="text"
                value={seo.keywords}
                onChange={(e) => handleChange('keywords', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Global Meta Description</label>
              <textarea 
                rows={3}
                required
                value={seo.metaDescription}
                onChange={(e) => handleChange('metaDescription', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
              />
            </div>

            {/* Open Graph Image */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Social Sharing Open Graph Image URL (og:image)</label>
              <input 
                type="text"
                value={seo.openGraphImage}
                onChange={(e) => handleChange('openGraphImage', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 font-mono text-3xs"
              />
            </div>
          </div>

          {/* Robots.txt & Sitemap settings */}
          <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">robots.txt config</label>
              <textarea 
                rows={6}
                value={seo.robotsTxt}
                onChange={(e) => handleChange('robotsTxt', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-3xs text-gray-950 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">sitemap.xml config</label>
              <textarea 
                rows={6}
                value={seo.sitemapXml}
                onChange={(e) => handleChange('sitemapXml', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-3xs text-gray-950 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:focus:border-emerald-500 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Third-party Analytics Integration: Col-span 1 */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-6">
            <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider pb-3 border-b border-gray-50 dark:border-zinc-900 flex items-center space-x-2">
              <Code className="h-4.5 w-4.5 text-emerald-500" />
              <span>External Verifications</span>
            </h3>

            {/* Google Analytics Tag */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Google Analytics Tracking ID (G-XXXXX)</label>
              <input 
                type="text"
                placeholder="G-EXAMPLETOM2"
                value={seo.googleAnalyticsCode}
                onChange={(e) => handleChange('googleAnalyticsCode', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />
            </div>

            {/* Search Console verification */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Google Search Console Verification Code</label>
              <input 
                type="text"
                placeholder="google-site-verification-9821"
                value={seo.searchConsoleVerification}
                onChange={(e) => handleChange('searchConsoleVerification', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />
            </div>

            {/* Dynamic Crawl Status Widget */}
            <div className="rounded-xl bg-gray-50 p-4 border dark:bg-zinc-900/50 dark:border-zinc-850">
              <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-4xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400">
                SEO Healthy
              </span>
              <p className="text-3xs text-gray-400 dark:text-zinc-500 mt-2 leading-relaxed font-medium">
                Sitemaps and robots.txt files are properly compiled and optimized. Standard indexing spiders will detect and catalog website routes recursively.
              </p>
            </div>
          </div>

          {/* Save Button Container */}
          <button
            type="submit"
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 py-3 text-xs font-extrabold text-white transition-all shadow-md"
          >
            <Save className="h-4.5 w-4.5" />
            <span>Save & Synchronize Global SEO</span>
          </button>
        </div>

      </form>
    </div>
  );
}
