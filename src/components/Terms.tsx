import React from 'react';
import { FileText, CheckCircle2 } from 'lucide-react';

export default function Terms() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 bg-white transition-colors duration-300 dark:bg-zinc-950 text-gray-800 dark:text-zinc-200">
      <div className="space-y-4 text-center mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
          Terms & Conditions
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          Last Updated: June 2026. Standard Fair-Use Guidelines.
        </p>
      </div>

      <div className="rounded-2xl bg-zinc-50 p-6 dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 mb-8 flex items-start space-x-4">
        <FileText className="h-6 w-6 text-gray-600 dark:text-zinc-400 shrink-0 mt-0.5" />
        <div>
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Agreement to Terms</h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed mt-1">
            By running sandboxed actions on our web pages, you unequivocally accept our operational standard formats. If you reject these protocols, please refrain from loading these canvas scripts.
          </p>
        </div>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm leading-relaxed text-gray-600 dark:text-zinc-300">
        
        <section>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">1. Fair License & Usage Limits</h3>
          <p>
            Our online compression system is provided on an "as-is" basis for general, individual, and commercial workflow optimization. No automated scrapers, parallel browser automation bots, or denial-of-service canvas triggers are permitted on this client application.
          </p>
        </section>

        <section>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">2. Liability Limitation</h3>
          <p>
            Because all script algorithms execute completely resident on your local hardware client workspace, we assume zero accountability or operational liability for hardware slowdowns, memory warnings, data loss, browser-related canvas distortions, or corrupted exports. The user is strictly urged to hold backups of raw uncompressed photos prior to submitting them to browser-side buffer processing.
          </p>
        </section>

        <section>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">3. Intellectual Ownership</h3>
          <p>
            Your uploaded graphical photography remains entirely yours. We claim absolutely no ownership, secondary copyright usage licenses, or database permissions over your graphic assets. 
          </p>
        </section>

        <section>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">4. Plan Subscriptions</h3>
          <p>
            Any listed premium plan packages represent hypothetical professional tier outlines meant for SaaS demonstrations. All local core utilities stay indefinitely free-of-charge with no microtransactions.
          </p>
        </section>

      </div>
    </article>
  );
}
