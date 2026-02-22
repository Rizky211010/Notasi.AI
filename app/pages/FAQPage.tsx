'use client';

import { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

interface FAQPageProps {
  setPage: (page: string) => void;
}

const FAQ_CATEGORIES = [
  {
    name: 'Umum',
    questions: [
      {
        q: 'Apa itu Notasi.AI?',
        a: 'Notasi.AI adalah platform berbasis AI yang dapat mengkonversi not balok (staff notation) ke not angka (numeric notation) dan sebaliknya. Cocok untuk musisi, arranger, pendidik musik, dan paduan suara.',
      },
      {
        q: 'Format file apa saja yang didukung?',
        a: 'Kami mendukung input berupa PDF, PNG, JPG, dan MusicXML. Untuk output, Anda dapat mengekspor ke PDF, PNG, MIDI, dan MusicXML.',
      },
      {
        q: 'Seberapa akurat hasil konversinya?',
        a: 'AI kami memiliki tingkat akurasi hingga 99.8% untuk partitur dengan kualitas scan yang baik. Anda juga dapat melakukan editing manual jika diperlukan.',
      },
    ],
  },
  {
    name: 'Konversi',
    questions: [
      {
        q: 'Berapa lama proses konversi?',
        a: 'Rata-rata proses konversi memakan waktu kurang dari 5 detik untuk satu halaman partitur. Untuk file yang lebih besar, waktu dapat bervariasi.',
      },
      {
        q: 'Apakah bisa konversi batch (banyak file sekaligus)?',
        a: 'Ya, fitur batch processing tersedia untuk pengguna paket Studio. Anda dapat mengupload hingga 50 file sekaligus.',
      },
      {
        q: 'Bagaimana jika hasil konversi tidak akurat?',
        a: 'Anda dapat menggunakan editor interaktif kami untuk melakukan koreksi manual. Tim support kami juga siap membantu jika Anda mengalami kesulitan.',
      },
    ],
  },
  {
    name: 'Akun & Pembayaran',
    questions: [
      {
        q: 'Bagaimana cara berlangganan?',
        a: 'Anda dapat memilih paket yang sesuai di halaman Pricing, lalu ikuti proses pembayaran. Kami menerima kartu kredit/debit, transfer bank, dan e-wallet.',
      },
      {
        q: 'Apakah ada free trial?',
        a: 'Ya, paket Starter kami gratis selamanya dengan batasan 5 konversi per bulan. Ini memungkinkan Anda mencoba fitur dasar sebelum upgrade.',
      },
      {
        q: 'Bagaimana cara membatalkan langganan?',
        a: 'Anda dapat membatalkan langganan kapan saja melalui halaman Pengaturan > Langganan. Akses premium akan tetap aktif hingga akhir periode billing.',
      },
      {
        q: 'Apakah ada jaminan uang kembali?',
        a: 'Ya, kami menawarkan jaminan uang kembali 14 hari untuk semua paket berbayar jika Anda tidak puas dengan layanan kami.',
      },
    ],
  },
  {
    name: 'Teknis',
    questions: [
      {
        q: 'Apakah ada API yang tersedia?',
        a: 'Ya, API tersedia untuk pengguna paket Studio. Dokumentasi lengkap dapat diakses di developer portal kami.',
      },
      {
        q: 'Browser apa yang didukung?',
        a: 'Kami mendukung semua browser modern termasuk Chrome, Firefox, Safari, dan Edge versi terbaru.',
      },
      {
        q: 'Apakah data saya aman?',
        a: 'Ya, semua data dienkripsi dengan standar industri (AES-256). Kami tidak membagikan data Anda kepada pihak ketiga.',
      },
    ],
  },
];

export default function FAQPage({ setPage }: FAQPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filteredCategories = FAQ_CATEGORIES.map((category) => ({
    ...category,
    questions: category.questions.filter(
      (q) =>
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.questions.length > 0);

  return (
    <div className="pt-32 pb-24 px-4 relative min-h-screen">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-300/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-300/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-blue-300/10 blur-[100px]" />
        <div className="absolute inset-0 bg-grid-indigo-200/20 bg-[size:20px_20px] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50/80 backdrop-blur-sm border border-indigo-100 text-indigo-600 font-medium text-sm mb-6 shadow-sm">
            <HelpCircle size={16} />
            <span>Pusat Bantuan</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Pertanyaan yang Sering <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Diajukan</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Temukan jawaban cepat untuk pertanyaan umum seputar layanan Notasi.AI
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-2xl mx-auto mb-16 group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
          <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl border border-white/50 shadow-xl flex items-center p-2">
            <Search className="text-slate-400 ml-4" size={24} />
            <input
              type="text"
              placeholder="Cari pertanyaan Anda di sini..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 bg-transparent border-none focus:outline-none text-slate-900 placeholder:text-slate-400 text-lg"
            />
          </div>
        </div>

        {/* FAQ List */}
        <div className="space-y-12">
          {filteredCategories.map((category) => (
            <div key={category.name} className="animate-fade-in">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
                </div>
                {category.name}
              </h2>
              <div className="space-y-4">
                {category.questions.map((item, idx) => {
                  const itemId = `${category.name}-${idx}`;
                  const isOpen = openItems.includes(itemId);

                  return (
                    <div
                      key={idx}
                      className={`bg-white/80 backdrop-blur-xl rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isOpen 
                          ? 'border-indigo-200 shadow-lg shadow-indigo-100/50' 
                          : 'border-white/50 shadow-md hover:shadow-lg hover:border-indigo-100'
                      }`}
                    >
                      <button
                        onClick={() => toggleItem(itemId)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left group"
                      >
                        <span className={`font-semibold text-lg pr-4 transition-colors ${isOpen ? 'text-indigo-600' : 'text-slate-900 group-hover:text-indigo-600'}`}>
                          {item.q}
                        </span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500'}`}>
                          <ChevronDown
                            size={20}
                            className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </div>
                      </button>
                      <div 
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                            {item.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          
          {filteredCategories.length === 0 && (
            <div className="text-center py-12 bg-white/50 backdrop-blur-sm rounded-3xl border border-white/50">
              <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                <Search size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Tidak ada hasil ditemukan</h3>
              <p className="text-slate-500">Coba gunakan kata kunci pencarian yang berbeda.</p>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="mt-20 relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-indigo-600 to-purple-700 p-10 text-center shadow-2xl shadow-indigo-200/50">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -z-0 -translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 mx-auto bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
              <MessageCircle size={32} />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Masih Punya Pertanyaan?
            </h3>
            <p className="text-indigo-100 text-lg mb-8 max-w-xl mx-auto">
              Tim support kami siap membantu Anda 24/7. Jangan ragu untuk menghubungi kami kapan saja.
            </p>
            <button
              onClick={() => setPage('contact')}
              className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold text-lg hover:bg-indigo-50 hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Hubungi Tim Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
