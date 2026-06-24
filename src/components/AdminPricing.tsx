import React, { useState, useEffect } from 'react';
import { 
  DollarSign, Plus, Save, Trash2, Edit, CheckSquare, 
  Sparkles, ToggleLeft, ToggleRight, X, AlertCircle
} from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { PricingPlan } from '../types';

interface PricingProps {
  triggerToast: (txt: string) => void;
  setConfirmDialog: (dialog: { text: string; onConfirm: () => void } | null) => void;
}

export default function AdminPricing({ triggerToast, setConfirmDialog }: PricingProps) {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
  const [isCreating, setIsCreating] = useState<boolean>(false);

  const emptyPlan: PricingPlan = {
    id: '',
    name: '',
    price: '$0',
    period: 'month',
    isPopular: false,
    description: '',
    features: ['Standard client optimization', 'Max queue volume limit']
  };

  const [formState, setFormState] = useState<PricingPlan>({ ...emptyPlan });
  const [featureInput, setFeatureInput] = useState<string>('');

  useEffect(() => {
    setPlans(cmsDb.getPricingPlans());
  }, []);

  const refreshList = () => {
    setPlans(cmsDb.getPricingPlans());
  };

  const handleEdit = (plan: PricingPlan) => {
    setEditingPlan(plan);
    setFormState({ ...plan });
    setIsCreating(false);
  };

  const handleCreateNew = () => {
    setIsCreating(true);
    setEditingPlan(null);
    setFormState({
      ...emptyPlan,
      id: 'plan-' + Math.random().toString(36).substring(2, 9)
    });
  };

  const handleCancel = () => {
    setEditingPlan(null);
    setIsCreating(false);
    setFormState({ ...emptyPlan });
    setFeatureInput('');
  };

  const handleChange = (field: keyof PricingPlan, value: any) => {
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Feature list controls
  const handleAddFeature = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = featureInput.trim();
      if (val && !formState.features.includes(val)) {
        handleChange('features', [...formState.features, val]);
      }
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (feat: string) => {
    handleChange('features', formState.features.filter(f => f !== feat));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.price) {
      triggerToast('Name and price value are strictly required.');
      return;
    }

    cmsDb.savePricingPlan(formState);
    refreshList();
    handleCancel();
    triggerToast('Billing plans updated.');
  };

  const handleDelete = (id: string, name: string) => {
    setConfirmDialog({
      text: `Are you sure you want to permanently delete plan "${name}"? This will modify pricing subscription tiers.`,
      onConfirm: () => {
        cmsDb.deletePricingPlan(id);
        refreshList();
        setConfirmDialog(null);
        triggerToast('Pricing plan deleted.');
      }
    });
  };

  return (
    <div className="space-y-8 animate-fade-in text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <span>Subscription pricing tiers</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              Billing setups
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Configure subscription plans, toggling popular banners, adjusting price matrices, and updating feature checklists.</p>
        </div>

        {!editingPlan && !isCreating && (
          <button
            onClick={handleCreateNew}
            className="mt-4 sm:mt-0 flex items-center space-x-1.5 rounded-xl bg-gray-900 text-white px-4 py-2.5 text-xs font-bold hover:bg-gray-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-gray-100 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Create Plan Option</span>
          </button>
        )}
      </div>

      {editingPlan || isCreating ? (
        /* Plan creator overlay */
        <form onSubmit={handleSave} className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-900">
            <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
              {isCreating ? 'Configure Billing Tier' : `Edit Pricing Tier: ${editingPlan?.name}`}
            </h3>
            <button type="button" onClick={handleCancel} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Plan Name */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Plan Name</label>
              <input 
                type="text"
                required
                placeholder="e.g., Squeeze Pro"
                value={formState.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 font-bold"
              />
            </div>

            {/* Price value */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Price Amount (include symbol)</label>
              <input 
                type="text"
                required
                placeholder="e.g. $9"
                value={formState.price}
                onChange={(e) => handleChange('price', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:focus:border-emerald-500 font-mono font-bold"
              />
            </div>

            {/* Billing Period */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Billing cycle</label>
              <input 
                type="text"
                required
                placeholder="month, year, or forever"
                value={formState.period}
                onChange={(e) => handleChange('period', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Description */}
            <div>
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Subscription Pitch Description</label>
              <textarea 
                rows={3}
                placeholder="State who this specific performance tier serves..."
                value={formState.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />

              {/* Is Popular toggle */}
              <div className="mt-5 flex items-center justify-between font-bold text-gray-700 dark:text-zinc-300">
                <div>
                  <p>Popular / Featured Badge Highlight</p>
                  <span className="text-4xs text-gray-400 block font-normal">Adds visual border highlights and popular marketing ribbons.</span>
                </div>
                <input 
                  type="checkbox"
                  checked={formState.isPopular}
                  onChange={(e) => handleChange('isPopular', e.target.checked)}
                  className="h-4.5 w-4.5 accent-emerald-500 rounded"
                />
              </div>
            </div>

            {/* Feature lists additions */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/40 p-4.5 dark:border-zinc-900 dark:bg-zinc-900/10 space-y-3.5">
              <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500">Plan Feature Checklist Perks (Press Enter)</label>
              
              <input 
                type="text"
                placeholder="Add a pricing feature perk..."
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyDown={handleAddFeature}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs text-gray-950 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />

              <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                {formState.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-white px-3 py-1.5 rounded-lg border border-gray-150 text-3xs font-medium dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300">
                    <span className="truncate flex-1 pr-2">{feat}</span>
                    <button type="button" onClick={() => handleRemoveFeature(feat)} className="text-red-600 hover:opacity-85 font-black text-xs">×</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Save Action Footer */}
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
              <span>Save Pricing Tier</span>
            </button>
          </div>
        </form>
      ) : (
        /* Plan lists display cards */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`rounded-2xl border bg-white p-5 dark:bg-zinc-950/40 relative flex flex-col justify-between ${
                plan.isPopular 
                  ? 'border-emerald-500 shadow-md shadow-emerald-500/5' 
                  : 'border-gray-150 dark:border-zinc-850'
              }`}
            >
              {plan.isPopular && (
                <span className="absolute top-3 right-3 rounded bg-emerald-600 px-2 py-0.5 text-4xs font-extrabold text-white uppercase tracking-wider">
                  Featured Tier
                </span>
              )}

              <div>
                <h3 className="font-extrabold text-sm text-gray-990 dark:text-white uppercase tracking-wider">{plan.name}</h3>
                <p className="text-gray-400 mt-1 truncate font-medium">{plan.description}</p>
                
                <div className="my-4.5 flex items-baseline">
                  <span className="text-2xl font-black text-gray-950 dark:text-white">{plan.price}</span>
                  <span className="text-3xs text-gray-400 ml-1 font-semibold">/{plan.period}</span>
                </div>

                <div className="space-y-2 pb-4 border-b border-gray-50 dark:border-zinc-900 font-medium text-gray-600 dark:text-zinc-400">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-3xs">
                      <CheckSquare className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons footer */}
              <div className="flex items-center space-x-2.5 mt-5">
                <button
                  onClick={() => handleEdit(plan)}
                  className="flex-1 flex items-center justify-center space-x-1 border hover:bg-gray-50 rounded-xl py-2 font-bold dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-zinc-100"
                >
                  <Edit className="h-3.5 w-3.5" />
                  <span>Configure Tiers</span>
                </button>
                
                {plan.id !== 'plan-free' && plan.id !== 'plan-pro' && (
                  <button
                    onClick={() => handleDelete(plan.id, plan.name)}
                    className="p-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl dark:border-zinc-800"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
