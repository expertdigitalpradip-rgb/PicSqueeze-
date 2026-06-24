import React, { useState } from 'react';
import { Check, ShieldCheck, HelpCircle, Star, X } from 'lucide-react';
import { PricingPlan } from '../types';

interface PricingProps {
  plans: PricingPlan[];
}

export default function Pricing({ plans }: PricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);

  return (
    <section className="bg-slate-50 py-20 transition-colors duration-300 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
            Transparent Tier Options
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Plans Suited for Designers and Large Teams
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-zinc-300">
            Stay free forever with offline processing, or unlock supercharged premium server processing templates for heavy industrial media assets.
          </p>

          {/* Billing active switcher */}
          <div className="mt-8 flex items-center justify-center space-x-4">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-emerald-600 text-white shadow shadow-emerald-500/10'
                  : 'bg-white text-gray-600 border border-gray-150 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                billingPeriod === 'yearly'
                  ? 'bg-emerald-600 text-white shadow shadow-emerald-500/10'
                  : 'bg-white text-gray-600 border border-gray-150 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300'
              }`}
            >
              Yearly Billing
              <span className="absolute -top-3 -right-6 rounded-full bg-amber-500 px-2 py-0.5 text-2xs font-extrabold uppercase text-white shadow">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch max-w-5xl mx-auto">
          {plans.map((plan) => {
            // Calculate price based on toggle
            let displayPrice = plan.price;
            if (billingPeriod === 'yearly' && plan.price !== 'Free' && !plan.price.includes('Custom')) {
              const basePrice = parseFloat(plan.price.replace('$', ''));
              if (!isNaN(basePrice)) {
                displayPrice = `$${Math.round(basePrice * 0.8)}`;
              }
            }

            return (
              <div 
                key={plan.id} 
                className={`flex flex-col justify-between rounded-2xl border bg-white p-8 transition-all duration-300 relative ${
                  plan.isPopular
                    ? 'border-emerald-500 shadow-md shadow-emerald-500/10 dark:border-emerald-500 dark:bg-zinc-950'
                    : 'border-gray-150 shadow-sm hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950'
                }`}
                id={`pricing-card-${plan.id}`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center space-x-1 rounded-full bg-emerald-600 px-3 py-1 text-3xs font-black uppercase tracking-wider text-white shadow-md">
                    <Star className="h-3 w-3 fill-current" />
                    <span>Most Popular Tier</span>
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider">{plan.name}</h3>
                  <p className="mt-2 text-xs text-gray-500 dark:text-zinc-400">{plan.description}</p>
                  
                  {/* Price display */}
                  <div className="mt-6 flex items-baseline">
                    <span className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                      {displayPrice}
                    </span>
                    {plan.price !== 'Free' && !plan.price.includes('Contact') && (
                      <span className="ml-1 text-sm text-gray-500 dark:text-zinc-400">
                        /{billingPeriod === 'monthly' ? 'mo' : 'yr'}
                      </span>
                    )}
                  </div>

                  {/* Bullet list */}
                  <ul className="mt-8 space-y-4">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-3 text-xs text-gray-600 dark:text-zinc-300">
                        <Check className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 dark:border-zinc-900">
                  <button
                    onClick={() => setCheckoutMessage(`Connecting with secure sandbox checkout flow for the "${plan.name}" plan. In production, this directs users to secure Stripe processing gateways.`)}
                    className={`w-full rounded-xl py-3 text-xs font-bold transition-all ${
                      plan.isPopular
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                        : 'bg-slate-50 hover:bg-slate-100 text-gray-900 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-850'
                    }`}
                  >
                    {plan.price === 'Free' ? 'Sign up (Local Free)' : 'Start Free Trial'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ helper footer */}
        <div className="mt-16 text-center text-xs text-gray-400">
          <p>All compression core utilities run fully client-side. Upgrade plans only if you require batch limits removal or priority cloud archiving.</p>
        </div>

        {/* Safe Sandbox Modal Alert */}
        {checkoutMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800">
              <button 
                onClick={() => setCheckoutMessage(null)} 
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-extrabold text-gray-900 dark:text-white">Sandbox Checkout Flow</h4>
              </div>

              <p className="text-xs text-gray-600 dark:text-zinc-350 leading-relaxed mb-6">
                {checkoutMessage}
              </p>

              <button 
                onClick={() => setCheckoutMessage(null)} 
                className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 py-2.5 text-xs font-bold text-white transition-colors"
              >
                Acknowledge & Continue
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
