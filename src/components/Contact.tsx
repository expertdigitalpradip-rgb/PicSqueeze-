import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Smartphone } from 'lucide-react';
import { ContactMessage } from '../types';

interface ContactProps {
  onSendMessage: (msg: Omit<ContactMessage, 'id' | 'date' | 'isRead'>) => void;
}

export default function Contact({ onSendMessage }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    onSendMessage({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message
    });

    setSentSuccess(true);
    setFormData({
      name: '',
      email: '',
      subject: 'General Inquiry',
      message: ''
    });

    setTimeout(() => {
      setSentSuccess(false);
    }, 5000);
  };

  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
            Support Desk
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Get in Touch Instantly
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-zinc-300">
            Have feature suggestions, engineering questions, or enterprise integration API requirements? Shoot us a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          
          {/* Quick contact details sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="rounded-2xl border border-gray-150 bg-slate-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Contact Quick Reference</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow shadow-emerald-500/20">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Email Address</h4>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">support@picsqueeze.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow shadow-emerald-500/20">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Direct Phone Lines</h4>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">+1 (800) 555-SQZ</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow shadow-emerald-500/20">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Global Headquarters</h4>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">San Francisco, CA 94103</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-950 p-6 text-white text-center">
              <h4 className="font-bold text-sm">Need a Custom API SDK?</h4>
              <p className="text-xs text-emerald-300 mt-2">We support enterprise server implementations. Contact us to learn more about private sandboxed instances.</p>
            </div>
          </div>

          {/* Core Interactive Contact Form */}
          <div className="lg:col-span-2 rounded-2xl border border-gray-150 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950 shadow-sm">
            {sentSuccess && (
              <div className="mb-6 flex items-center space-x-3 rounded-xl bg-emerald-50 p-4 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-sm font-medium">Message sent successfully! The admin has received your inquiry to review inside the Admin Panel.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-650 dark:focus:border-emerald-500 dark:focus:bg-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@business.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-650 dark:focus:border-emerald-500 dark:focus:bg-zinc-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400 mb-2">
                  Inquiry Topic
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-950 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 dark:focus:bg-zinc-900"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Feature Suggestion">Feature Suggestion</option>
                  <option value="Bug Report">Bug Report / Technical Issue</option>
                  <option value="Enterprise Solution">Enterprise Solution Licensing</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400 mb-2">
                  Detailed Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detail your request..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-650 dark:focus:border-emerald-500 dark:focus:bg-zinc-900"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 hover:from-emerald-500 hover:to-teal-400 focus:outline-none"
              >
                <Send className="h-4 w-4" />
                <span>Submit Form Message</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
