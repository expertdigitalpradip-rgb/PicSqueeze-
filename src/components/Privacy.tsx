import React from 'react';
import { ServerOff } from 'lucide-react';

export default function Privacy() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 bg-white transition-colors duration-300 dark:bg-zinc-950 text-gray-800 dark:text-zinc-200">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          Last Updated: June 2026. Next-Gen Privacy Commitments.
        </p>
      </div>

      <div className="rounded-2xl bg-emerald-50 p-6 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 mb-8 flex items-start space-x-4">
        <ServerOff className="h-6 w-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <h2 className="text-sm font-bold text-emerald-900 dark:text-emerald-300">Core Client-Side Manifesto</h2>
          <p className="text-xs text-emerald-800 dark:text-emerald-400 leading-relaxed mt-1">
            Our technology has been engineered entirely to prevent server communication. Your upload activities, raw buffers, canvas manipulations, and download packages remain in-memory inside your personal browser window. We never capture, record, or proxy your files or personal meta-information.
          </p>
        </div>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm leading-relaxed text-gray-600 dark:text-zinc-300">
        
        <section>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">1. Information Collection</h3>
          <p>
            Because we do not use databases, tracking servers, or log aggregation pipelines for individual file tasks, we collect zero custom files. We do not store or examine your photos. When you input graphics, our client engine executes JavaScript canvas buffers, compresses the matrix, and prompt-triggers a standard browser blob download task.
          </p>
        </section>

        <section>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">2. Local Storage Variables</h3>
          <p>
            To enhance standard user operational experience, we utilize your client's local persistent environment features (such as <code>localStorage</code>) to store your historical compression volumes (how many items optimized, total bytes compressed) and to keep track of basic dashboard setups. This stays strictly in your computer and can be purged instantly by clearing browser site storage.
          </p>
        </section>

        <section>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">3. Non-Relational Analytics</h3>
          <p>
            We record simple anonymous visits statistics solely for SaaS planning. No IP footprints, geolocation credentials, or physical addresses are recorded or linked directly.
          </p>
        </section>

        <section>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">4. Complete Security Protocol</h3>
          <p>
            Our core workspace and script layers use modern sandboxed browser runtimes to maintain full isolation. This guarantees total immunity against classical cloud hacks, database leakage breaches, and API hijack vectors.
          </p>
        </section>

      </div>
    </article>
  );
}
