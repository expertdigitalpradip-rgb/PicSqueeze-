import React, { useState } from 'react';
import { Sun, Moon, Menu, X, Shield, Lock, FileImage, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  brandName: string;
}

export default function Navbar({ currentView, setCurrentView, darkMode, setDarkMode, brandName }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Features' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'about', label: 'About Us' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (viewId: string) => {
    setCurrentView(viewId);
    setIsOpen(false);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      console.warn('[Navbar] window.scrollTo failed:', e);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex cursor-pointer items-center space-x-2 text-xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400"
            id="navbar-logo"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-md shadow-emerald-500/25">
              <FileImage className="h-5 w-5" />
            </div>
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent font-extrabold dark:from-emerald-400 dark:to-teal-300">
              {brandName}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-medium transition-all duration-200 outline-none ${
                  currentView === item.id || (item.id === 'home' && (currentView === 'privacy' || currentView === 'terms'))
                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                    : 'text-gray-600 hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
                {(currentView === item.id) && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-emerald-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Utilities & Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors duration-200"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              id="theme-toggle-desktop"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Admin Panel Button */}
            <button
              onClick={() => handleNavClick('admin')}
              className={`flex items-center space-x-1.5 rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border ${
                currentView === 'admin'
                  ? 'bg-zinc-900 border-zinc-900 text-white dark:bg-white dark:border-white dark:text-zinc-950'
                  : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200 hover:border-emerald-300 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-100'
              }`}
              id="nav-admin"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Admin Panel</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors duration-200"
              id="theme-toggle-mobile"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-xl p-2 text-gray-600 hover:bg-gray-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              id="menu-toggle-mobile"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-2 pt-2 pb-4 shadow-lg dark:border-zinc-900 dark:bg-zinc-950" id="mobile-menu-drawer">
          <div className="space-y-1 px-2 pt-2 pb-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full rounded-xl px-4 py-3 text-left text-base font-medium transition-all ${
                  currentView === item.id
                    ? 'bg-emerald-50 text-emerald-600 dark:bg-zinc-900 dark:text-emerald-400 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-emerald-400'
                }`}
                id={`mobile-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <div className="h-px bg-gray-100 my-3 dark:bg-zinc-900" />
            <button
              onClick={() => handleNavClick('admin')}
              className={`flex w-full items-center justify-center space-x-2 rounded-xl px-4 py-3 text-center text-sm font-semibold transition-all ${
                currentView === 'admin'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-zinc-900 dark:text-zinc-100'
              }`}
              id="mobile-nav-admin"
            >
              <Lock className="h-4 w-4" />
              <span>Admin Dashboard</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
