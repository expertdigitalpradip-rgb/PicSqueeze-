import React, { useState, useEffect } from 'react';
import { 
  Users, Trash2, Edit, Save, ShieldAlert, CheckCircle, 
  Search, ShieldCheck, Mail, Calendar, Key, UserPlus, X, ListCollapse
} from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { UserAccount, AuditLog } from '../types';

interface UsersProps {
  triggerToast: (txt: string) => void;
  setConfirmDialog: (dialog: { text: string; onConfirm: () => void } | null) => void;
}

export default function AdminUsers({ triggerToast, setConfirmDialog }: UsersProps) {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);

  useEffect(() => {
    setUsers(cmsDb.getUsers());
    setLogs(cmsDb.getAuditLogs());
  }, []);

  const refreshList = () => {
    setUsers(cmsDb.getUsers());
    setLogs(cmsDb.getAuditLogs());
  };

  const handleSaveRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    cmsDb.saveUser(editingUser);
    setEditingUser(null);
    refreshList();
    triggerToast('User roles & account state synchronized successfully.');
  };

  const handleDelete = (id: string, name: string) => {
    setConfirmDialog({
      text: `Are you sure you want to permanently revoke all access and delete user "${name}"?`,
      onConfirm: () => {
        cmsDb.deleteUser(id);
        refreshList();
        setConfirmDialog(null);
        triggerToast('User account removed.');
      }
    });
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'June 23, 2026';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-6 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white flex items-center space-x-2">
            <span>Identity Controls & Security Logs</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              User Access
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Audit administrative credentials, modify roles, suspend user sessions, and track activity audit streams.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Users Management Table (Col-span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-gray-150 bg-white p-5 dark:border-zinc-850 dark:bg-zinc-950/40">
            {/* Search row */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Filter users by email or username..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-9 pr-4 py-2 text-xs text-gray-950 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-100 dark:divide-zinc-900 text-left text-xs">
                <thead className="bg-gray-50 text-gray-400 dark:bg-zinc-900/60 dark:text-zinc-500">
                  <tr>
                    <th className="px-4 py-3 text-4xs font-extrabold uppercase tracking-wider">User details</th>
                    <th className="px-4 py-3 text-4xs font-extrabold uppercase tracking-wider">CMS Role</th>
                    <th className="px-4 py-3 text-4xs font-extrabold uppercase tracking-wider">Access Status</th>
                    <th className="px-4 py-3 text-4xs font-extrabold uppercase tracking-wider">Joined Date</th>
                    <th className="px-4 py-3 text-4xs font-extrabold uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-zinc-900 text-gray-600 dark:text-zinc-300">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/25 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={u.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'} 
                            alt="" 
                            className="h-8 w-8 rounded-full object-cover border border-gray-100 dark:border-zinc-800"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <p className="font-extrabold text-gray-900 dark:text-white truncate">{u.name}</p>
                            <p className="text-3xs text-gray-400 truncate mt-0.5">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex rounded-md px-2 py-0.5 text-4xs font-extrabold uppercase ${
                          u.role === 'admin' 
                            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400' 
                            : u.role === 'editor' 
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400'
                            : 'bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-zinc-400'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {u.status === 'active' ? (
                          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                            ● Authorized
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-0.5 text-3xs font-extrabold text-red-700 dark:bg-red-950/40 dark:text-red-400">
                            ● Suspended
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-400 font-medium">
                        {formatDate(u.joinedDate)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => setEditingUser({ ...u })}
                            className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-950 dark:hover:bg-zinc-900 dark:hover:text-white"
                            title="Edit User Role"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          
                          {u.email !== 'expertdigitalpradip@gmail.com' && (
                            <button
                              onClick={() => handleDelete(u.id, u.name)}
                              className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20"
                              title="Delete Account"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Core System Audit Logs - Complete list below table */}
          <div className="rounded-2xl border border-gray-150 bg-white p-5 dark:border-zinc-850 dark:bg-zinc-950/40">
            <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider pb-3 border-b border-gray-50 dark:border-zinc-900 flex items-center justify-between mb-4">
              <span>Security Access Logs History</span>
              <span className="text-3xs text-gray-400 normal-case">Displaying audit queue</span>
            </h3>

            <div className="space-y-4 max-h-[340px] overflow-y-auto pr-2">
              {logs.map((log) => (
                <div key={log.id} className="flex items-start space-x-3 text-xs pb-3.5 border-b border-gray-50 dark:border-zinc-900/30 last:border-0 last:pb-0 font-medium">
                  <div className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-extrabold text-gray-950 dark:text-white uppercase tracking-wider text-3xs">{log.action}</p>
                      <span className="text-4xs text-gray-400 font-normal">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-2xs text-gray-500 dark:text-zinc-400 mt-0.5">{log.details}</p>
                    <code className="text-4xs text-gray-400 block mt-0.5 truncate">
                      IP: {log.ipAddress} • {log.userName} ({log.userEmail})
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Quick Role Customizer overlay (Col-span 1) */}
        <div>
          {editingUser ? (
            <form onSubmit={handleSaveRole} className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-5 sticky top-24">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-zinc-900">
                <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">Access Config</h3>
                <button type="button" onClick={() => setEditingUser(null)} className="text-gray-400 hover:text-gray-600"><X className="h-4 w-4" /></button>
              </div>

              <div>
                <p className="text-4xs font-black uppercase text-gray-400">Target User</p>
                <p className="text-xs font-extrabold text-gray-950 dark:text-white mt-1">{editingUser.name}</p>
                <p className="text-3xs text-gray-400 font-medium">{editingUser.email}</p>
              </div>

              {/* Role Selection */}
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Administrative Role</label>
                <select
                  value={editingUser.role}
                  onChange={(e) => setEditingUser(prev => prev ? ({ ...prev, role: e.target.value as any }) : null)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-950 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                >
                  <option value="user">Regular User</option>
                  <option value="editor">CMS Content Editor</option>
                  <option value="moderator">Community Moderator</option>
                  <option value="admin">System Administrator</option>
                </select>
              </div>

              {/* Status selection */}
              <div>
                <label className="block text-4xs font-black uppercase tracking-wider text-gray-400 dark:text-zinc-500 mb-2">Account status</label>
                <select
                  value={editingUser.status}
                  onChange={(e) => setEditingUser(prev => prev ? ({ ...prev, status: e.target.value as any }) : null)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-950 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                >
                  <option value="active">Active & Authorized</option>
                  <option value="suspended">Suspended / Revoked</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 py-2.5 text-xs font-bold text-white transition-all shadow-md"
              >
                <Save className="h-4 w-4" />
                <span>Save Access Parameters</span>
              </button>
            </form>
          ) : (
            <div className="rounded-2xl border border-gray-150 bg-gray-50/50 p-6 dark:border-zinc-850 dark:bg-zinc-950/20 space-y-4 text-xs font-medium text-gray-600 dark:text-zinc-400 leading-relaxed sticky top-24">
              <ShieldCheck className="h-8 w-8 text-emerald-500" />
              <h4 className="font-extrabold text-gray-950 dark:text-white uppercase tracking-wider text-xs">Role Based Controls Matrix</h4>
              <p className="text-3xs">
                PicSqueeze CMS isolates page authoring capabilities securely:
              </p>
              <ul className="space-y-2.5 text-3xs list-disc pl-4">
                <li><strong className="text-gray-900 dark:text-white">Admin:</strong> Complete operational access (CMS content, plans billing setups, API toolkit specifications, audit logs, contact responses).</li>
                <li><strong className="text-gray-900 dark:text-white">Editor:</strong> Manage Static landing pages, compile blogs tutorials, and organize Media Library folders.</li>
                <li><strong className="text-gray-900 dark:text-white">User:</strong> standard registered guest with private profile history metrics.</li>
              </ul>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
