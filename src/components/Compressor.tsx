import React, { useState, useRef, useEffect } from 'react';
import { Upload, FileImage, Download, Trash2, ArrowRight, Settings, Sliders, Play, CheckCircle, RefreshCw, AlertCircle, History, Sparkles } from 'lucide-react';
import { CompressedImage } from '../types';

interface CompressorProps {
  onSaveStats: (savedBytes: number, originalSize: number) => void;
  brandName: string;
  heroTitle: string;
  heroSub: string;
}

export default function Compressor({ onSaveStats, brandName, heroTitle, heroSub }: CompressorProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [compressedList, setCompressedList] = useState<CompressedImage[]>([]);
  const [quality, setQuality] = useState<number>(80);
  const [targetFormat, setTargetFormat] = useState<string>('image/webp'); // 'original' | 'image/jpeg' | 'image/png' | 'image/webp'
  const [scaleRatio, setScaleRatio] = useState<number>(1); // 1 = 100%, 0.75 = 75%, etc.
  const [customWidth, setCustomWidth] = useState<string>('');
  const [customHeight, setCustomHeight] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);
  const [compareSliderPos, setCompareSliderPos] = useState<number>(50); // 0-100%
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  // Clear everything
  const handleClearAll = () => {
    setSelectedFiles([]);
    setCompressedList([]);
    setActivePreviewId(null);
  };

  // Drag and drop events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (dropZoneRef.current) {
      dropZoneRef.current.classList.add('border-emerald-500', 'bg-emerald-50/10');
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    if (dropZoneRef.current) {
      dropZoneRef.current.classList.remove('border-emerald-500', 'bg-emerald-50/10');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (dropZoneRef.current) {
      dropZoneRef.current.classList.remove('border-emerald-500', 'bg-emerald-50/10');
    }
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files: File[] = [];
      for (let i = 0; i < e.dataTransfer.files.length; i++) {
        const file = e.dataTransfer.files[i];
        if (file.type.match('image.*')) {
          files.push(file);
        }
      }
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files: File[] = [];
      for (let i = 0; i < e.target.files.length; i++) {
        const file = e.target.files[i];
        if (file.type.match('image.*')) {
          files.push(file);
        }
      }
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const handleTriggerUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Natively compression algorithm
  const compressImage = async (file: File): Promise<CompressedImage> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          // Calculate scale dimensions
          let targetWidth = img.width * scaleRatio;
          let targetHeight = img.height * scaleRatio;

          // Override with custom width or height if provided
          if (customWidth) {
            const parsedW = parseInt(customWidth, 10);
            if (!isNaN(parsedW) && parsedW > 0) {
              const ratio = parsedW / img.width;
              targetWidth = parsedW;
              targetHeight = img.height * ratio;
            }
          } else if (customHeight) {
            const parsedH = parseInt(customHeight, 10);
            if (!isNaN(parsedH) && parsedH > 0) {
              const ratio = parsedH / img.height;
              targetHeight = parsedH;
              targetWidth = img.width * ratio;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = targetWidth;
          canvas.height = targetHeight;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Canvas context could not be established'));
            return;
          }

          // Draw onto canvas
          ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

          // Get raw mime type
          let mime = targetFormat;
          if (targetFormat === 'original') {
            mime = file.type;
          }

          // Browser Canvas toDataURL
          const compressedDataUrl = canvas.toDataURL(mime, quality / 100);

          // Estimate file size based on Base64 string length
          // Base64 is ~33% larger than raw binary
          const head = 22; // "data:image/webp;base64," length
          const compressedSize = Math.round((compressedDataUrl.length - head) * 3 / 4);

          const savedBytes = Math.max(0, file.size - compressedSize);
          const savedPercentage = Math.round((savedBytes / file.size) * 100);

          const originalUrl = event.target?.result as string || '';

          // Create standard return model
          const result: CompressedImage = {
            id: Math.random().toString(36).substring(2, 9),
            name: file.name.replace(/\.[^/.]+$/, "") + (targetFormat === 'image/webp' ? '.webp' : targetFormat === 'image/jpeg' ? '.jpg' : targetFormat === 'image/png' ? '.png' : '_compressed' + file.name.substring(file.name.lastIndexOf('.'))),
            originalSize: file.size,
            compressedSize,
            originalUrl,
            compressedUrl: compressedDataUrl,
            originalWidth: img.width,
            originalHeight: img.height,
            compressedWidth: targetWidth,
            compressedHeight: targetHeight,
            format: mime.split('/')[1]?.toUpperCase() || 'WEBP',
            quality,
            progress: 100,
            status: 'completed',
            savedBytes,
            savedPercentage
          };

          resolve(result);
        };

        img.onerror = () => {
          reject(new Error('Invalid image asset loaded'));
        };
        img.src = event.target?.result as string;
      };
      reader.onerror = () => reject(new Error('File reader failed'));
      reader.readAsDataURL(file);
    });
  };

  // Trigger Bulk Compression
  const handleCompressAll = async () => {
    if (selectedFiles.length === 0) return;
    setIsProcessing(true);
    const tempArray: CompressedImage[] = [];

    try {
      setErrorMsg(null);
      for (const file of selectedFiles) {
        const compressed = await compressImage(file);
        tempArray.push(compressed);
        
        // Save stats to parent and localStorage for Admin Dashboard
        onSaveStats(compressed.savedBytes, compressed.originalSize);
      }
      setCompressedList(tempArray);
      if (tempArray.length > 0) {
        setActivePreviewId(tempArray[0].id);
      }
    } catch (e) {
      console.error(e);
      setErrorMsg('An error occurred during local image processing. Please ensure the selected files are valid image assets.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Download Individual Image
  const downloadImage = (img: CompressedImage) => {
    const link = document.createElement('a');
    link.href = img.compressedUrl;
    link.download = img.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Download All
  const handleDownloadAll = () => {
    compressedList.forEach(img => {
      downloadImage(img);
    });
  };

  const activeCompressed = compressedList.find(c => c.id === activePreviewId);

  // Helper to format bytes cleanly
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-white transition-colors duration-300 dark:bg-zinc-950">
      
      {/* Dynamic Homepage Title & Subtitle from Admin Settings */}
      <div className="text-center space-y-4 mb-16">
        <span className="inline-flex items-center space-x-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
          <Sparkles className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
          <span>Local Browser Engine (Private)</span>
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white max-w-3xl mx-auto leading-tight">
          {heroTitle || "Compress Images Without Losing Quality"}
        </h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-zinc-300 max-w-2xl mx-auto font-medium">
          {heroSub || "Free client-side image compression tool. Drop JPEG, PNG, or WebP files to optimize layout load speeds instantly."}
        </p>

        {/* Minimal Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 text-xs font-semibold text-gray-500 dark:text-zinc-400">
          <div className="flex items-center space-x-1.5 rounded-lg border border-gray-150 bg-slate-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Fast Compression</span>
          </div>
          <div className="flex items-center space-x-1.5 rounded-lg border border-gray-150 bg-slate-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            <span>Secure Client Execution</span>
          </div>
          <div className="flex items-center space-x-1.5 rounded-lg border border-gray-150 bg-slate-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            <span>No Server Upload</span>
          </div>
        </div>
      </div>

      {/* Error message banner */}
      {errorMsg && (
        <div className="mb-8 flex items-start space-x-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400 max-w-3xl mx-auto">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
          <div className="flex-1 text-xs font-semibold">
            {errorMsg}
          </div>
          <button 
            onClick={() => setErrorMsg(null)} 
            className="text-red-500 hover:text-red-700 dark:hover:text-red-300 font-bold text-xs"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Compressor Uploader Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Options/Dropzone Side panel - col-span-5 */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Uploader Box */}
          <div
            ref={dropZoneRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleTriggerUpload}
            className="group relative cursor-pointer rounded-2xl border-2 border-dashed border-gray-300 bg-white p-8 text-center transition-all duration-300 hover:border-emerald-500 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-emerald-400 dark:hover:bg-zinc-900/40"
            id="drag-and-drop-zone"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              multiple
              accept="image/png, image/jpeg, image/webp"
              className="hidden"
            />
            
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-slate-50 text-gray-500 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-50 group-hover:text-emerald-600 dark:bg-zinc-900 dark:group-hover:bg-emerald-950/40 dark:group-hover:text-emerald-400">
              <Upload className="h-6 w-6" />
            </div>

            <h3 className="mt-4 text-base font-bold text-gray-900 dark:text-white">
              Drag & drop images here
            </h3>
            <p className="mt-1.5 text-xs text-gray-500 dark:text-zinc-400">
              or <span className="font-semibold text-emerald-600 dark:text-emerald-400">browse folders</span>
            </p>
            <div className="mt-6 flex items-center justify-center gap-3 text-2xs font-extrabold uppercase tracking-widest text-gray-400">
              <span className="rounded bg-gray-100 px-2 py-1 dark:bg-zinc-900">png</span>
              <span className="rounded bg-gray-100 px-2 py-1 dark:bg-zinc-900">jpg</span>
              <span className="rounded bg-gray-100 px-2 py-1 dark:bg-zinc-900">webp</span>
            </div>
          </div>

          {/* Settings Box */}
          <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center space-x-2 border-b border-gray-100 pb-4 dark:border-zinc-900 mb-6 font-semibold">
              <Settings className="h-4.5 w-4.5 text-emerald-500" />
              <h2 className="text-sm font-bold text-gray-900 dark:text-white">Compression Presets</h2>
            </div>

            <div className="space-y-6">
              
              {/* Target Format converter */}
              <div>
                <label className="block text-2xs font-bold uppercase tracking-wider text-gray-500 dark:text-zinc-400 mb-2.5">
                  Output Format Converter
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'image/webp', label: 'WEBP' },
                    { id: 'image/jpeg', label: 'JPEG' },
                    { id: 'image/png', label: 'PNG' },
                    { id: 'original', label: 'KEEP' }
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setTargetFormat(f.id)}
                      className={`rounded-xl px-2.5 py-3 text-xs font-bold transition-all ${
                        targetFormat === f.id
                          ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                          : 'bg-slate-50 text-gray-600 hover:bg-slate-100 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality level slider */}
              <div>
                <div className="flex items-center justify-between text-2xs font-bold uppercase tracking-wider text-gray-500 dark:text-zinc-400 mb-2">
                  <span>Compression Quality</span>
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">{quality}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(parseInt(e.target.value, 10))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-emerald-600 dark:bg-zinc-800 dark:accent-emerald-400"
                />
                <div className="flex justify-between text-3xs font-medium text-gray-400 mt-1">
                  <span>Squeeze (90%)</span>
                  <span>Balance (80%)</span>
                  <span>Perfect Quality (100%)</span>
                </div>
              </div>

              {/* Scaling ratio selection */}
              <div>
                <label className="block text-2xs font-bold uppercase tracking-wider text-gray-500 dark:text-zinc-400 mb-2.5">
                  Dimension Resize Ratio
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { val: 1, label: '100% (Original)' },
                    { val: 0.75, label: '75%' },
                    { val: 0.5, label: '50% (Medium)' },
                    { val: 0.25, label: '25% (Small)' }
                  ].map(sc => (
                    <button
                      key={sc.val}
                      onClick={() => {
                        setScaleRatio(sc.val);
                        setCustomWidth('');
                        setCustomHeight('');
                      }}
                      className={`rounded-xl px-2 py-2 text-2xs font-extrabold transition-all leading-tight ${
                        scaleRatio === sc.val && !customWidth && !customHeight
                          ? 'bg-emerald-600 text-white shadow'
                          : 'bg-slate-50 text-gray-600 hover:bg-slate-100 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-850'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Width & Height option */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-3xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">Custom Width (px)</label>
                  <input
                    type="number"
                    value={customWidth}
                    onChange={(e) => {
                      setCustomWidth(e.target.value);
                      setCustomHeight('');
                    }}
                    placeholder="Width px"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-650"
                  />
                </div>
                <div>
                  <label className="block text-3xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">Custom Height (px)</label>
                  <input
                    type="number"
                    value={customHeight}
                    onChange={(e) => {
                      setCustomHeight(e.target.value);
                      setCustomWidth('');
                    }}
                    placeholder="Height px"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-650"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Active Processing State - col-span-7 */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* List of uploaded files to be compressed */}
          {selectedFiles.length > 0 && (
            <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3 dark:border-zinc-900">
                <div className="flex items-center space-x-2">
                  <FileImage className="h-5 w-5 text-emerald-500" />
                  <span className="text-sm font-bold text-gray-900 dark:text-white">Uploaded Queue ({selectedFiles.length})</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleClearAll}
                    className="flex items-center space-x-1 rounded-lg px-2.5 py-1.5 text-2xs font-extrabold uppercase tracking-wide text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Clear All</span>
                  </button>
                </div>
              </div>

              {/* Upload Item rows */}
              <div className="max-h-56 overflow-y-auto space-y-2.5 pr-2">
                {selectedFiles.map((f, i) => {
                  // Find if already compressed
                  const result = compressedList[i];
                  return (
                    <div key={i} className="flex items-center justify-between rounded-xl border border-gray-100 bg-slate-50 p-3 text-xs dark:border-zinc-900 dark:bg-zinc-900/60">
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-zinc-800 dark:text-emerald-400">
                          <FileImage className="h-4.5 w-4.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-gray-900 dark:text-white">{f.name}</p>
                          <p className="text-3s text-gray-400">{formatBytes(f.size)}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 shrink-0">
                        {result ? (
                          <div className="flex items-center space-x-2">
                            <span className="rounded bg-emerald-50 px-2 py-1 font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 text-3s">
                              -{result.savedPercentage}%
                            </span>
                            <span className="text-gray-400 font-mono text-3s">{formatBytes(result.compressedSize)}</span>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-3s italic">Ready</span>
                        )}
                        <button
                          onClick={() => {
                            setSelectedFiles(prev => prev.filter((_, idx) => idx !== i));
                            setCompressedList(prev => prev.filter((_, idx) => idx !== i));
                          }}
                          className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-red-500 dark:hover:bg-zinc-850"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action compress controls */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100 dark:border-zinc-900">
                <button
                  onClick={handleCompressAll}
                  disabled={isProcessing}
                  className="flex-1 flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-500 hover:to-teal-400 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                      <span>Optimizing Images Locally...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      <span>Process and Compress Queue</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

          {/* Interactive Quality Verification Slider box (Only loads once compression completes) */}
          {activeCompressed && (
            <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100 dark:border-zinc-900">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-emerald-500" />
                  <span className="text-sm font-bold text-gray-900 dark:text-white">Precision Comparison View</span>
                </div>
                <div className="flex space-x-1.5">
                  <button
                    onClick={() => downloadImage(activeCompressed)}
                    className="flex items-center space-x-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 text-2xs font-bold dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-emerald-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download (Save {formatBytes(activeCompressed.savedBytes)})</span>
                  </button>
                  {compressedList.length > 1 && (
                    <button
                      onClick={handleDownloadAll}
                      className="flex items-center space-x-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 text-2xs font-bold"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download All</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Compare original vs compressed size cards */}
              <div className="grid grid-cols-3 gap-3 text-center mb-6">
                <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-zinc-900/40">
                  <p className="text-3s font-bold text-gray-400 uppercase tracking-widest">Original</p>
                  <p className="text-sm font-extrabold text-gray-800 dark:text-white mt-1">{formatBytes(activeCompressed.originalSize)}</p>
                  <p className="text-3s text-gray-500 mt-0.5">{activeCompressed.originalWidth} x {activeCompressed.originalHeight}</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-zinc-900/40">
                  <p className="text-3s font-bold text-gray-400 uppercase tracking-widest">Compressed ({activeCompressed.format})</p>
                  <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{formatBytes(activeCompressed.compressedSize)}</p>
                  <p className="text-3s text-gray-500 mt-0.5">{Math.round(activeCompressed.compressedWidth)} x {Math.round(activeCompressed.compressedHeight)}</p>
                </div>
                <div className="rounded-xl bg-emerald-950 p-3.5 text-white">
                  <p className="text-3s font-bold text-emerald-300 uppercase tracking-widest">Total Savings</p>
                  <p className="text-sm font-extrabold text-emerald-400 mt-1">-{activeCompressed.savedPercentage}%</p>
                  <p className="text-3s text-emerald-300 mt-0.5">Saved {formatBytes(activeCompressed.savedBytes)}</p>
                </div>
              </div>

              {/* Fully interactive Left-Right split image compare slider */}
              <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-slate-100 aspect-video select-none dark:border-zinc-800" id="comparison-slider-container">
                {/* Original side (Left) */}
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src={activeCompressed.originalUrl}
                    alt="Original"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 rounded-md bg-zinc-900/60 px-2.5 py-1 text-4s font-bold text-white uppercase backdrop-blur">
                    Before (Original)
                  </div>
                </div>

                {/* Compressed side (Right overlay) */}
                <div 
                  className="absolute inset-y-0 right-0 overflow-hidden"
                  style={{ left: `${compareSliderPos}%` }}
                >
                  <div className="absolute inset-0 w-full h-full" style={{ width: '100%', transform: `translateX(-${compareSliderPos}%)` }}>
                    <div className="relative w-full h-full">
                      {/* Using the standard image compare bounds */}
                      <img
                        src={activeCompressed.compressedUrl}
                        alt="Compressed"
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 rounded-md bg-emerald-600/80 px-2.5 py-1 text-4s font-bold text-white uppercase backdrop-blur">
                        After (Optimized)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vertical handle slider bar */}
                <div 
                  className="absolute inset-y-0 w-1 bg-white cursor-ew-resize flex items-center justify-center pointer-events-none"
                  style={{ left: `${compareSliderPos}%` }}
                >
                  <div className="h-8 w-8 rounded-full bg-white text-gray-700 shadow-md border border-gray-150 flex items-center justify-center pointer-events-auto">
                    <Sliders className="h-4 w-4 text-emerald-600" />
                  </div>
                </div>

                {/* Transparency drag range overlay overlay */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={compareSliderPos}
                  onChange={(e) => setCompareSliderPos(parseInt(e.target.value, 10))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>

              {/* Thumbnails to Switch active compare item */}
              {compressedList.length > 1 && (
                <div className="mt-4">
                  <p className="text-3xs font-extrabold text-gray-400 uppercase mb-2">Switch Active Compare Preview:</p>
                  <div className="flex flex-wrap gap-2">
                    {compressedList.map((item, idx) => (
                      <button
                        key={item.id}
                        onClick={() => setActivePreviewId(item.id)}
                        className={`rounded-lg border p-1.5 flex items-center space-x-2 text-xs transition-all ${
                          activePreviewId === item.id
                            ? 'border-emerald-500 bg-emerald-50/25 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-300'
                            : 'border-gray-150 bg-white hover:border-gray-300 text-gray-600 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800'
                        }`}
                      >
                        <FileImage className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate max-w-28 text-3s">{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* Placeholder state */}
          {selectedFiles.length === 0 && (
            <div className="rounded-2xl border border-gray-150 bg-slate-50/50 p-12 text-center dark:border-zinc-800 dark:bg-zinc-900/20">
              <FileImage className="mx-auto h-12 w-12 text-gray-400 opacity-60" />
              <h3 className="mt-4 text-base font-bold text-gray-900 dark:text-white">Awaiting Image Workspace Upload</h3>
              <p className="mt-2 text-xs text-gray-500 dark:text-zinc-400 leading-relaxed max-w-sm mx-auto">
                No images are currently staging. Simply drag over files or browse legacy photos. All process operations run securely resident inside your browser window.
              </p>
            </div>
          )}

        </div>

      </div>

    </main>
  );
}
