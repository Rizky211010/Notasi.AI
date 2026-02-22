'use client';

import { useState, useEffect } from 'react';
import { Music, History, CreditCard, Settings, HelpCircle, CheckCircle, Loader2, Download, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { conversionApi, ConversionResult } from '../lib/api';

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const [conversions, setConversions] = useState<ConversionResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      fetchHistory();
    } else {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  const fetchHistory = async () => {
    try {
      const response = await conversionApi.getHistory();
      if (response.success && response.data) {
        setConversions(response.data);
      } else {
        // Use sample data if no history
        setConversions([]);
      }
    } catch (err) {
      setError('Gagal mengambil riwayat konversi');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Baru saja';
    if (diffMins < 60) return `${diffMins} menit lalu`;
    if (diffHours < 24) return `${diffHours} jam lalu`;
    if (diffDays < 7) return `${diffDays} hari lalu`;
    return date.toLocaleDateString('id-ID');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return { label: 'Selesai', color: 'bg-green-100 text-green-700', icon: CheckCircle };
      case 'processing':
        return { label: 'Proses', color: 'bg-amber-100 text-amber-700', icon: Loader2 };
      case 'failed':
        return { label: 'Gagal', color: 'bg-red-100 text-red-700', icon: AlertCircle };
      default:
        return { label: status, color: 'bg-slate-100 text-slate-700', icon: CheckCircle };
    }
  };

  const getConversionTypeLabel = (type: string) => {
    switch (type) {
      case 'balok_to_angka':
        return 'Balok → Angka';
      case 'angka_to_balok':
        return 'Angka → Balok';
      default:
        return type;
    }
  };

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-indigo-300/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-violet-300/20 blur-[120px]" />
        <div className="absolute inset-0 bg-grid-indigo-200/20 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 relative z-10">
        {/* Sidebar */}
        <aside className="w-full md:w-72 flex-shrink-0">
          <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-200/60 p-8 sticky top-32">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/30">
                {user?.name ? user.name.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">{user?.name || 'User'}</h3>
                <p className="text-sm text-slate-500 truncate max-w-[150px]">{user?.email || 'Guest'}</p>
              </div>
            </div>
            <nav className="space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-50 text-indigo-700 font-semibold text-sm transition-colors">
                <History size={20}/> Riwayat Konversi
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors">
                <CreditCard size={20}/> Langganan
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors">
                <Settings size={20}/> Pengaturan
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium text-sm transition-colors">
                <HelpCircle size={20}/> Bantuan
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-6 bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-slate-200/60 shadow-sm">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Riwayat Konversi</h2>
              <p className="text-slate-500 text-sm">Kelola dan unduh hasil konversi Anda sebelumnya</p>
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <input 
                type="text" 
                placeholder="Cari file..." 
                className="flex-1 sm:flex-initial px-5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/80 shadow-sm transition-shadow hover:shadow-md" 
              />
              <Button className="!py-3 !px-6 !text-sm shadow-lg shadow-indigo-500/20">Upload Baru</Button>
            </div>
          </div>

          {error && (
            <div className="mb-8 p-5 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-4 shadow-sm">
              <AlertCircle size={24} className="text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-200/60 overflow-hidden">
            {isLoading ? (
              <div className="p-20 text-center">
                <Loader2 size={48} className="animate-spin text-indigo-600 mx-auto mb-6" />
                <p className="text-slate-500 font-medium text-lg">Memuat riwayat konversi...</p>
              </div>
            ) : conversions.length === 0 ? (
              <div className="p-20 text-center">
                <div className="w-24 h-24 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100">
                  <Music size={40} className="text-slate-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-slate-700 mb-3">Belum ada riwayat konversi</h3>
                <p className="text-slate-500 text-lg">Mulai konversi pertama Anda sekarang!</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-xs text-slate-500 uppercase tracking-wider">
                      <th className="p-4 font-semibold">ID Konversi</th>
                      <th className="p-4 font-semibold">Tipe</th>
                      <th className="p-4 font-semibold">Tanggal</th>
                      <th className="p-4 font-semibold">Status</th>
                      <th className="p-4 font-semibold text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {conversions.map((conversion) => {
                      const statusInfo = getStatusBadge(conversion.status);
                      const StatusIcon = statusInfo.icon;
                      return (
                        <tr key={conversion.id} className="hover:bg-slate-50 transition-colors group">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Music size={16} /></div>
                              <span className="font-medium text-slate-900 font-mono text-xs">{conversion.id.slice(0, 8)}...</span>
                            </div>
                          </td>
                          <td className="p-4 text-sm text-slate-600">{getConversionTypeLabel(conversion.conversion_type)}</td>
                          <td className="p-4 text-sm text-slate-500">{formatDate(conversion.created_at)}</td>
                          <td className="p-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}>
                              <StatusIcon size={12} className={conversion.status === 'processing' ? 'animate-spin' : ''} />
                              {statusInfo.label}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <button className="text-slate-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all">
                              <Download size={18} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            <div className="p-4 border-t border-slate-100 bg-slate-50 text-center text-sm text-slate-500">
              {conversions.length > 0 ? `Menampilkan ${conversions.length} konversi` : 'Tidak ada data'}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
