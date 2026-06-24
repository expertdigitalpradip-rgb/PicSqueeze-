import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Compressor from './components/Compressor';
import Features from './components/Features';
import About from './components/About';
import Contact from './components/Contact';
import Pricing from './components/Pricing';
import Privacy from './components/Privacy';
import Terms from './components/Terms';
import AdminDashboard from './components/AdminDashboard';
import Blog from './components/Blog';
import { ContactMessage, PricingPlan, WebsiteContent, CompressionStats } from './types';

// Robust safety wrapper for localStorage to handle sandbox iframe security policies
const safeStorage = {
  getItem: (key: string): string | null => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn(`[safeStorage] Unable to read key "${key}":`, e);
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn(`[safeStorage] Unable to write key "${key}":`, e);
    }
  },
  removeItem: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn(`[safeStorage] Unable to remove key "${key}":`, e);
    }
  }
};

export default function App() {
  const brandName = "PicSqueeze";

  // Navigation pages tracking
  const [currentView, setCurrentView] = useState<string>('home');
  
  // Theme Toggle Mode
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = safeStorage.getItem('picsqueeze-theme');
    try {
      if (typeof window !== 'undefined' && window.matchMedia) {
        return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
      }
    } catch (e) {
      console.warn('[App] window.matchMedia is not accessible:', e);
    }
    return saved === 'dark';
  });

  // Analytics visitors metrics
  const [visitorCount, setVisitorCount] = useState<number>(() => {
    const countStr = safeStorage.getItem('picsqueeze-visitor-count');
    const existing = countStr ? parseInt(countStr, 10) : 482; // Seed initially
    const updated = existing + 1;
    safeStorage.setItem('picsqueeze-visitor-count', updated.toString());
    return updated;
  });

  // Compression statistics
  const [compressionStats, setCompressionStats] = useState<CompressionStats>(() => {
    const defaultStats = {
      totalFiles: 148, // Seeding initial activity for SaaS realism
      totalOriginalSize: 450 * 1024 * 1024, // 450MB
      totalCompressedSize: 90 * 1024 * 1024, // 90MB
      totalSavedSize: 360 * 1024 * 1024 // 360MB saved
    };
    const statsStr = safeStorage.getItem('picsqueeze-stats-v2');
    if (statsStr) {
      try {
        const parsed = JSON.parse(statsStr);
        if (parsed && typeof parsed === 'object') {
          return { ...defaultStats, ...parsed };
        }
      } catch (e) {
        // Fallback
      }
    }
    return defaultStats;
  });

  // Landing copywriting content configuration
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>(() => {
    const defaultContent = {
      heroTitle: "Compress Images Without Losing Quality",
      heroSub: "Free client-side image compression tool. Drop JPEG, PNG, or WebP files to optimize layout load speeds instantly.",
      statsTitle: "Enterprise metrics",
      featureTitle: "Secure browser processing",
      featureSub: "We prioritize security"
    };
    const saved = safeStorage.getItem('picsqueeze-content-v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return { ...defaultContent, ...parsed };
        }
      } catch (e) {
        // Fallback
      }
    }
    return defaultContent;
  });

  // Interactive Pricing plans list
  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>(() => {
    const defaultPlans = [
      {
        id: '1',
        name: 'Free Package',
        price: 'Free',
        period: 'monthly',
        isPopular: false,
        description: 'Perfect for lightweight designers requiring fast browser transformations.',
        features: [
          '100% Client-side sandbox isolation',
          'JPEG, PNG & WebP output conversions',
          'Max bulk files: 10 images concurrent',
          'Up to 15MB file sizes capacity'
        ]
      },
      {
        id: '2',
        name: 'SaaS Professional',
        price: '$12',
        period: 'monthly',
        isPopular: true,
        description: 'Designed for high frequency content creators and daily online designers.',
        features: [
          'Unlimited bulk uploads queue',
          'Dimension custom scale percentages',
          'High frequency local canvas threads',
          'Unified bulk click downloads',
          'Premium 24/7 dedicated support inbox'
        ]
      },
      {
        id: '3',
        name: 'Enterprise Core',
        price: '$45',
        period: 'monthly',
        isPopular: false,
        description: 'Built for massive design agencies needing extreme performance pipelines.',
        features: [
          'Enterprise custom subdomain workspace',
          'SAML/SSO multi-user management',
          'Custom lossy/lossless profiles',
          'Dedicated enterprise server API proxy',
          'Strict 99.9% uptime SLA compliance'
        ]
      }
    ];
    const saved = safeStorage.getItem('picsqueeze-plans-v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        // Fallback
      }
    }
    return defaultPlans;
  });

  // Support inquiries list
  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    const defaultMessages = [
      {
        id: 'seed-1',
        name: 'Sarah Jenkins',
        email: 'sarah@webcreative.co',
        subject: 'Enterprise API Inquiry',
        message: 'Hello PicSqueeze team, we love the local canvas speed. Do you support private NPM scripts or offline desktop wrappers for bulk server pipelines? Let us know!',
        date: '2026-06-22 14:30',
        isRead: false
      },
      {
        id: 'seed-2',
        name: 'Michael Chen',
        email: 'chen.m@photomax.io',
        subject: 'Feature Suggestion',
        message: 'Could you support bulk scaling by percentage (like 40% height reduction)? It would be incredible for standard resizing. Thanks!',
        date: '2026-06-21 09:12',
        isRead: true
      }
    ];
    const saved = safeStorage.getItem('picsqueeze-messages-v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        // Fallback
      }
    }
    return defaultMessages;
  });

  // Synchronize Theme Changes
  useEffect(() => {
    try {
      const root = typeof document !== 'undefined' ? document.documentElement : null;
      if (root) {
        if (darkMode) {
          root.classList.add('dark');
          safeStorage.setItem('picsqueeze-theme', 'dark');
        } else {
          root.classList.remove('dark');
          safeStorage.setItem('picsqueeze-theme', 'light');
        }
      }
    } catch (e) {
      console.warn('[App] Unable to set dark mode class:', e);
    }
  }, [darkMode]);

  // Handle saving new compression metrics
  const handleSaveStats = (savedBytes: number, originalSize: number) => {
    const updated = {
      totalFiles: compressionStats.totalFiles + 1,
      totalOriginalSize: compressionStats.totalOriginalSize + originalSize,
      totalCompressedSize: compressionStats.totalCompressedSize + (originalSize - savedBytes),
      totalSavedSize: compressionStats.totalSavedSize + savedBytes
    };
    setCompressionStats(updated);
    safeStorage.setItem('picsqueeze-stats-v2', JSON.stringify(updated));
  };

  // Reset compression analytics counters
  const handleResetStats = () => {
    const cleared = {
      totalFiles: 0,
      totalOriginalSize: 0,
      totalCompressedSize: 0,
      totalSavedSize: 0
    };
    setCompressionStats(cleared);
    safeStorage.setItem('picsqueeze-stats-v2', JSON.stringify(cleared));
  };

  // Content Saving Admin Panel Handlers
  const handleUpdateContent = (newContent: WebsiteContent) => {
    setWebsiteContent(newContent);
    safeStorage.setItem('picsqueeze-content-v2', JSON.stringify(newContent));
  };

  // Plans saving handler
  const handleUpdatePlans = (newPlans: PricingPlan[]) => {
    setPricingPlans(newPlans);
    safeStorage.setItem('picsqueeze-plans-v2', JSON.stringify(newPlans));
  };

  // Support messages handlers
  const handleSendMessage = (msg: Omit<ContactMessage, 'id' | 'date' | 'isRead'>) => {
    const dateNow = new Date();
    const formattedDate = `${dateNow.getFullYear()}-${String(dateNow.getMonth() + 1).padStart(2, '0')}-${String(dateNow.getDate()).padStart(2, '0')} ${String(dateNow.getHours()).padStart(2, '0')}:${String(dateNow.getMinutes()).padStart(2, '0')}`;
    
    const newMsg: ContactMessage = {
      ...msg,
      id: Math.random().toString(36).substring(2, 9),
      date: formattedDate,
      isRead: false
    };

    const updated = [newMsg, ...messages];
    setMessages(updated);
    safeStorage.setItem('picsqueeze-messages-v2', JSON.stringify(updated));
  };

  const handleToggleMessageRead = (id: string) => {
    const updated = messages.map(m => {
      if (m.id === id) {
        return { ...m, isRead: !m.isRead };
      }
      return m;
    });
    setMessages(updated);
    safeStorage.setItem('picsqueeze-messages-v2', JSON.stringify(updated));
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated);
    safeStorage.setItem('picsqueeze-messages-v2', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-white transition-colors duration-300 dark:bg-zinc-950 flex flex-col justify-between">
      
      {/* Header Navigation */}
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        brandName={brandName}
      />

      {/* Pages orchestration router flow */}
      <div className="flex-grow">
        {currentView === 'home' && (
          <>
            <Compressor 
              onSaveStats={handleSaveStats} 
              brandName={brandName}
              heroTitle={websiteContent.heroTitle}
              heroSub={websiteContent.heroSub}
            />
            {/* Features preview built directly under Homepage for full premium commercial experience! */}
            <Features brandName={brandName} />
            <About brandName={brandName} />
          </>
        )}

        {currentView === 'features' && (
          <Features brandName={brandName} />
        )}

        {currentView === 'pricing' && (
          <Pricing plans={pricingPlans} />
        )}

        {currentView === 'about' && (
          <About brandName={brandName} />
        )}

        {currentView === 'contact' && (
          <Contact onSendMessage={handleSendMessage} />
        )}

        {currentView === 'blog' && (
          <Blog />
        )}

        {currentView === 'privacy' && (
          <Privacy />
        )}

        {currentView === 'terms' && (
          <Terms />
        )}

        {currentView === 'admin' && (
          <AdminDashboard
            stats={compressionStats}
            visitorCount={visitorCount}
            messages={messages}
            plans={pricingPlans}
            content={websiteContent}
            onUpdateContent={handleUpdateContent}
            onUpdatePlans={handleUpdatePlans}
            onToggleMessageRead={handleToggleMessageRead}
            onDeleteMessage={handleDeleteMessage}
            onResetStats={handleResetStats}
          />
        )}
      </div>

      {/* Footer Navigation */}
      <Footer 
        setCurrentView={setCurrentView} 
        brandName={brandName}
      />

    </div>
  );
}
