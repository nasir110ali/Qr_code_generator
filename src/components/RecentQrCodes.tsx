import React, { useState } from 'react';
import { 
  History, 
  Trash2, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  ArrowUpRight, 
  Link as LinkIcon, 
  FileText, 
  Wifi, 
  Mail, 
  Phone, 
  User, 
  Clock,
  Sparkles
} from 'lucide-react';
import { RecentQrItem, QrType } from '../types';

interface RecentQrCodesProps {
  items: RecentQrItem[];
  onLoadItem: (item: RecentQrItem) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
}

function formatRelativeTime(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 30) return 'Just now';
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return new Date(timestamp).toLocaleDateString();
}

function getTypeIcon(type: QrType) {
  switch (type) {
    case 'url':
      return <LinkIcon className="w-3.5 h-3.5 text-blue-600" />;
    case 'text':
      return <FileText className="w-3.5 h-3.5 text-slate-600" />;
    case 'wifi':
      return <Wifi className="w-3.5 h-3.5 text-emerald-600" />;
    case 'email':
      return <Mail className="w-3.5 h-3.5 text-purple-600" />;
    case 'phone':
      return <Phone className="w-3.5 h-3.5 text-amber-600" />;
    case 'vcard':
      return <User className="w-3.5 h-3.5 text-indigo-600" />;
    default:
      return <LinkIcon className="w-3.5 h-3.5 text-blue-600" />;
  }
}

export const RecentQrCodes: React.FC<RecentQrCodesProps> = ({
  items,
  onLoadItem,
  onDeleteItem,
  onClearAll,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleDownloadItem = (item: RecentQrItem) => {
    const link = document.createElement('a');
    link.href = item.dataUrl;
    link.download = `quickqr-${item.type}-${item.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = async (item: RecentQrItem) => {
    try {
      await navigator.clipboard.writeText(item.rawValue);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  if (!items || items.length === 0) {
    return (
      <div id="recent-codes" className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 text-center">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400 border border-slate-200 shadow-xs">
            <History className="w-5 h-5 text-slate-500" />
          </div>
          <h3 className="font-bold text-slate-900 text-base mb-1">
            Recent QR Codes
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Your last 5 created QR codes in this session will appear here automatically. You will be able to reload, edit, or re-download them in one click.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="recent-codes" className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <History className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900">
                  Recent QR Codes
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                  {items.length} / 5 saved
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Created during your current session • Saved in local storage
              </p>
            </div>
          </div>

          <button
            onClick={onClearAll}
            className="self-start sm:self-center flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-600 font-medium transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        </div>

        {/* 5 Item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-6">
          {items.map((item) => {
            return (
              <div
                key={item.id}
                className="group relative bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 hover:shadow-md"
              >
                {/* Delete button (hover) */}
                <button
                  onClick={() => onDeleteItem(item.id)}
                  title="Remove from history"
                  className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {/* Thumbnail Preview */}
                <div>
                  <div
                    className="w-full aspect-square rounded-xl p-2 flex items-center justify-center border border-slate-200/80 mb-3 shadow-2xs group-hover:scale-[1.02] transition-transform"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    <img
                      src={item.dataUrl}
                      alt={item.title}
                      className="w-full h-full object-contain rounded"
                    />
                  </div>

                  {/* Type Badge & Time */}
                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-slate-700 bg-white border border-slate-200/80 px-1.5 py-0.5 rounded-md">
                      {getTypeIcon(item.type)}
                      <span>{item.type}</span>
                    </span>
                    <span className="text-slate-600 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {formatRelativeTime(item.timestamp)}
                    </span>
                  </div>

                  {/* Title / Value snippet */}
                  <h4
                    className="font-bold text-slate-900 text-xs truncate mb-1"
                    title={item.title}
                  >
                    {item.title}
                  </h4>
                  <p
                    className="text-[11px] text-slate-600 truncate font-mono mb-3"
                    title={item.rawValue}
                  >
                    {item.rawValue}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="space-y-1.5 pt-2 border-t border-slate-200/60">
                  <button
                    onClick={() => onLoadItem(item)}
                    className="w-full py-1.5 px-2 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Load & Edit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => handleDownloadItem(item)}
                      title="Download PNG"
                      className="py-1 px-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <Download className="w-3 h-3 text-slate-500" />
                      <span>PNG</span>
                    </button>

                    <button
                      onClick={() => handleCopyLink(item)}
                      title="Copy raw encoded data"
                      className="py-1 px-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-500" />
                      )}
                      <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
