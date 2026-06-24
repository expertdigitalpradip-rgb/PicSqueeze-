import React, { useState, useEffect } from 'react';
import { Settings, Save, Sliders, CheckSquare, Sparkles, Building, Globe } from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { CompressorSettings } from '../types';

interface SettingsProps {
  triggerToast: (txt: string) => void;
}

// Safe storage helper for sandboxed iframe environments
const safeStorage = {
  getItem: (key: string): string | null => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn(`[safeStorage] Unable to read key "${key}":`, e);
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn(`[safeStorage] Unable to write key "${key}":`, e);
    }
  }
};

export default function AdminSettings({ triggerToast }: SettingsProps) {
  const [compressor, setCompressor] = useState<CompressorSettings | null>(null);

  // Simple Website settings state
  const [webName, setWebName] = useState<string>('PicSqueeze');
  const [logoText, setLogoText] = useState<string>('PicSqueeze');
  const [footerCopy, setFooterCopy] = useState<string>('© 2026 PicSqueeze. All client files compressed local to machine.');
  const [contactEmail, setContactEmail] = useState<string>('support@picsqueeze.com');
  const [githubUrl, setGithubUrl] = useState<string>('https://github.com/expertdigitalpradip/picsqueeze');

  useEffect(() => {
    setCompressor(cmsDb.getCompressorSettings());
    const savedName = safeStorage.getItem('picsqueeze-brand-name');
    if (savedName) {
      setWebName(savedName);
      setLogoText(savedName);
    }
  }, []);

  const handleToggleFormat = (format: string) => {
    if (!compressor) return;
    const current = [...compressor.allowedFormats];
    const index = current.indexOf(format);
    if (index !== -1) {
      // Don't remove last format
      if (current.length === 1) {
        triggerToast('At least one output format must remain allowed.');
        return;
      }
      current.splice(index, 1);
    } else {
      current.push(format);
    }
    setCompressor({ ...compressor, allowedFormats: current });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compressor) return;

    cmsDb.saveCompressorSettings(compressor);
    safeStorage.setItem('picsqueeze-brand-name', webName);
    triggerToast('Compressor thresholds & Website settings updated successfully.');
  };

  if (!compressor) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <span>Website basic & Compression settings</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              System Rules
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Govern image compressor upload limits, active extension conversions, brand logo text, and contact emails.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-xs">
        
        {/* Left Card: Image Compressor Engine limitations */}
        <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-6">
          <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider pb-3 border-b border-gray-50 dark:border-zinc-900 flex items-center space-x-2">
            <Sliders className="h-4.5 w-4.5 text-emerald-500" />
            <span>Image compressor parameters</span>
          </h3>

          {/* Max Upload Size */}
          <div>
            <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">
              Maximum File Upload Limit: {compressor.maxUploadSizeMb} MB
            </label>
            <input 
              type="range"
              min="5"
              max="200"
              step="5"
              value={compressor.maxUploadSizeMb}
              onChange={(e) => setCompressor({ ...compressor, maxUploadSizeMb: parseInt(e.target.value) })}
              className="w-full accent-emerald-500 cursor-ew-resize bg-gray-100 dark:bg-zinc-800 h-2 rounded-xl"
            />
            <div className="flex justify-between text-4xs text-gray-400 mt-1 font-bold">
              <span>5 MB</span>
              <span>100 MB</span>
              <span>200 MB</span>
            </div>
          </div>

          {/* Default compression quality */}
          <div>
            <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">
              Default Compression Quality preset: {compressor.defaultQuality}%
            </label>
            <input 
              type="range"
              min="10"
              max="100"
              step="5"
              value={compressor.defaultQuality}
              onChange={(e) => setCompressor({ ...compressor, defaultQuality: parseInt(e.target.value) })}
              className="w-full accent-emerald-500 cursor-ew-resize bg-gray-100 dark:bg-zinc-800 h-2 rounded-xl"
            />
          </div>

          {/* Allowed Formats checkboxes */}
          <div>
            <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2.5">Allowed Upload Formats</label>
            <div className="flex flex-wrap gap-4 font-bold text-gray-700 dark:text-zinc-300">
              {['jpeg', 'png', 'webp', 'gif'].map((format) => {
                const isChecked = compressor.allowedFormats.includes(format);
                return (
                  <label key={format} className="flex items-center space-x-2 cursor-pointer uppercase select-none">
                    <input 
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleFormat(format)}
                      className="h-4 w-4 accent-emerald-500 rounded border-gray-300"
                    />
                    <span>{format}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Toggle features options */}
          <div className="space-y-4 pt-2 border-t border-gray-100 dark:border-zinc-900">
            {/* Convert Format */}
            <label className="flex items-center justify-between cursor-pointer font-bold text-gray-700 dark:text-zinc-300">
              <div>
                <p>Enable Image format conversion selection</p>
                <span className="text-4xs text-gray-400 dark:text-zinc-500 block font-normal">Allows guests to output to WebP, JPG, or PNG.</span>
              </div>
              <input 
                type="checkbox"
                checked={compressor.enableFormatConversion}
                onChange={(e) => setCompressor({ ...compressor, enableFormatConversion: e.target.checked })}
                className="h-4.5 w-4.5 accent-emerald-500 rounded"
              />
            </label>

            {/* Resize Option */}
            <label className="flex items-center justify-between cursor-pointer font-bold text-gray-700 dark:text-zinc-300">
              <div>
                <p>Enable Image resizing toolkit</p>
                <span className="text-4xs text-gray-400 dark:text-zinc-500 block font-normal">Allows cropping and dimension modification slider.</span>
              </div>
              <input 
                type="checkbox"
                checked={compressor.enableResize}
                onChange={(e) => setCompressor({ ...compressor, enableResize: e.target.checked })}
                className="h-4.5 w-4.5 accent-emerald-500 rounded"
              />
            </label>

            {/* Batch ZIP Download */}
            <label className="flex items-center justify-between cursor-pointer font-bold text-gray-700 dark:text-zinc-300">
              <div>
                <p>Enable Batch ZIP Compilation download</p>
                <span className="text-4xs text-gray-400 dark:text-zinc-500 block font-normal">Compiles bulk queue into a single download archive.</span>
              </div>
              <input 
                type="checkbox"
                checked={compressor.enableBatchZipDownload}
                onChange={(e) => setCompressor({ ...compressor, enableBatchZipDownload: e.target.checked })}
                className="h-4.5 w-4.5 accent-emerald-500 rounded"
              />
            </label>
          </div>
        </div>

        {/* Right Card: Website general configurations */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-6">
            <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider pb-3 border-b border-gray-50 dark:border-zinc-900 flex items-center space-x-2">
              <Building className="h-4.5 w-4.5 text-emerald-500" />
              <span>General Website Metadata</span>
            </h3>

            {/* Website Name */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Website Name & basic logo text</label>
              <input 
                type="text"
                required
                value={webName}
                onChange={(e) => setWebName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />
            </div>

            {/* Support Email */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Inbound Support Email Inbox</label>
              <input 
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />
            </div>

            {/* GitHub social url */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Social Github Repository</label>
              <input 
                type="text"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs text-gray-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 font-mono text-3xs"
              />
            </div>

            {/* Footer copywriting label */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Global Footer copyright text</label>
              <input 
                type="text"
                required
                value={footerCopy}
                onChange={(e) => setFooterCopy(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs text-gray-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 py-3 text-xs font-extrabold text-white transition-all shadow-md"
          >
            <Save className="h-4.5 w-4.5" />
            <span>Save Basic Configurations</span>
          </button>
        </div>

      </form>
    </div>
  );
}
