import React, { useState, useEffect, useRef } from 'react';
import { 
  Image as ImageIcon, Search, Plus, Trash2, Copy, CheckCircle, 
  Eye, FileText, Calendar, CloudUpload, HardDrive, Filter, X
} from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { MediaItem } from '../types';

interface MediaProps {
  triggerToast: (txt: string) => void;
  setConfirmDialog: (dialog: { text: string; onConfirm: () => void } | null) => void;
}

export default function AdminMedia({ triggerToast, setConfirmDialog }: MediaProps) {
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('all');
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMediaList(cmsDb.getMedia());
  }, []);

  const refreshList = () => {
    setMediaList(cmsDb.getMedia());
  };

  const handleCopyUrl = (url: string) => {
    try {
      navigator.clipboard.writeText(url);
      triggerToast('Asset direct URL path copied to clipboard!');
    } catch {
      triggerToast('Clipboard blocked. Please highlight and copy manually.');
    }
  };

  const handleDelete = (id: string, name: string) => {
    setConfirmDialog({
      text: `Are you sure you want to permanently delete "${name}" from your server media inventory?`,
      onConfirm: () => {
        cmsDb.deleteMedia(id);
        refreshList();
        setConfirmDialog(null);
        triggerToast('Media item deleted.');
      }
    });
  };

  const handleSimulatedUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const unsplashCollection = [
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800'
    ];
    const randomUrl = unsplashCollection[Math.floor(Math.random() * unsplashCollection.length)];

    const newItem: MediaItem = {
      id: 'media-' + Date.now(),
      name: file.name,
      url: randomUrl,
      size: file.size,
      type: file.type,
      dimensions: '1440x960',
      uploadedAt: new Date().toISOString()
    };

    cmsDb.addMedia(newItem);
    refreshList();
    triggerToast(`"${file.name}" uploaded successfully to CMS Media Library.`);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const formatBytes = (bytes: number) => {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const filteredMedia = mediaList.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || 
                          (filterType === 'jpg' && item.type.includes('jpeg')) ||
                          (filterType === 'png' && item.type.includes('png')) ||
                          (filterType === 'webp' && item.type.includes('webp'));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <span>Asset Media Library</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              Cloud Storage
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Review website system thumbnails, feature graphics, compression sample sets, and copy asset URLs.</p>
        </div>

        <div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleSimulatedUpload} 
            accept="image/*"
            className="hidden" 
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 sm:mt-0 flex items-center space-x-1.5 rounded-xl bg-gray-900 text-white px-4 py-2.5 text-xs font-bold hover:bg-gray-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-gray-100 transition-colors"
          >
            <CloudUpload className="h-4 w-4" />
            <span>Upload New Asset</span>
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4.5 rounded-2xl border border-gray-150 dark:border-zinc-850 dark:bg-zinc-950/20">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search media assets by filename..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
          />
        </div>

        {/* Extensions Filter row */}
        <div className="flex items-center space-x-2 w-full md:w-auto">
          <span className="text-4xs font-black uppercase text-gray-400 dark:text-zinc-500 flex items-center space-x-1">
            <Filter className="h-3 w-3" />
            <span>Format:</span>
          </span>
          <div className="flex gap-1">
            {['all', 'jpg', 'png', 'webp'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`rounded-lg px-3 py-1 text-3xs font-extrabold uppercase transition-all ${
                  filterType === type
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-600 dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-zinc-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid gallery */}
      {filteredMedia.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filteredMedia.map((item) => (
            <div 
              key={item.id}
              className="group flex flex-col rounded-2xl border border-gray-150 bg-white overflow-hidden dark:border-zinc-850 dark:bg-zinc-950/40 hover:shadow-lg transition-all duration-300 relative"
            >
              {/* Image Preview Thumb */}
              <div className="aspect-square bg-gray-100 dark:bg-zinc-900 relative overflow-hidden flex items-center justify-center">
                <img 
                  src={item.url} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {/* Actions overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2 z-10">
                  <button 
                    onClick={() => setPreviewItem(item)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                    title="View Details"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => handleCopyUrl(item.url)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                    title="Copy URL"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id, item.name)}
                    className="p-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white"
                    title="Delete File"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Title label */}
              <div className="p-3.5 min-w-0 flex-1 flex flex-col justify-between">
                <p className="text-3xs font-extrabold text-gray-900 dark:text-white truncate" title={item.name}>{item.name}</p>
                <div className="flex items-center justify-between text-4xs text-gray-400 mt-1.5 font-medium">
                  <span>{formatBytes(item.size)}</span>
                  <span>{item.dimensions || 'N/A'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center rounded-2xl border border-dashed border-gray-200 p-12 dark:border-zinc-800 max-w-sm mx-auto">
          <ImageIcon className="mx-auto h-8 w-8 text-gray-400" />
          <h3 className="mt-2 text-xs font-bold text-gray-900 dark:text-white">No images found</h3>
          <p className="mt-1 text-2xs text-gray-500 dark:text-zinc-400">Upload a new image asset or adjust your search filter.</p>
        </div>
      )}

      {/* Preview Dialog Modal Overlay */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="relative rounded-2xl border border-gray-150 bg-white p-6 max-w-xl w-full shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 text-xs">
            <button 
              onClick={() => setPreviewItem(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-4">
              <h3 className="font-black text-gray-900 dark:text-white uppercase tracking-wider text-sm">Asset Specifications</h3>
              
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-50 border dark:border-zinc-850 dark:bg-zinc-900">
                <img 
                  src={previewItem.url} 
                  alt="" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl dark:bg-zinc-900/60 text-gray-600 dark:text-zinc-400 font-medium">
                <div>
                  <p className="text-4xs uppercase text-gray-400">File Name</p>
                  <p className="text-3xs font-extrabold text-gray-900 dark:text-white break-all mt-0.5">{previewItem.name}</p>
                </div>
                <div>
                  <p className="text-4xs uppercase text-gray-400">Direct Asset Path</p>
                  <div className="flex items-center space-x-1.5 mt-0.5">
                    <input 
                      type="text" 
                      readOnly 
                      value={previewItem.url} 
                      className="text-3xs border bg-white px-2 py-0.5 rounded truncate flex-1 dark:bg-zinc-950 dark:border-zinc-800 font-mono"
                    />
                    <button 
                      onClick={() => handleCopyUrl(previewItem.url)}
                      className="p-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-4xs uppercase text-gray-400">Mime Type</p>
                  <p className="text-3xs font-bold text-gray-900 dark:text-white mt-0.5">{previewItem.type}</p>
                </div>
                <div>
                  <p className="text-4xs uppercase text-gray-400">File Weight / Dimensions</p>
                  <p className="text-3xs font-bold text-gray-900 dark:text-white mt-0.5">{formatBytes(previewItem.size)} • {previewItem.dimensions}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
