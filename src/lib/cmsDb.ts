import { BlogPost, CMSPage, MediaItem, SEOSettings, CompressorSettings, UserAccount, AuditLog, AnalyticsData, PricingPlan, WebsiteContent, ContactMessage } from '../types';

// Robust safety wrapper for localStorage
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

// Initial Seeds
const DEFAULT_WEBSITE_CONTENT: WebsiteContent = {
  heroTitle: "Squeeze Images in Seconds with Zero Quality Loss",
  heroSub: "The ultimate client-side compression engine for modern web developers, creators, and professionals. Drag, squeeze, download instantly.",
  statsTitle: "Optimized over 450,000+ files and counting",
  featureTitle: "Pro Image Toolkit, Completely Private",
  featureSub: "Everything executes right inside your browser. Your pictures never touch our servers, guaranteeing 100% data secrecy."
};

const DEFAULT_PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-free',
    name: 'Starter Guest',
    price: '$0',
    period: 'forever',
    isPopular: false,
    description: 'Perfect for casual designers or quick optimizations on a single machine.',
    features: ['Up to 5MB max upload file', 'Standard web conversion format', 'Client-side local processing', 'Queue up to 3 batch files', 'Community support']
  },
  {
    id: 'plan-pro',
    name: 'Squeeze Pro',
    price: '$9',
    period: 'month',
    isPopular: true,
    description: 'Tailored for production-grade creators, agencies, and photography experts.',
    features: ['Up to 50MB max upload size', 'Ultra batch optimization (unlimited)', 'Dynamic format conversion (WebP, JPEG, PNG, GIF)', 'High-speed multithreading compression', 'Custom presets manager', '24/7 VIP priority support']
  },
  {
    id: 'plan-enterprise',
    name: 'Studio Enterprise',
    price: '$29',
    period: 'month',
    isPopular: false,
    description: 'Fully customized volume limits designed for massive e-commerce and media suites.',
    features: ['Unrestricted upload parameters', 'REST optimization API endpoints', 'Dedicated CDN integration pipelines', 'Advanced raw metadata preservation', 'Enterprise SLA support']
  }
];

const DEFAULT_PAGES: CMSPage[] = [
  {
    id: 'page-home',
    title: 'Homepage Landing',
    slug: '/',
    content: 'The core marketing landing experience for PicSqueeze containing the instant drag-drop compressor engine, client-side live metadata comparison tools, real-time download and savings charts, and direct subscription action blocks.',
    lastUpdated: '2026-06-23T12:00:00Z',
    isActive: true,
    metaTitle: 'PicSqueeze - Pro Online Image Compressor & Converter',
    metaDescription: 'Optimize JPEG, PNG, and WebP images up to 90% without loss of quality. Safe, private, and lightning-fast browser-side compression utility.',
    metaKeywords: 'image compressor, squeeze png, shrink jpeg, lossy vs lossless, online media optimizer, webp conversion'
  },
  {
    id: 'page-about',
    title: 'About Company',
    slug: '/about',
    content: 'PicSqueeze is built by a distributed group of open-source performance engineers dedicated to making the web lighter. Founded in 2024, our tools are fully offline-first, processing files instantly in-browser without sending your personal creative assets to remote data centers.',
    lastUpdated: '2026-06-22T10:30:00Z',
    isActive: true,
    metaTitle: 'About Us - Our Mission to Speed Up the Web',
    metaDescription: 'Learn about the open-source performance experts behind PicSqueeze. Understanding offline-first in-browser security architecture.',
    metaKeywords: 'about picsqueeze, browser compressor, performance technology, privacy tooling, open source'
  },
  {
    id: 'page-features',
    title: 'Features Detail',
    slug: '/features',
    content: 'Explore advanced algorithms utilized by PicSqueeze: Canvas quantization, smart chroma-subsampling, dynamic alpha channel transparency mapping, Web Assembly mozjpeg/oxipng integrations, and multi-threaded parallel queue systems.',
    lastUpdated: '2026-06-23T08:15:00Z',
    isActive: true,
    metaTitle: 'PicSqueeze Advanced Compression Features & Tech Specs',
    metaDescription: 'Read about the professional web technologies driving our lossless optimization, chroma-subsampling, and batch compression pipelines.',
    metaKeywords: 'mozjpeg webassembly, client side optimization, oxipng browser engine, alpha transparency conversion'
  },
  {
    id: 'page-pricing',
    title: 'Pricing & Plans',
    slug: '/pricing',
    content: 'Flexible options for creators. Choose between our forever-free Starter Guest layout or unlock massive batch queues with Squeeze Pro. No hidden billing; toggle monthly or yearly packages dynamically.',
    lastUpdated: '2026-06-21T14:50:00Z',
    isActive: true,
    metaTitle: 'Simple Pricing - Squeeze Pro and Enterprise Plans',
    metaDescription: 'Transparent pricing with no setup fees. Choose the plan that matches your optimization volume. Enterprise SLA available.',
    metaKeywords: 'pricing plans, cheap compression subscription, stripe pricing, enterprise image api'
  },
  {
    id: 'page-privacy',
    title: 'Privacy Policy',
    slug: '/privacy',
    content: 'Our core privacy guarantee: Your pictures never touch our servers. Period. We process all imagery inside your browser using JavaScript and HTML5 canvas APIs. No logs are saved, no tracking identifiers are shared, and no databases register your uploaded data.',
    lastUpdated: '2026-06-23T09:00:00Z',
    isActive: true,
    metaTitle: 'Privacy Guarantee & Compliance - 100% Local Processing',
    metaDescription: 'Read our industry-leading privacy standards. Your uploads are fully safe, isolated in local sandbox memory.',
    metaKeywords: 'private compressor, HIPAA compliant image optimization, offline security policy'
  }
];

const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Why Offline-First Image Tools Are the Future of Web Security',
    slug: 'offline-first-image-tools-future-web-security',
    content: `<p>In modern web development, privacy has moved from a premium feature to an absolute baseline expectation. Standard cloud-based compression utilities require you to transmit sensitive personal pictures, commercial layouts, or restricted corporate diagrams to remote APIs. That introduces unnecessary vector risk.</p>

<h3>The Local Execution Engine</h3>
<p>By leveraging browser APIs like HTML5 canvas and WebAssembly-compiled optimizers, PicSqueeze executes heavy pixel calculations directly on the client machine. This means zero bytes are uploaded to remote servers.</p>

<h3>Key Benefits of Local Optimization:</h3>
<ul>
  <li><strong>Instant Speed:</strong> No network upload latency.</li>
  <li><strong>Absolute Secrecy:</strong> Regulatory compliance with GDPR, HIPAA, and custom internal audits.</li>
  <li><strong>Offline Reliability:</strong> Compress images at 35,000 feet on an airplane or in areas with intermittent cellular connection.</li>
</ul>

<p>Switching your design workflow to local web utilities safeguards your client files and delivers immediate performance boosts.</p>`,
    featuredImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    author: 'Chief Architect, Dev Team',
    category: 'Security & Web Dev',
    tags: ['WebPerf', 'Security', 'WebAssembly', 'Client-Side'],
    status: 'published',
    publishDate: '2026-06-22T09:00:00Z',
    metaTitle: 'Why Offline-First Image Compressors are the Web Security Standard',
    metaDescription: 'Understand the core security and performance advantages of offline-first in-browser image optimization versus legacy server-side systems.',
    metaKeywords: 'client side encryption, offline first, performance web design, local image processing'
  },
  {
    id: 'blog-2',
    title: 'JPEG vs PNG vs WebP: Choosing the Best Format for E-Commerce Apps',
    slug: 'jpeg-vs-png-vs-webp-ecommerce-performance',
    content: `<p>Every extra millisecond of load time on an e-commerce catalog directly reduces checkout conversion rates. One of the single largest components of weight on a product page is the media assets.</p>

<h3>Breaking Down the Formats:</h3>
<p><strong>1. JPEG:</strong> Best for photos and complex realistic textures without transparent layers. Offers lossy compression with high ratios.</p>
<p><strong>2. PNG:</strong> Best for graphics, vector logos, and overlays requiring pixel-perfect transparency. However, PNG sizes can be incredibly heavy.</p>
<p><strong>3. WebP:</strong> The modern web standard. Provides up to 30% smaller sizes than JPEG and fully supports alpha transparency channels with state-of-the-art compression.</p>

<h3>Recommendations for Modern Portals:</h3>
<p>Always convert passive catalog photos to WebP. Keep JPEG only as fallback formats for legacy browser environments. Use compressed PNG strictly for technical interface graphics.</p>`,
    featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    author: 'UX Architect, PicSqueeze',
    category: 'E-Commerce Perf',
    tags: ['WebPerf', 'Formats', 'UX', 'Stripe Integration'],
    status: 'published',
    publishDate: '2026-06-23T04:15:00Z',
    metaTitle: 'Choosing Between JPEG, PNG, and WebP for Modern Web Apps',
    metaDescription: 'A complete performance optimization manual contrasting legacy image formats against modern WebP standards to boost conversion rates.',
    metaKeywords: 'ecommerce seo, fast catalog loads, webp converter, png optimization'
  },
  {
    id: 'blog-3',
    title: 'Understanding Lossy vs. Lossless Quantization Algorithms',
    slug: 'understanding-lossy-lossless-quantization-algorithms',
    content: `<p>What happens when you reduce the "Quality Slider" from 100 to 75? To the human eye, the image looks practically identical, but the file size decreases by up to 80%.</p>

<h3>Lossless Compression</h3>
<p>Lossless compression rewrites the file structure using cleaner mathematical equations without discarding a single pixel of detail. This is common for format engines like PNG (via deflate/Lz77 systems).</p>

<h3>Lossy Quantization</h3>
<p>Lossy compression carefully discards subtle color frequencies that the human visual cortex struggles to resolve. Using discrete cosine transformations, similar neighboring shades are merged together, resulting in dramatic size savings.</p>`,
    featuredImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=80',
    author: 'Imaging Science Advisor',
    category: 'Algorithms',
    tags: ['Math', 'Colors', 'Technology', 'Advanced'],
    status: 'draft',
    publishDate: '2026-06-23T09:00:00Z',
    metaTitle: 'Lossy vs Lossless Quantization - Compression Algorithms Explained',
    metaDescription: 'Go behind the mathematical scenes of JPEG quantization, discrete cosine transforms, and lossless entropy coding engines.',
    metaKeywords: 'quantization, jpeg math, chroma-subsampling, discrete cosine transform'
  }
];

const DEFAULT_MEDIA: MediaItem[] = [
  {
    id: 'media-hero',
    name: 'hero_abstract_banner.png',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    size: 245100,
    type: 'image/png',
    dimensions: '1920x1080',
    uploadedAt: '2026-06-20T10:00:00Z'
  },
  {
    id: 'media-mock-1',
    name: 'ecommerce_product_sample.jpg',
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    size: 142050,
    type: 'image/jpeg',
    dimensions: '1200x1200',
    uploadedAt: '2026-06-21T11:40:00Z'
  },
  {
    id: 'media-mock-2',
    name: 'team_working_spaces.webp',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80',
    size: 89312,
    type: 'image/webp',
    dimensions: '1600x900',
    uploadedAt: '2026-06-22T14:20:00Z'
  }
];

const DEFAULT_SEO_SETTINGS: SEOSettings = {
  websiteTitle: "PicSqueeze - Pro Online Image Compressor & Converter",
  metaDescription: "Squeeze PNG, JPEG, and WebP images by up to 90% completely in your browser. Fully safe, zero remote uploads, optimized performance toolkit.",
  keywords: "image compressor, online converter, webp converter, png compressor, optimize photos, fast loading speed",
  openGraphImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
  robotsTxt: `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: https://picsqueeze.com/sitemap.xml`,
  sitemapXml: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://picsqueeze.com/</loc>\n    <lastmod>2026-06-23</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>https://picsqueeze.com/about</loc>\n    <lastmod>2026-06-22</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>`,
  googleAnalyticsCode: "G-PICSQUEEZE123",
  searchConsoleVerification: "google-site-verification-abc123xyz"
};

const DEFAULT_COMPRESSOR_SETTINGS: CompressorSettings = {
  maxUploadSizeMb: 50,
  allowedFormats: ['jpeg', 'png', 'webp', 'gif'],
  defaultQuality: 80,
  enableResize: true,
  enableFormatConversion: true,
  enableBatchZipDownload: true,
  dailyCompressionLimitGuest: 25
};

const DEFAULT_USERS: UserAccount[] = [
  {
    id: 'user-admin',
    name: 'ExperT DigitaL',
    email: 'expertdigitalpradip@gmail.com',
    role: 'admin',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80',
    joinedDate: '2026-01-10T12:00:00Z'
  },
  {
    id: 'user-editor-1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@picsqueeze.com',
    role: 'editor',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    joinedDate: '2026-03-15T08:30:00Z'
  },
  {
    id: 'user-mod-1',
    name: 'Marcus Brody',
    email: 'marcus.b@picsqueeze.com',
    role: 'moderator',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    joinedDate: '2026-05-01T15:45:00Z'
  },
  {
    id: 'user-cust-1',
    name: 'John Miller',
    email: 'john.miller@gmail.com',
    role: 'user',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    joinedDate: '2026-06-21T18:22:00Z'
  },
  {
    id: 'user-cust-2',
    name: 'Amelie Laurent',
    email: 'amelie@laurent-studios.fr',
    role: 'user',
    status: 'suspended',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&auto=format&fit=crop&q=80',
    joinedDate: '2026-06-22T11:05:00Z'
  }
];

const DEFAULT_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    userId: 'user-admin',
    userName: 'ExperT DigitaL',
    userEmail: 'expertdigitalpradip@gmail.com',
    action: 'LOGIN_SUCCESS',
    details: 'Admin dashboard login authenticated successfully.',
    ipAddress: '192.168.1.42',
    timestamp: '2026-06-23T09:15:00Z'
  },
  {
    id: 'log-2',
    userId: 'user-admin',
    userName: 'ExperT DigitaL',
    userEmail: 'expertdigitalpradip@gmail.com',
    action: 'UPDATE_WEBSITE_CONTENT',
    details: 'Modified primary home hero copywriting layout.',
    ipAddress: '192.168.1.42',
    timestamp: '2026-06-23T08:45:00Z'
  },
  {
    id: 'log-3',
    userId: 'user-editor-1',
    userName: 'Sarah Jenkins',
    email: 'sarah.j@picsqueeze.com',
    role: 'editor',
    action: 'CREATE_BLOG_POST',
    details: 'Drafted new technical insights regarding mozjpeg WebAssembly compilation.',
    ipAddress: '185.22.41.112',
    timestamp: '2026-06-23T06:12:00Z'
  } as any
];

const DEFAULT_ANALYTICS: AnalyticsData = {
  dailyVisitorCount: [
    { date: '06-17', visitors: 340 },
    { date: '06-18', visitors: 420 },
    { date: '06-19', visitors: 380 },
    { date: '06-20', visitors: 510 },
    { date: '06-21', visitors: 490 },
    { date: '06-22', visitors: 580 },
    { date: '06-23', visitors: 642 }
  ],
  dailyCompressionCount: [
    { date: '06-17', compressions: 1120 },
    { date: '06-18', compressions: 1450 },
    { date: '06-19', compressions: 1210 },
    { date: '06-20', compressions: 1890 },
    { date: '06-21', compressions: 1670 },
    { date: '06-22', compressions: 2110 },
    { date: '06-23', compressions: 2480 }
  ],
  popularPages: [
    { url: '/', title: 'Homepage / Instant Optimizer', views: 4210 },
    { url: '/pricing', title: 'Pricing & Squeeze Pro Packages', views: 1890 },
    { url: '/about', title: 'About Us & Local Privacy Tech', views: 982 },
    { url: '/blog/offline-first-image-tools-future-web-security', title: 'Blog - Why Offline-First Tools are the Future', views: 742 },
    { url: '/features', title: 'Advanced Chroma Subsampling Info', views: 612 }
  ],
  formatDistribution: [
    { name: 'JPEG to WebP', value: 45 },
    { name: 'PNG to WebP', value: 30 },
    { name: 'PNG Lossy', value: 15 },
    { name: 'GIF Frame Optimizer', value: 10 }
  ]
};

const DEFAULT_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Jonathan Carter',
    email: 'j.carter@designco.com',
    subject: 'Batch ZIP Compression Limits',
    message: 'Hello PicSqueeze team, is there an active file count limit when we upload a compressed ZIP archive? We are trying to push about 150 small PNG webassets together. Love the product execution!',
    date: '2026-06-23T07:22:00Z',
    isRead: false
  },
  {
    id: 'msg-2',
    name: 'Emily Watson',
    email: 'emily.w@photography-inc.org',
    subject: 'Raw EXIF Metadata Preservation',
    message: 'Hi! When I squeeze my JPEG camera captures, does the browser execution block completely strip GPS coordinates and custom camera tags? We need an option to select whether we preserve standard EXIF details for legal copyright records.',
    date: '2026-06-22T15:40:00Z',
    isRead: true
  },
  {
    id: 'msg-3',
    name: 'Michael Chen',
    email: 'mchen.dev@outlook.com',
    subject: 'Self-hosted Enterprise License',
    message: 'Do you offer a self-hosted corporate plan or Dockerized image that we can mount inside our VPC infrastructure? We have tight network policies that prevent active browser tabs from using external analytics tracking. Please get us in touch with enterprise sales.',
    date: '2026-06-20T11:05:00Z',
    isRead: true
  }
];

// Database Management Class with LocalStorage synchronization (CMS Database Engine)
class CMSDatabase {
  private get<T>(key: string, defaultValue: T): T {
    const saved = safeStorage.getItem(key);
    if (!saved) {
      this.set(key, defaultValue);
      return defaultValue;
    }
    try {
      const parsed = JSON.parse(saved);
      if (
        parsed && 
        typeof parsed === 'object' && 
        !Array.isArray(parsed) && 
        defaultValue && 
        typeof defaultValue === 'object' && 
        !Array.isArray(defaultValue)
      ) {
        return { ...defaultValue, ...parsed } as T;
      }
      return parsed as T;
    } catch {
      return defaultValue;
    }
  }

  private set<T>(key: string, value: T): void {
    safeStorage.setItem(key, JSON.stringify(value));
  }

  // --- Auth Session ---
  public getLoggedInUser(): UserAccount | null {
    const user = safeStorage.getItem('picsqueeze-admin-session');
    if (!user) return null;
    try {
      return JSON.parse(user);
    } catch {
      safeStorage.removeItem('picsqueeze-admin-session');
      return null;
    }
  }

  public setLoggedInUser(user: UserAccount | null): void {
    if (user) {
      safeStorage.setItem('picsqueeze-admin-session', JSON.stringify(user));
      this.addAuditLog(user.id, 'USER_LOGIN', `Successfully authenticated session as role "${user.role}"`);
    } else {
      const active = this.getLoggedInUser();
      if (active) {
        this.addAuditLog(active.id, 'USER_LOGOUT', 'Terminated active CMS administrative session.');
      }
      safeStorage.removeItem('picsqueeze-admin-session');
    }
  }

  // --- Pages CRUD ---
  public getPages(): CMSPage[] {
    return this.get<CMSPage[]>('cms-pages', DEFAULT_PAGES);
  }

  public savePage(page: CMSPage): void {
    const pages = this.getPages();
    const index = pages.findIndex(p => p.id === page.id);
    const logUser = this.getLoggedInUser();
    if (index !== -1) {
      pages[index] = { ...page, lastUpdated: new Date().toISOString() };
      this.addAuditLog(logUser?.id || 'system', 'UPDATE_PAGE', `Edited CMS page content: "${page.title}" (${page.slug})`);
    } else {
      pages.push({ ...page, lastUpdated: new Date().toISOString() });
      this.addAuditLog(logUser?.id || 'system', 'CREATE_PAGE', `Created brand new CMS page: "${page.title}"`);
    }
    this.set('cms-pages', pages);
  }

  public deletePage(id: string): void {
    const pages = this.getPages();
    const page = pages.find(p => p.id === id);
    const logUser = this.getLoggedInUser();
    if (page) {
      this.addAuditLog(logUser?.id || 'system', 'DELETE_PAGE', `Removed CMS page: "${page.title}"`);
    }
    const filtered = pages.filter(p => p.id !== id);
    this.set('cms-pages', filtered);
  }

  // --- Blogs CRUD ---
  public getBlogs(): BlogPost[] {
    return this.get<BlogPost[]>('cms-blogs', DEFAULT_BLOGS);
  }

  public saveBlog(post: BlogPost): void {
    const blogs = this.getBlogs();
    const index = blogs.findIndex(b => b.id === post.id);
    const logUser = this.getLoggedInUser();
    if (index !== -1) {
      blogs[index] = post;
      this.addAuditLog(logUser?.id || 'system', 'UPDATE_BLOG', `Updated blog post: "${post.title}"`);
    } else {
      blogs.push(post);
      this.addAuditLog(logUser?.id || 'system', 'CREATE_BLOG', `Published or drafted new article: "${post.title}"`);
    }
    this.set('cms-blogs', blogs);
  }

  public deleteBlog(id: string): void {
    const blogs = this.getBlogs();
    const post = blogs.find(b => b.id === id);
    const logUser = this.getLoggedInUser();
    if (post) {
      this.addAuditLog(logUser?.id || 'system', 'DELETE_BLOG', `Archived and deleted blog post: "${post.title}"`);
    }
    const filtered = blogs.filter(b => b.id !== id);
    this.set('cms-blogs', filtered);
  }

  // --- Media Library CRUD ---
  public getMedia(): MediaItem[] {
    return this.get<MediaItem[]>('cms-media', DEFAULT_MEDIA);
  }

  public addMedia(item: MediaItem): void {
    const media = this.getMedia();
    media.unshift(item);
    this.set('cms-media', media);
    const logUser = this.getLoggedInUser();
    this.addAuditLog(logUser?.id || 'system', 'UPLOAD_MEDIA', `Uploaded file to library: "${item.name}"`);
  }

  public deleteMedia(id: string): void {
    const media = this.getMedia();
    const item = media.find(m => m.id === id);
    const logUser = this.getLoggedInUser();
    if (item) {
      this.addAuditLog(logUser?.id || 'system', 'DELETE_MEDIA', `Permanently deleted file asset: "${item.name}"`);
    }
    const filtered = media.filter(m => m.id !== id);
    this.set('cms-media', filtered);
  }

  // --- SEO Settings ---
  public getSEO(): SEOSettings {
    return this.get<SEOSettings>('cms-seo', DEFAULT_SEO_SETTINGS);
  }

  public saveSEO(seo: SEOSettings): void {
    this.set('cms-seo', seo);
    const logUser = this.getLoggedInUser();
    this.addAuditLog(logUser?.id || 'system', 'UPDATE_SEO', 'Reconfigured website SEO metadata and crawling parameters');
  }

  // --- Compressor Settings ---
  public getCompressorSettings(): CompressorSettings {
    return this.get<CompressorSettings>('cms-compressor-settings', DEFAULT_COMPRESSOR_SETTINGS);
  }

  public saveCompressorSettings(settings: CompressorSettings): void {
    this.set('cms-compressor-settings', settings);
    const logUser = this.getLoggedInUser();
    this.addAuditLog(logUser?.id || 'system', 'UPDATE_COMPRESSOR_CONFIG', `Adjusted compressor operational parameters (Max file size: ${settings.maxUploadSizeMb}MB)`);
  }

  // --- Users Accounts ---
  public getUsers(): UserAccount[] {
    return this.get<UserAccount[]>('cms-users', DEFAULT_USERS);
  }

  public saveUser(user: UserAccount): void {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    const logUser = this.getLoggedInUser();
    if (index !== -1) {
      users[index] = user;
      this.addAuditLog(logUser?.id || 'system', 'UPDATE_USER', `Modified properties for user account: "${user.email}" (${user.role})`);
    } else {
      users.push(user);
      this.addAuditLog(logUser?.id || 'system', 'CREATE_USER', `Created new internal user profile: "${user.email}" as editor/user.`);
    }
    this.set('cms-users', users);
  }

  public deleteUser(id: string): void {
    const users = this.getUsers();
    const target = users.find(u => u.id === id);
    const logUser = this.getLoggedInUser();
    if (target) {
      this.addAuditLog(logUser?.id || 'system', 'DELETE_USER', `Revoked access & deleted account: "${target.email}"`);
    }
    const filtered = users.filter(u => u.id !== id);
    this.set('cms-users', filtered);
  }

  // --- Audit Logs ---
  public getAuditLogs(): AuditLog[] {
    return this.get<AuditLog[]>('cms-audit-logs', DEFAULT_AUDIT_LOGS);
  }

  public addAuditLog(userId: string, action: string, details: string): void {
    const logs = this.getAuditLogs();
    const users = this.getUsers();
    const userObj = users.find(u => u.id === userId);
    
    const newLog: AuditLog = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId,
      userName: userObj ? userObj.name : 'System Core',
      userEmail: userObj ? userObj.email : 'system@picsqueeze.com',
      action,
      details,
      ipAddress: '192.168.1.' + Math.floor(40 + Math.random() * 200),
      timestamp: new Date().toISOString()
    };
    logs.unshift(newLog);
    // Keep last 150 audit entries for performance
    this.set('cms-audit-logs', logs.slice(0, 150));
  }

  // --- Analytics Charts ---
  public getAnalytics(): AnalyticsData {
    return this.get<AnalyticsData>('cms-analytics', DEFAULT_ANALYTICS);
  }

  public incrementVisitorCount(): void {
    const analytics = this.getAnalytics();
    const today = '06-23'; // locked for mock consistency, but increment value
    const dayIndex = analytics.dailyVisitorCount.findIndex(d => d.date === today);
    if (dayIndex !== -1) {
      analytics.dailyVisitorCount[dayIndex].visitors += 1;
    }
    this.set('cms-analytics', analytics);
  }

  public incrementCompressionCount(): void {
    const analytics = this.getAnalytics();
    const today = '06-23';
    const dayIndex = analytics.dailyCompressionCount.findIndex(d => d.date === today);
    if (dayIndex !== -1) {
      analytics.dailyCompressionCount[dayIndex].compressions += 1;
    }
    this.set('cms-analytics', analytics);
  }

  // --- Pricing Plans ---
  public getPricingPlans(): PricingPlan[] {
    return this.get<PricingPlan[]>('picsqueeze-plans-v2', DEFAULT_PRICING_PLANS);
  }

  public savePricingPlan(plan: PricingPlan): void {
    const plans = this.getPricingPlans();
    const index = plans.findIndex(p => p.id === plan.id);
    const logUser = this.getLoggedInUser();
    if (index !== -1) {
      plans[index] = plan;
      this.addAuditLog(logUser?.id || 'system', 'UPDATE_PRICING', `Updated pricing details for plan: "${plan.name}"`);
    } else {
      plans.push(plan);
      this.addAuditLog(logUser?.id || 'system', 'CREATE_PRICING', `Configured a new subscription plan option: "${plan.name}"`);
    }
    this.set('picsqueeze-plans-v2', plans);
  }

  public deletePricingPlan(id: string): void {
    const plans = this.getPricingPlans();
    const target = plans.find(p => p.id === id);
    const logUser = this.getLoggedInUser();
    if (target) {
      this.addAuditLog(logUser?.id || 'system', 'DELETE_PRICING', `Removed plan configuration: "${target.name}"`);
    }
    const filtered = plans.filter(p => p.id !== id);
    this.set('picsqueeze-plans-v2', filtered);
  }

  // --- Website Content ---
  public getWebsiteContent(): WebsiteContent {
    return this.get<WebsiteContent>('picsqueeze-content-v2', DEFAULT_WEBSITE_CONTENT);
  }

  public saveWebsiteContent(content: WebsiteContent): void {
    this.set('picsqueeze-content-v2', content);
    const logUser = this.getLoggedInUser();
    this.addAuditLog(logUser?.id || 'system', 'UPDATE_HOMEPAGE_COPY', 'Re-authored global marketing copy on home lander.');
  }

  // --- Contact Messages ---
  public getMessages(): ContactMessage[] {
    return this.get<ContactMessage[]>('picsqueeze-messages-v2', DEFAULT_MESSAGES);
  }

  public saveMessages(msgs: ContactMessage[]): void {
    this.set('picsqueeze-messages-v2', msgs);
  }

  public addMessage(msg: ContactMessage): void {
    const msgs = this.getMessages();
    msgs.unshift(msg);
    this.saveMessages(msgs);
  }
}

export const cmsDb = new CMSDatabase();
