import React, { useState, useEffect } from 'react';
import { 
  Mail, Search, Trash2, Eye, EyeOff, MessageSquare, 
  Send, X, CheckCircle, AlertCircle, Calendar, User
} from 'lucide-react';
import { cmsDb } from '../lib/cmsDb';
import { ContactMessage } from '../types';

interface ContactInboxProps {
  triggerToast: (txt: string) => void;
  setConfirmDialog: (dialog: { text: string; onConfirm: () => void } | null) => void;
}

export default function AdminContact({ triggerToast, setConfirmDialog }: ContactInboxProps) {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedMsg, setSelectedMsg] = useState<ContactMessage | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Simulated replying states
  const [replyText, setReplyText] = useState<string>('');
  const [isSendingReply, setIsSendingReply] = useState<boolean>(false);

  useEffect(() => {
    setMessages(cmsDb.getMessages());
  }, []);

  const refreshList = () => {
    setMessages(cmsDb.getMessages());
  };

  const handleToggleRead = (id: string) => {
    const updated = messages.map(m => {
      if (m.id === id) {
        return { ...m, isRead: !m.isRead };
      }
      return m;
    });
    setMessages(updated);
    cmsDb.saveMessages(updated);
    triggerToast('Message read state updated.');
  };

  const handleDelete = (id: string, name: string) => {
    setConfirmDialog({
      text: `Are you sure you want to permanently delete support message entry from "${name}"?`,
      onConfirm: () => {
        const filtered = messages.filter(m => m.id !== id);
        setMessages(filtered);
        cmsDb.saveMessages(filtered);
        setConfirmDialog(null);
        triggerToast('Message permanently deleted.');
        if (selectedMsg?.id === id) setSelectedMsg(null);
      }
    });
  };

  const handleOpenMessage = (msg: ContactMessage) => {
    setSelectedMsg(msg);
    if (!msg.isRead) {
      // Mark as read automatically when opened
      const updated = messages.map(m => {
        if (m.id === msg.id) return { ...m, isRead: true };
        return m;
      });
      setMessages(updated);
      cmsDb.saveMessages(updated);
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedMsg) return;

    setIsSendingReply(true);
    setTimeout(() => {
      setIsSendingReply(false);
      triggerToast(`Replying email dispatched to "${selectedMsg.email}" successfully.`);
      setReplyText('');
      setSelectedMsg(null);
      // Track action in Audit logs!
      const logUser = cmsDb.getLoggedInUser();
      cmsDb.addAuditLog(logUser?.id || 'system', 'REPLY_SUPPORT_MESSAGE', `Dispatched support reply to email ${selectedMsg.email}: "${selectedMsg.subject}"`);
    }, 1200);
  };

  const filteredMessages = messages.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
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
            <span>Customer Support Messages</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-3xs font-extrabold uppercase text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
              Inbox Setup
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">Review contact questions, track ticket topics, toggle read status, and dispatch quick client replies.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Message Directory List (Col-span 2) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-gray-150 bg-white p-5 dark:border-zinc-850 dark:bg-zinc-950/40">
            {/* Search Input */}
            <div className="relative mb-5">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search inbox by subject, message content, or client email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
              />
            </div>

            {/* List */}
            {filteredMessages.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-zinc-900/60">
                {filteredMessages.map((msg) => (
                  <div 
                    key={msg.id} 
                    onClick={() => handleOpenMessage(msg)}
                    className={`p-4 hover:bg-gray-50/75 dark:hover:bg-zinc-900/10 cursor-pointer transition-all flex items-start justify-between rounded-xl ${
                      selectedMsg?.id === msg.id 
                        ? 'bg-gray-50 dark:bg-zinc-900/20 border border-emerald-500/10' 
                        : ''
                    }`}
                  >
                    <div className="min-w-0 flex-1 pr-4">
                      <div className="flex items-center space-x-2">
                        {!msg.isRead && (
                          <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0 shadow-sm animate-pulse" />
                        )}
                        <span className={`text-xs ${msg.isRead ? 'text-gray-500 dark:text-zinc-400' : 'text-gray-900 dark:text-white font-extrabold'}`}>
                          {msg.name}
                        </span>
                        <span className="text-3xs text-gray-400 truncate font-medium">({msg.email})</span>
                      </div>
                      
                      <h4 className={`text-xs mt-1.5 truncate ${msg.isRead ? 'text-gray-600 dark:text-zinc-400 font-medium' : 'text-gray-900 dark:text-white font-extrabold'}`}>
                        {msg.subject}
                      </h4>
                      
                      <p className="text-3xs text-gray-400 mt-1 line-clamp-1 leading-relaxed font-normal">
                        {msg.message}
                      </p>
                    </div>

                    <div className="text-right shrink-0 flex flex-col items-end justify-between self-stretch">
                      <span className="text-4xs text-gray-400 font-bold uppercase">{formatDate(msg.date)}</span>
                      <div className="flex items-center space-x-2.5 mt-2 opacity-80 hover:opacity-100">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleRead(msg.id);
                          }}
                          className="rounded p-1 text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400"
                          title={msg.isRead ? "Mark Unread" : "Mark Read"}
                        >
                          {msg.isRead ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(msg.id, msg.name);
                          }}
                          className="rounded p-1 text-gray-400 hover:text-red-500 dark:hover:text-red-400"
                          title="Delete Support Ticket"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center rounded-2xl border border-dashed border-gray-200 p-12 dark:border-zinc-800 max-w-sm mx-auto">
                <Mail className="mx-auto h-8 w-8 text-gray-400" />
                <h3 className="mt-2 text-xs font-bold text-gray-900 dark:text-white">Inbox Clean</h3>
                <p className="mt-1 text-2xs text-gray-500 dark:text-zinc-400">All client support conversations resolved and completed.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Message Reader & Simulated Email Reply (Col-span 1) */}
        <div>
          {selectedMsg ? (
            <div className="rounded-2xl border border-gray-150 bg-white p-6 dark:border-zinc-850 dark:bg-zinc-950/40 space-y-6 sticky top-24 shadow-sm animate-fade-in">
              <div className="flex items-center justify-between pb-3.5 border-b border-gray-100 dark:border-zinc-900">
                <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">Ticket Reader</h3>
                <button 
                  onClick={() => setSelectedMsg(null)}
                  className="rounded-lg p-1 text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Message metadata details */}
              <div className="space-y-3 text-2xs font-medium text-gray-600 dark:text-zinc-400">
                <div>
                  <p className="text-4xs uppercase text-gray-400">From Name</p>
                  <p className="text-xs font-extrabold text-gray-900 dark:text-white mt-0.5">{selectedMsg.name}</p>
                  <p className="text-3xs text-emerald-600 dark:text-emerald-400 font-semibold">{selectedMsg.email}</p>
                </div>
                <div>
                  <p className="text-4xs uppercase text-gray-400">Sent Date</p>
                  <p className="text-3xs font-semibold text-gray-900 dark:text-white mt-0.5">{formatDate(selectedMsg.date)}</p>
                </div>
                <div>
                  <p className="text-4xs uppercase text-gray-400">Subject Topic</p>
                  <p className="text-xs font-extrabold text-gray-900 dark:text-white mt-0.5">{selectedMsg.subject}</p>
                </div>
                <div>
                  <p className="text-4xs uppercase text-gray-400">Core Message Inquiry</p>
                  <div className="mt-1.5 p-3.5 rounded-xl bg-gray-50 border dark:bg-zinc-900/50 dark:border-zinc-850 text-gray-800 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
                    {selectedMsg.message}
                  </div>
                </div>
              </div>

              {/* Reply Form */}
              <form onSubmit={handleSendReply} className="space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-900">
                <h4 className="text-3xs font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-widest flex items-center space-x-1.5">
                  <MessageSquare className="h-4 w-4" />
                  <span>Compose Email Response</span>
                </h4>
                
                <textarea
                  rows={4}
                  required
                  placeholder={`Write your official response email to ${selectedMsg.name}...`}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-xs text-gray-900 focus:outline-none focus:bg-white focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
                />

                <button
                  type="submit"
                  disabled={isSendingReply || !replyText.trim()}
                  className="w-full flex items-center justify-center space-x-1.5 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-zinc-950 py-2.5 text-xs font-extrabold hover:opacity-90 disabled:opacity-50 transition-all shadow-md"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{isSendingReply ? 'Dispatching Reply...' : 'Send Outbound Reply'}</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="rounded-2xl border border-gray-150 bg-gray-50/50 p-6 dark:border-zinc-850 dark:bg-zinc-950/20 space-y-3.5 text-xs font-medium text-gray-600 dark:text-zinc-400 leading-relaxed sticky top-24">
              <MessageSquare className="h-8 w-8 text-emerald-500" />
              <h4 className="font-extrabold text-gray-950 dark:text-white uppercase tracking-wider text-xs">Administrative Inbox Help</h4>
              <p className="text-3xs">
                Select a message on the left list column to read details. Once opened, you can draft an email reply which automatically simulates the transaction in our administrative logs database records.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
