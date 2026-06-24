import React from 'react';
import { ShieldCheck, Heart, Users, FileImage } from 'lucide-react';

interface AboutProps {
  brandName: string;
}

export default function About({ brandName }: AboutProps) {
  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          
          {/* Text block */}
          <div className="space-y-6">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              Our Vision
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
              Why We Engineered {brandName}
            </h2>
            <p className="text-lg text-gray-600 dark:text-zinc-300 leading-relaxed">
              In a digital age marked by massive bloated image assets and escalating cloud egress costs, standard developers, bloggers, and designers need simple tools that respect their data.
            </p>
            <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
              However, most web-based compressors upload metadata and heavy photo payloads to opaque servers, posing clear risks to proprietary graphics, personal photos, and enterprise collateral files.
            </p>
            
            {/* Visual key points */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-4">
              <div className="flex items-start space-x-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Zero Cloud Leak</h4>
                  <p className="text-xs text-gray-500 dark:text-zinc-400">Total offline state isolation.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  <Heart className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Forever Free & Clean</h4>
                  <p className="text-xs text-gray-500 dark:text-zinc-400">Ad-free performance utilities.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical side panel - beautiful card mockup */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-teal-400 opacity-10 blur-3xl" />
            <div className="relative rounded-2xl border border-gray-100 bg-slate-50 p-8 shadow-inner dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="rounded-xl bg-white p-6 shadow-md dark:bg-zinc-950">
                <div className="flex items-center space-x-3 border-b border-gray-150 pb-4 dark:border-zinc-800">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                  <div className="h-2 w-40 rounded-full bg-gray-100 dark:bg-zinc-900 ml-4" />
                </div>
                <div className="pt-6 text-center space-y-4">
                  <FileImage className="mx-auto h-16 w-16 text-emerald-500 opacity-60" />
                  <div className="text-sm font-bold dark:text-white">Local Sandbox Sandbox</div>
                  <div className="mx-auto h-2.5 w-5/6 rounded-full bg-slate-100 dark:bg-zinc-900" />
                  <div className="mx-auto h-2 w-4/6 rounded-full bg-slate-100 dark:bg-zinc-900" />
                  <div className="mx-auto h-2 w-1/2 rounded-full bg-slate-100 dark:bg-zinc-900" />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Short Mission details */}
        <div className="mt-20 border-t border-gray-100 pt-12 text-center dark:border-zinc-900">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Loved by web workers everywhere</p>
          <div className="mt-4 flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale filter dark:invert">
            <span className="text-sm font-bold tracking-tight text-gray-500">INDIEHACKERS</span>
            <span className="text-sm font-bold tracking-tight text-gray-500">PRODUCTHUNT</span>
            <span className="text-sm font-bold tracking-tight text-gray-500">VITE COMMUNITY</span>
          </div>
        </div>

      </div>
    </section>
  );
}
