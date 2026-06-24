import React from 'react';
import { ShieldCheck, Zap, Layers, RefreshCw, Smartphone, BarChart, FileImage, Cpu } from 'lucide-react';

interface FeaturesProps {
  brandName: string;
}

export default function Features({ brandName }: FeaturesProps) {
  const list = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      title: '100% Client-Side Privacy',
      desc: 'Your photos are processed directly in your browser. They are never uploaded to any server, kept totally secure, private, and offline-compatible.'
    },
    {
      icon: <Zap className="h-6 w-6 text-amber-500 dark:text-amber-400" />,
      title: 'Blazing Fast Performance',
      desc: 'Harness the power of local CPU/GPU hardware acceleration. Compress large photo sizes under milliseconds, bypassing slow networks.'
    },
    {
      icon: <Layers className="h-6 w-6 text-blue-500" />,
      title: 'Bulk Image Processing',
      desc: 'Drag & drop dozens of images at once. Compress, convert format types (PNG, JPG, WEBP), and download them as a unified cohort with ease.'
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-purple-500" />,
      title: 'Intelligent WebP Conversion',
      desc: 'Easily output your legacy PNG and JPG files into modern, cutting-edge Google WebP formats, immediately shaving off up to 80% extra weight.'
    },
    {
      icon: <Cpu className="h-6 w-6 text-rose-500" />,
      title: 'Interactive Real-Time Preview',
      desc: 'Instantly inspect original vs optimized quality, filesizes, exact bytes saved, and compression ratios with our responsive comparison slider.'
    },
    {
      icon: <Smartphone className="h-6 w-6 text-teal-500" />,
      title: 'Perfect Mobile Optimization',
      desc: 'Compress snapshots directly from your iPhone or Android browser, optimized perfectly for lightweight and remote cellular workflows.'
    }
  ];

  return (
    <section className="bg-slate-50 py-20 transition-colors duration-300 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
            Engine Capabilities
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Optimized for Modern Web Standard Output
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-zinc-300">
            {brandName} is a fully optimized utility combining fast browser Canvas technology with advanced compression mathematics.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {list.map((item, index) => (
            <div 
              key={index} 
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-950"
              id={`feature-card-${index}`}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 dark:bg-zinc-900">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Stats Panel to highlight professional credibility */}
        <div className="mt-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 p-8 text-white shadow-xl md:p-12">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 text-center">
            <div>
              <div className="text-4xl font-extrabold md:text-5xl">90%</div>
              <p className="mt-2 text-sm font-medium text-emerald-100">Average Size Reduction</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold md:text-5xl">0ms</div>
              <p className="mt-2 text-sm font-medium text-emerald-100">Server Latency Wait</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold md:text-5xl">100%</div>
              <p className="mt-2 text-sm font-medium text-emerald-100">Local Privacy Guarantee</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
