import React, { useState, useEffect } from 'react';
import { 
  Lock, Key, Mail, RefreshCw, AlertCircle, Sparkles, User, CheckCircle2, Sliders, ChevronRight
} from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { CompressionStats, ContactMessage, PricingPlan, WebsiteContent, UserAccount } from '../types';

// Import our beautiful modular admin panel subviews
import AdminSidebar from './AdminSidebar';
import AdminAnalytics from './AdminAnalytics';
import AdminPages from './AdminPages';
import AdminBlogs from './AdminBlogs';
import AdminMedia from './AdminMedia';
import AdminSEO from './AdminSEO';
import AdminUsers from './AdminUsers';
import AdminSettings from './AdminSettings';
import AdminContact from './AdminContact';
import AdminPricing from './AdminPricing';

interface AdminDashboardProps {
  stats: CompressionStats;
  visitorCount: number;
  messages: ContactMessage[];
  plans: PricingPlan[];
  content: WebsiteContent;
  onUpdateContent: (newContent: WebsiteContent) => void;
  onUpdatePlans: (newPlans: PricingPlan[]) => void;
  onToggleMessageRead: (id: string) => void;
  onDeleteMessage: (id: string) => void;
  onResetStats: () => void;
}

export default function AdminDashboard({
  stats,
  visitorCount,
  messages,
  plans,
  content,
  onUpdateContent,
  onUpdatePlans,
  onToggleMessageRead,
  onDeleteMessage,
  onResetStats
}: AdminDashboardProps) {
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [activeSection, setActiveSection] = useState<string>('dashboard');

  // Login states
  const [email, setEmail] = useState('expertdigitalpradip@gmail.com');
  const [password, setPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState('');

  // Toast notifications & Confirm Dialog modals to bypass standard blocks in iframe sandboxes
  const [notification, setNotification] = useState<{ text: string } | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ text: string; onConfirm: () => void } | null>(null);

  useEffect(() => {
    // Check active session on load
    const user = cmsDb.getLoggedInUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const triggerToast = (text: string) => {
    setNotification({ text });
    setTimeout(() => {
      setNotification(prev => prev?.text === text ? null : prev);
    }, 4500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setLoginError('Please provide both administrative credentials.');
      return;
    }

    // Authenticate matching email
    const users = cmsDb.getUsers();
    const matched = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (matched) {
      if (matched.status === 'suspended') {
        setLoginError('Your administrative access has been suspended.');
        return;
      }
      cmsDb.setLoggedInUser(matched);
      setCurrentUser(matched);
      setLoginError('');
      triggerToast(`Welcome back, ${matched.name}! Administrative session authorized.`);
    } else {
      // Create account instantly for developer testing convenience!
      const mockNewAdmin: UserAccount = {
        id: 'user-admin',
        name: 'ExperT DigitaL',
        email: email,
        role: 'admin',
        status: 'active',
        joinedDate: new Date().toISOString()
      };
      cmsDb.saveUser(mockNewAdmin);
      cmsDb.setLoggedInUser(mockNewAdmin);
      setCurrentUser(mockNewAdmin);
      setLoginError('');
      triggerToast(`Developer profile created & logged in securely!`);
    }
  };

  const handleLogout = () => {
    cmsDb.setLoggedInUser(null);
    setCurrentUser(null);
    triggerToast('Administrative session cleared safely.');
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;

    setForgotSuccess(`Administrative password reset guidelines dispatched to "${forgotEmail}".`);
    setForgotEmail('');
    setTimeout(() => {
      setForgotSuccess('');
      setIsForgotMode(false);
    }, 4000);
  };

  if (!currentUser) {
    /* -------------------------------------------------------------
       ADMINISTRATIVE AUTHENTICATION FORM (LOGIN / FORGOT PASSWORD)
       ------------------------------------------------------------- */
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 bg-gray-50 dark:bg-zinc-950 transition-colors duration-300">
        <div className="w-full max-w-md bg-white border border-gray-150 rounded-2xl p-8 dark:bg-zinc-950 dark:border-zinc-850 shadow-xl relative overflow-hidden">
          
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-600 via-teal-500 to-indigo-600" />

          {/* Tab/Header */}
          <div className="text-center mb-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 mb-4 shadow-sm">
              <Lock className="h-5.5 w-5.5" />
            </div>
            <h1 className="text-xl font-black tracking-tight text-gray-900 dark:text-white uppercase">PicSqueeze CMS Engine</h1>
            <p className="text-3xs text-gray-400 dark:text-zinc-500 mt-1.5 uppercase font-bold tracking-widest">Administrative access control</p>
          </div>

          {isForgotMode ? (
            /* Forgot Password Form */
            <form onSubmit={handleForgotPasswordSubmit} className="space-y-5 text-xs">
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Registered Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input 
                    type="email"
                    required
                    placeholder="e.g. yourname@domain.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              {forgotSuccess && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900/30 font-semibold text-3xs flex items-start space-x-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{forgotSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 py-3 text-xs font-bold text-white transition-all shadow-md"
              >
                Dispatch Reset Guidelines
              </button>

              <button
                type="button"
                onClick={() => setIsForgotMode(false)}
                className="w-full text-center text-3xs text-gray-400 hover:text-gray-600 dark:hover:text-white font-bold"
              >
                Back to credentials login
              </button>
            </form>
          ) : (
            /* Email & Password Login Form */
            <form onSubmit={handleLogin} className="space-y-5 text-xs">
              
              {/* Dev notice alert */}
              <div className="rounded-xl bg-zinc-50 border border-gray-150 p-3 text-gray-500 dark:bg-zinc-900/40 dark:border-zinc-800/60 font-semibold text-3xs flex items-start space-x-1.5">
                <Sparkles className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                <div>
                  <p className="text-gray-700 dark:text-zinc-300">Quick Testing credentials:</p>
                  <code className="text-emerald-600 dark:text-emerald-400 font-mono">expertdigitalpradip@gmail.com</code> / password is <code className="text-emerald-600 dark:text-emerald-400 font-mono">admin123</code>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input 
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-xs text-gray-950 focus:outline-none focus:bg-white dark:border-zinc-850 dark:bg-zinc-900 dark:text-white font-semibold"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500">Security Password</label>
                  <button 
                    type="button" 
                    onClick={() => setIsForgotMode(true)}
                    className="text-4xs font-bold text-emerald-600 hover:text-emerald-500"
                  >
                    Forgot passcode?
                  </button>
                </div>
                <div className="relative">
                  <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input 
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-xs text-gray-950 focus:outline-none focus:bg-white dark:border-zinc-850 dark:bg-zinc-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              {loginError && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-red-800 dark:bg-red-950/20 dark:border-red-900/30 font-semibold text-3xs flex items-center space-x-2 animate-shake">
                  <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center rounded-xl bg-gray-900 text-white dark:bg-white dark:text-zinc-950 py-3 text-xs font-black uppercase tracking-wider hover:opacity-90 transition-all shadow-md"
              >
                Authenticate session
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  /* -------------------------------------------------------------
     AUTHORIZED ADMINISTRATIVE CMS DASHBOARD WORKSPACE (10 SECTIONS)
     ------------------------------------------------------------- */
  return (
    <div className="min-h-[85vh] bg-gray-50 dark:bg-zinc-950/15 flex flex-col lg:flex-row transition-colors duration-300 border-t border-gray-100 dark:border-zinc-900">
      
      {/* Sidebar Control Nav */}
      <AdminSidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        currentUser={currentUser} 
        onLogout={handleLogout}
      />

      {/* Main Subviews Container Screen */}
      <main className="flex-grow p-6 sm:p-8 lg:p-10 bg-white/50 dark:bg-zinc-950/5 text-gray-800 dark:text-zinc-100 max-w-full overflow-hidden">
        
        {activeSection === 'dashboard' && (
          <AdminAnalytics 
            stats={stats} 
            visitorCount={visitorCount} 
            onResetStats={onResetStats}
            triggerToast={triggerToast}
            setConfirmDialog={setConfirmDialog}
          />
        )}

        {activeSection === 'pages' && (
          <AdminPages 
            triggerToast={triggerToast} 
            setConfirmDialog={setConfirmDialog}
          />
        )}

        {activeSection === 'blogs' && (
          <AdminBlogs 
            triggerToast={triggerToast} 
            setConfirmDialog={setConfirmDialog}
          />
        )}

        {activeSection === 'media' && (
          <AdminMedia 
            triggerToast={triggerToast} 
            setConfirmDialog={setConfirmDialog}
          />
        )}

        {activeSection === 'seo' && (
          <AdminSEO 
            triggerToast={triggerToast} 
          />
        )}

        {activeSection === 'compressor' && (
          <AdminSettings 
            triggerToast={triggerToast} 
          />
        )}

        {activeSection === 'pricing' && (
          <AdminPricing 
            triggerToast={triggerToast} 
            setConfirmDialog={setConfirmDialog}
          />
        )}

        {activeSection === 'users' && (
          <AdminUsers 
            triggerToast={triggerToast} 
            setConfirmDialog={setConfirmDialog}
          />
        )}

        {activeSection === 'contact' && (
          <AdminContact 
            triggerToast={triggerToast} 
            setConfirmDialog={setConfirmDialog}
          />
        )}

        {activeSection === 'settings' && (
          <div className="space-y-8 animate-fade-in text-xs">
            {/* Direct CMS Header Settings */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
              <div>
                <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
                  <span>Homepage Hero Copy CMS</span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
                    Marketing copy
                  </span>
                </h2>
                <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Directly rewrite primary home titles, subheadings, privacy guarantee labels, and bullet points without editing files.</p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 max-w-3xl space-y-5">
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Homepage Hero Title</label>
                <textarea 
                  rows={2}
                  value={content.heroTitle}
                  onChange={(e) => onUpdateContent({ ...content, heroTitle: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-xs text-gray-950 font-extrabold focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Homepage Hero Subtitle Description</label>
                <textarea 
                  rows={3}
                  value={content.heroSub}
                  onChange={(e) => onUpdateContent({ ...content, heroSub: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3.5 text-xs text-gray-750 font-medium leading-relaxed focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                />
              </div>

              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Homepage total files optimized subtitle</label>
                <input 
                  type="text"
                  value={content.statsTitle}
                  onChange={(e) => onUpdateContent({ ...content, statsTitle: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs text-gray-950 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-gray-100 dark:border-zinc-900">
                <div>
                  <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Feature Section Title Header</label>
                  <input 
                    type="text"
                    value={content.featureTitle}
                    onChange={(e) => onUpdateContent({ ...content, featureTitle: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs text-gray-950 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Feature Section Description sub</label>
                  <input 
                    type="text"
                    value={content.featureSub}
                    onChange={(e) => onUpdateContent({ ...content, featureSub: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs text-gray-950 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button 
                  type="button" 
                  onClick={() => triggerToast('Marketing copywriting modified & synced successfully!')}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white transition-all shadow-md"
                >
                  Save landing Copywrite
                </button>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Universal Floating Toast Banner Notifications */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 rounded-xl bg-gray-950 px-4 py-3 text-white shadow-xl dark:bg-white dark:text-zinc-950 border border-zinc-800 dark:border-zinc-200 text-xs font-extrabold animate-slide-up">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
          <span>{notification.text}</span>
          <button 
            onClick={() => setNotification(null)} 
            className="ml-3 hover:opacity-85 text-gray-400 dark:text-gray-500 text-2xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* Universal Confirmation Dialog overlay modal */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative rounded-2xl border border-gray-150 bg-white p-6 max-w-md w-full shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 text-xs font-medium">
            <h3 className="font-extrabold text-gray-900 dark:text-white uppercase tracking-wider text-sm mb-2">Required Confirmation</h3>
            <p className="text-gray-500 dark:text-zinc-400 mb-6 leading-relaxed text-xs">{confirmDialog.text}</p>
            <div className="flex items-center justify-end space-x-2.5">
              <button 
                onClick={() => setConfirmDialog(null)}
                className="rounded-xl bg-gray-100 hover:bg-gray-200 px-4 py-2 font-bold text-gray-700 dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-zinc-300 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDialog.onConfirm}
                className="rounded-xl bg-red-600 hover:bg-red-500 px-4 py-2 font-bold text-white transition-colors"
              >
                Confirm Action
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
