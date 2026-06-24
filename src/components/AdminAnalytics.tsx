import React, { useState, useEffect } from 'react';
import { 
  Users, Sliders, ArrowUpRight, TrendingUp, Sparkles, Database, FileText, 
  Trash2, RefreshCw, AlertCircle, ShieldAlert, CheckCircle, Clock
} from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { CompressionStats, AuditLog } from '../types';

interface AnalyticsProps {
  stats: CompressionStats;
  visitorCount: number;
  onResetStats: () => void;
  triggerToast: (txt: string) => void;
  setConfirmDialog: (dialog: { text: string; onConfirm: () => void } | null) => void;
}

export default function AdminAnalytics({ stats, visitorCount, onResetStats, triggerToast, setConfirmDialog }: AnalyticsProps) {
  const [analyticsData, setAnalyticsData] = useState(cmsDb.getAnalytics());
  const [logs, setLogs] = useState<AuditLog[]>([]);

  useEffect(() => {
    setLogs(cmsDb.getAuditLogs().slice(0, 5));
  }, []);

  const formatBytes = (bytes: number) => {
    if (!bytes || bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleReset = () => {
    setConfirmDialog({
      text: 'Are you sure you want to reset file counters and saved metrics to zero?',
      onConfirm: () => {
        onResetStats();
        triggerToast('Analytics reset successfully completed!');
        setConfirmDialog(null);
      }
    });
  };

  // Safe maximum values for relative graph scale calculation
  const maxVisitors = Math.max(...analyticsData.dailyVisitorCount.map(d => d.visitors), 100);
  const maxCompressions = Math.max(...analyticsData.dailyCompressionCount.map(d => d.compressions), 500);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <span>System Insights Overview</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              Live Feed
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Real-time performance analytics, visitor logs, and compressor efficiency trackers.</p>
        </div>

        <button
          onClick={handleReset}
          className="mt-4 sm:mt-0 flex items-center space-x-1.5 rounded-xl border border-red-200 hover:border-red-300 bg-red-50 text-red-700 px-3.5 py-2 text-xs font-bold dark:bg-zinc-900/40 dark:border-zinc-800 dark:text-red-400"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Reset Live Metrics</span>
        </button>
      </div>

      {/* Numerical Stats row */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Visitors */}
        <div className="rounded-2xl border border-gray-150 bg-white p-5 shadow-sm dark:border-zinc-850 dark:bg-zinc-950/40">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-extrabold uppercase tracking-widest text-gray-400 dark:text-zinc-500">Website Traffic</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400">
              <Users className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">{visitorCount}</h3>
            <p className="mt-1 flex items-center text-3xs font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="mr-0.5 h-3 w-3" />
              <span>+18.4% monthly increase</span>
            </p>
          </div>
        </div>

        {/* Total Files Compressed */}
        <div className="rounded-2xl border border-gray-150 bg-white p-5 shadow-sm dark:border-zinc-850 dark:bg-zinc-950/40">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-extrabold uppercase tracking-widest text-gray-400 dark:text-zinc-500">Files Squeezed</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
              <Sliders className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">{stats.totalFiles}</h3>
            <p className="mt-1 flex items-center text-3xs font-semibold text-emerald-600 dark:text-emerald-400">
              <Sparkles className="mr-0.5 h-3 w-3" />
              <span>Instant client-side optimization</span>
            </p>
          </div>
        </div>

        {/* Total Bytes Saved */}
        <div className="rounded-2xl border border-gray-150 bg-white p-5 shadow-sm dark:border-zinc-850 dark:bg-zinc-950/40">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-extrabold uppercase tracking-widest text-gray-400 dark:text-zinc-500">SaaS Bandwidth Saved</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400">
              <Database className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white truncate">{formatBytes(stats.totalSavedSize)}</h3>
            <p className="mt-1 flex items-center text-3xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>{stats.totalOriginalSize > 0 ? ((stats.totalSavedSize / stats.totalOriginalSize) * 100).toFixed(1) : '72.4'}% compression ratio</span>
            </p>
          </div>
        </div>

        {/* Website Performance SLA */}
        <div className="rounded-2xl border border-gray-150 bg-white p-5 shadow-sm dark:border-zinc-850 dark:bg-zinc-950/40">
          <div className="flex items-center justify-between">
            <span className="text-3xs font-extrabold uppercase tracking-widest text-gray-400 dark:text-zinc-500">Global API Load Time</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
              <Clock className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">12 ms</h3>
            <p className="mt-1 flex items-center text-3xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>99.99% Node availability</span>
            </p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Visitors Area Chart */}
        <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/30">
          <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6 flex items-center justify-between">
            <span>Daily Active Visitors</span>
            <span className="text-3xs font-normal text-gray-400">Last 7 days</span>
          </h3>

          <div className="h-48 flex items-end justify-between gap-2 pt-4 relative">
            {/* Guide line tags */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gray-50 dark:bg-zinc-900" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-50 dark:bg-zinc-900" />

            {analyticsData.dailyVisitorCount.map((item, idx) => {
              const heightPct = (item.visitors / maxVisitors) * 85 + 10;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center group relative z-10">
                  {/* Tooltip */}
                  <div className="absolute -top-10 scale-0 group-hover:scale-100 bg-gray-900 text-white dark:bg-white dark:text-gray-950 px-2 py-1 rounded-md text-3xs font-extrabold shadow-md transition-all duration-150 pointer-events-none">
                    {item.visitors} users
                  </div>
                  
                  {/* Bar pillar */}
                  <div 
                    style={{ height: `${heightPct}%` }} 
                    className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-emerald-600 to-teal-400 opacity-80 group-hover:opacity-100 transition-all shadow-sm"
                  />
                  <span className="mt-2 text-4xs font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase">{item.date}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compression Load Column Chart */}
        <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/30">
          <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6 flex items-center justify-between">
            <span>Daily Optimization Tasks</span>
            <span className="text-3xs font-normal text-gray-400">Last 7 days</span>
          </h3>

          <div className="h-48 flex items-end justify-between gap-2 pt-4 relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-gray-50 dark:bg-zinc-900" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-50 dark:bg-zinc-900" />

            {analyticsData.dailyCompressionCount.map((item, idx) => {
              const heightPct = (item.compressions / maxCompressions) * 85 + 10;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center group relative z-10">
                  <div className="absolute -top-10 scale-0 group-hover:scale-100 bg-gray-900 text-white dark:bg-white dark:text-gray-950 px-2 py-1 rounded-md text-3xs font-extrabold shadow-md transition-all duration-150 pointer-events-none">
                    {item.compressions} files
                  </div>
                  
                  <div 
                    style={{ height: `${heightPct}%` }} 
                    className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-indigo-600 to-violet-400 opacity-80 group-hover:opacity-100 transition-all shadow-sm"
                  />
                  <span className="mt-2 text-4xs font-bold text-gray-400 dark:text-zinc-500 tracking-wider uppercase">{item.date}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Row for Popular pages & Recent Actions logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Popular Pages */}
        <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/30 lg:col-span-5">
          <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-5">Popular Page Views</h3>
          
          <div className="space-y-4">
            {analyticsData.popularPages.map((page, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs pb-3 border-b border-gray-50 dark:border-zinc-900/40 last:border-0 last:pb-0">
                <div className="min-w-0 flex-1 pr-3">
                  <p className="font-extrabold text-gray-900 dark:text-white truncate">{page.title}</p>
                  <code className="text-3xs text-gray-400 block mt-0.5 truncate">{page.url}</code>
                </div>
                <div className="text-right">
                  <span className="rounded bg-gray-50 px-2 py-1 text-3xs font-bold text-gray-600 dark:bg-zinc-900 dark:text-zinc-400">
                    {page.views.toLocaleString()} views
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Audit Logs */}
        <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/30 lg:col-span-7">
          <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-5 flex items-center justify-between">
            <span>Audit Logging Stream</span>
            <span className="text-3xs text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest">Security Monitored</span>
          </h3>

          <div className="space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start space-x-3.5 text-xs pb-4 border-b border-gray-50 dark:border-zinc-900/40 last:border-0 last:pb-0">
                <div className="mt-1 flex h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-extrabold text-gray-900 dark:text-white">{log.action}</p>
                    <span className="text-4xs font-bold text-gray-400 dark:text-zinc-500">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-2xs text-gray-500 dark:text-zinc-400 mt-1">{log.details}</p>
                  <p className="text-4xs text-gray-400 dark:text-zinc-500 mt-0.5 font-mono">
                    IP: {log.ipAddress} • {log.userName} ({log.userEmail})
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
