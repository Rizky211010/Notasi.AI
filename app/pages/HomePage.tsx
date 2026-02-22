'use client';

import { Star, ArrowRightLeft, Play, Layers, FileAudio, Download, ArrowRight, Check, Music, FileText } from 'lucide-react';
import Button from '../components/Button';

interface HomePageProps {
  setPage: (page: string) => void;
}

export default function HomePage({ setPage }: HomePageProps) {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-24 animate-fade-in-up relative">
          {/* Decorative glow behind hero */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl -z-10 rounded-full" />
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-indigo-100 shadow-sm text-indigo-600 text-sm font-semibold mb-8 hover:shadow-md transition-shadow cursor-default">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            AI Music Engine v2.0 Telah Hadir
          </div>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Ubah Notasi Musik <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 drop-shadow-sm">
              Dalam Hitungan Detik
            </span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Platform AI tercanggih untuk mengubah Not Balok ke Not Angka (dan sebaliknya). 
            Cocok untuk paduan suara, arranger, dan pendidik musik.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Button onClick={() => setPage('balok-to-angka')} icon={ArrowRightLeft} className="w-full sm:w-auto text-lg">
              Mulai Konversi Sekarang
            </Button>
            <Button variant="secondary" icon={Play} className="w-full sm:w-auto text-lg">
              Lihat Demo
            </Button>
          </div>
        </div>

        {/* Stats / Trust */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 mb-24 bg-white/60 backdrop-blur-md rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-200/20">
          {[
            { label: 'Musisi Aktif', value: '10,000+' },
            { label: 'Akurasi AI', value: '99.8%' },
            { label: 'Format File', value: 'PDF, XML, MIDI' },
            { label: 'Proses', value: '< 5 Detik' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</h3>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Conversion Options */}
        <div className="mb-32 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-transparent via-indigo-50/50 to-transparent -z-10" />
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Pilih Jenis Konversi</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Konversi dua arah dengan akurasi AI tinggi, mendukung berbagai format file musik standar industri.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Balok to Angka */}
            <div 
              onClick={() => setPage('balok-to-angka')}
              className="group p-10 bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-indigo-100/80 cursor-pointer hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-100 via-indigo-50/50 to-transparent rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-700" />
              
              <div className="flex items-center gap-5 mb-8 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center text-indigo-600 border border-slate-100 group-hover:scale-110 transition-transform duration-500">
                  <FileText size={32} strokeWidth={1.5} />
                </div>
                <ArrowRight className="text-indigo-300 w-8 h-8 group-hover:translate-x-2 transition-transform duration-500" />
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-xl shadow-indigo-500/30 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-500">
                  <Music size={32} strokeWidth={1.5} />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4 relative z-10">Not Balok → Not Angka</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed relative z-10">
                Upload partitur PDF atau gambar, AI akan mengkonversi ke format not angka siap pakai dengan presisi tinggi.
              </p>
              <div className="flex items-center gap-3 text-indigo-600 font-semibold group-hover:gap-5 transition-all relative z-10 bg-indigo-50 w-fit px-6 py-3 rounded-full group-hover:bg-indigo-100">
                <span>Mulai Konversi</span>
                <ArrowRight size={20} />
              </div>
            </div>

            {/* Angka to Balok */}
            <div 
              onClick={() => setPage('angka-to-balok')}
              className="group p-10 bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-violet-100/80 cursor-pointer hover:shadow-2xl hover:shadow-violet-500/20 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-violet-100 via-violet-50/50 to-transparent rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-700" />
              
              <div className="flex items-center gap-5 mb-8 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center text-violet-600 border border-slate-100 group-hover:scale-110 transition-transform duration-500">
                  <Music size={32} strokeWidth={1.5} />
                </div>
                <ArrowRight className="text-violet-300 w-8 h-8 group-hover:translate-x-2 transition-transform duration-500" />
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 shadow-xl shadow-violet-500/30 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-500">
                  <FileText size={32} strokeWidth={1.5} />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4 relative z-10">Not Angka → Not Balok</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed relative z-10">
                Ketik not angka langsung atau paste dari dokumen, dapatkan partitur profesional berstandar internasional.
              </p>
              <div className="flex items-center gap-3 text-violet-600 font-semibold group-hover:gap-5 transition-all relative z-10 bg-violet-50 w-fit px-6 py-3 rounded-full group-hover:bg-violet-100">
                <span>Mulai Konversi</span>
                <ArrowRight size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Fitur Unggulan</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Teknologi AI terdepan yang dirancang khusus untuk memahami kompleksitas notasi musik dengan hasil terbaik.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: 'AI Scan Presisi', icon: Layers, desc: 'Mendeteksi nada, ritme, dan tanda dinamika dengan akurasi tinggi menggunakan model vision terbaru.', color: 'indigo' },
              { title: 'Editor Interaktif', icon: FileAudio, desc: 'Edit hasil konversi langsung di browser sebelum diunduh dengan antarmuka yang intuitif.', color: 'violet' },
              { title: 'Multi-Format Export', icon: Download, desc: 'Unduh dalam format PDF siap cetak, MIDI untuk playback audio, atau MusicXML untuk software lain.', color: 'blue' },
            ].map((feature, idx) => (
              <div key={idx} className="p-10 bg-white/60 backdrop-blur-lg rounded-[2rem] border border-slate-200/60 hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-${feature.color}-500/10 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-700`} />
                <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-50 text-${feature.color}-600 flex items-center justify-center mb-8 group-hover:bg-${feature.color}-600 group-hover:text-white transition-colors duration-500 shadow-sm`}>
                  <feature.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-lg">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features Highlight Section */}
        <div className="mb-32 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-[3rem] p-16 text-white relative overflow-hidden shadow-2xl shadow-indigo-900/20 border border-slate-700/50">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[150px] opacity-30 mix-blend-screen" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500 rounded-full blur-[120px] opacity-30 mix-blend-screen" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 mb-8 shadow-xl">
              <Star className="text-yellow-400" size={32} fill="currentColor" />
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Semua Fitur Gratis</h2>
            <p className="text-xl text-slate-300 mb-12 leading-relaxed">
              Nikmati semua fitur konversi tanpa batasan. 100% gratis untuk semua pengguna, didukung oleh teknologi AI terbaik.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
              <div className="flex items-center gap-3 text-lg bg-white/5 px-6 py-3 rounded-full border border-white/10 backdrop-blur-sm">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check size={14} className="text-green-400" strokeWidth={3} />
                </div>
                <span className="font-medium">Unlimited Konversi</span>
              </div>
              <div className="flex items-center gap-3 text-lg bg-white/5 px-6 py-3 rounded-full border border-white/10 backdrop-blur-sm">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check size={14} className="text-green-400" strokeWidth={3} />
                </div>
                <span className="font-medium">Export PDF, MIDI, XML</span>
              </div>
              <div className="flex items-center gap-3 text-lg bg-white/5 px-6 py-3 rounded-full border border-white/10 backdrop-blur-sm">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check size={14} className="text-green-400" strokeWidth={3} />
                </div>
                <span className="font-medium">Tanpa Watermark</span>
              </div>
            </div>
            <Button onClick={() => setPage('balok-to-angka')} className="!bg-white !text-slate-900 hover:!bg-slate-100 text-lg">
              Mulai Konversi Sekarang
            </Button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center py-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-t from-indigo-50/80 to-transparent -z-10 rounded-[3rem]" />
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Siap Mengubah Partitur Anda?
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Bergabung dengan 10,000+ musisi, arranger, dan pendidik yang sudah menggunakan Notasi.AI untuk mempercepat alur kerja mereka.
          </p>
          <Button onClick={() => setPage('balok-to-angka')} icon={ArrowRight} className="text-lg mx-auto">
            Mulai Sekarang - Gratis
          </Button>
        </div>
      </div>
    </div>
  );
}
