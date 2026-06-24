import React from 'react';
import { 
  BarChart, FileText, BookOpen, Image, Search, Sliders, DollarSign, Users, 
  Mail, Settings, LogOut, ChevronRight, User, ShieldAlert
} from 'lucide-react';
import { UserAccount } from '../types';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  currentUser: UserAccount | null;
  onLogout: () => void;
}

export default function AdminSidebar({ activeSection, setActiveSection, currentUser, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: BarChart },
    { id: 'pages', label: 'Manage Pages', icon: FileText },
    { id: 'blogs', label: 'Blog System', icon: BookOpen },
    { id: 'media', label: 'Media Library', icon: Image },
    { id: 'seo', label: 'SEO Config', icon: Search },
    { id: 'compressor', label: 'Toolkit Setup', icon: Sliders },
    { id: 'pricing', label: 'Subscription Plans', icon: DollarSign },
    { id: 'users', label: 'User & Audit Logs', icon: Users },
    { id: 'contact', label: 'Contact Inbox', icon: Mail },
    { id: 'settings', label: 'Website Brand', icon: Settings },
  ];

  return (
    <aside className="w-full lg:w-64 flex flex-col shrink-0 border-r border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 py-6">
      {/* Brand Header */}
      <div className="px-6 mb-8 flex items-center space-x-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-900 text-white dark:bg-white dark:text-zinc-950 shadow-md">
          <Sliders className="h-4.5 w-4.5 text-emerald-400 dark:text-emerald-600" />
        </div>
        <div>
          <span className="font-extrabold text-sm text-gray-900 dark:text-white uppercase tracking-wider block">CMS Panel</span>
          <span className="text-3xs text-gray-400 dark:text-zinc-500 block uppercase font-semibold">PicSqueeze Engine</span>
        </div>
      </div>

      {/* Profile summary card */}
      {currentUser && (
        <div className="mx-4 mb-6 rounded-xl bg-gray-50 border border-gray-100 p-3.5 dark:bg-zinc-900/50 dark:border-zinc-800/40">
          <div className="flex items-center space-x-3">
            <img 
              src={currentUser.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"} 
              alt={currentUser.name} 
              className="h-8 w-8 rounded-full object-cover border border-gray-200 dark:border-zinc-800"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-black text-gray-900 dark:text-white truncate">{currentUser.name}</h4>
              <p className="text-3xs text-emerald-600 dark:text-emerald-400 font-extrabold uppercase tracking-widest">{currentUser.role}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation list */}
      <nav className="flex-1 space-y-1 px-3">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-gray-900 text-white dark:bg-zinc-800 dark:text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <IconComponent className={`h-4 w-4 shrink-0 ${isActive ? 'text-emerald-400' : 'text-gray-400 group-hover:text-gray-500'}`} />
                <span>{item.label}</span>
              </div>
              {isActive && <ChevronRight className="h-3 w-3 text-emerald-400" />}
            </button>
          );
        })}
      </nav>

      {/* Logout control */}
      <div className="px-3 mt-auto pt-6 border-t border-gray-100 dark:border-zinc-900">
        <button
          onClick={onLogout}
          className="flex w-full items-center space-x-2.5 rounded-xl px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-150"
        >
          <LogOut className="h-4 w-4" />
          <span>Exit Administrator</span>
        </button>
      </div>
    </aside>
  );
}
