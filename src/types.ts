export interface CompressedImage {
  id: string;
  name: string;
  originalSize: number;
  compressedSize: number;
  originalUrl: string;
  compressedUrl: string;
  originalWidth: number;
  originalHeight: number;
  compressedWidth: number;
  compressedHeight: number;
  format: string;
  quality: number;
  progress: number;
  status: 'idle' | 'compressing' | 'completed' | 'failed';
  savedBytes: number;
  savedPercentage: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  isPopular: boolean;
  description: string;
  features: string[];
}

export interface WebsiteContent {
  heroTitle: string;
  heroSub: string;
  statsTitle: string;
  featureTitle: string;
  featureSub: string;
}

export interface CompressionStats {
  totalFiles: number;
  totalOriginalSize: number; // in bytes
  totalCompressedSize: number; // in bytes
  totalSavedSize: number; // in bytes
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage: string;
  author: string;
  category: string;
  tags: string[];
  status: 'draft' | 'published' | 'scheduled';
  publishDate: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface CMSPage {
  id: string;
  title: string;
  slug: string;
  content: string;
  lastUpdated: string;
  isActive: boolean;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: number; // bytes
  type: string; // e.g. "image/png", "image/jpeg"
  dimensions?: string; // e.g. "1200x800"
  uploadedAt: string;
}

export interface SEOSettings {
  websiteTitle: string;
  metaDescription: string;
  keywords: string;
  openGraphImage: string;
  robotsTxt: string;
  sitemapXml: string;
  googleAnalyticsCode: string;
  searchConsoleVerification: string;
  facebookAppId?: string;
  twitterHandle?: string;
}

export interface CompressorSettings {
  maxUploadSizeMb: number;
  allowedFormats: string[]; // e.g. ["jpeg", "png", "webp", "gif"]
  defaultQuality: number; // e.g. 75
  enableResize: boolean;
  enableFormatConversion: boolean;
  enableBatchZipDownload: boolean;
  dailyCompressionLimitGuest: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'moderator' | 'user';
  status: 'active' | 'suspended';
  avatar?: string;
  joinedDate: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  action: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface AnalyticsData {
  dailyVisitorCount: { date: string; visitors: number }[];
  dailyCompressionCount: { date: string; compressions: number }[];
  popularPages: { url: string; title: string; views: number }[];
  formatDistribution: { name: string; value: number }[];
}

