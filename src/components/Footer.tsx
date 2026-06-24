import React, { useState } from 'react';
import { FileImage, ShieldCheck, Mail, ArrowRight, Github, Twitter, Linkedin, CheckCircle } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
  brandName: string;
}

export default function Footer({ setCurrentView, brandName }: FooterProps) {
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const handleNavClick = (viewId: string) => {
    setCurrentView(viewId);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      console.warn('[Footer] window.scrollTo failed:', e);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-white pt-16 pb-8 text-gray-500 transition-colors duration-300 dark:border-zinc-900 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          
          {/* Brand Info */}
          <div className="md:col-span-1">
            <div 
              onClick={() => handleNavClick('home')} 
              className="flex cursor-pointer items-center space-x-2 text-lg font-bold text-emerald-600 dark:text-emerald-400 mb-4"
              id="footer-logo"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow">
                <FileImage className="h-4 w-4" />
              </div>
              <span className="font-extrabold">{brandName}</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500 dark:text-zinc-400 mb-4">
              Premium browser-based utility providing instant, privacy-focused image compression. Your photographs never leave your physical device. No server uploads. Pure client-side speed.
            </p>
            <div className="flex sm:items-center space-x-4">
              <a href="#" className="rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-emerald-500 dark:hover:bg-zinc-900 dark:hover:text-emerald-400 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-emerald-500 dark:hover:bg-zinc-900 dark:hover:text-emerald-400 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-emerald-500 dark:hover:bg-zinc-900 dark:hover:text-emerald-400 transition-colors">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-900 uppercase dark:text-zinc-100 mb-4">
              Product
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => handleNavClick('home')} className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer">
                  Compressor Tool
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('features')} className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer">
                  Premium Features
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('pricing')} className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer">
                  Pricing Plans
                </button>
              </li>
            </ul>
          </div>

          {/* Company details */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-900 uppercase dark:text-zinc-100 mb-4">
              Security & Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer">
                  Get in Touch
                </button>
              </li>
              <li>
                <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-medium text-xs">HIPAA & GDPR Compliant</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-gray-900 uppercase dark:text-zinc-100 mb-4">
              Stay Updated
            </h3>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mb-3">
              Subscribe to our newsletter for image optimization tips and tech updates.
            </p>
            {subscribed ? (
              <div className="rounded-xl bg-emerald-50 p-4 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold">Subscribed successfully!</p>
                  <p className="text-2xs text-gray-500 dark:text-zinc-400 mt-0.5">Thanks for joining our tech newsletter.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="name@company.com"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-emerald-500 dark:focus:bg-zinc-850"
                  />
                  <button
                    type="submit"
                    className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-500 transition-colors"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Divider separator */}
        <div className="my-10 h-px bg-gray-100 dark:bg-zinc-900" />

        {/* Legal & Copyright credits */}
        <div className="flex flex-col items-center justify-between space-y-4 sm:flex-row sm:space-y-0 text-xs">
          <div className="text-gray-500 dark:text-zinc-400">
            &copy; {currentYear} {brandName}. All rights reserved. Locally executed for total file protection.
          </div>
          <div className="flex space-x-6">
            <button onClick={() => handleNavClick('privacy')} className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => handleNavClick('terms')} className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer">
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
