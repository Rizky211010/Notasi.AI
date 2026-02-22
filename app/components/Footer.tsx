'use client';

import { Music, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-xl border-t border-slate-200/60 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                <Music size={20} fill="currentColor" />
              </div>
              <div>
                <span className="font-bold text-lg text-slate-900 tracking-tight">Notasi.AI</span>
              </div>
            </div>
            <p className="text-slate-500 leading-relaxed mb-6">
              Platform konversi musik cerdas bertenaga AI untuk musisi, arranger, dan pendidik modern.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-6 tracking-wide">Produk</h4>
            <ul className="space-y-4 text-slate-500">
              <li className="hover:text-indigo-600 hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 transition-opacity"></span>Konverter</li>
              <li className="hover:text-indigo-600 hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 transition-opacity"></span>Dashboard</li>
              <li className="hover:text-indigo-600 hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 transition-opacity"></span>Editor Notasi</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-6 tracking-wide">Dukungan</h4>
            <ul className="space-y-4 text-slate-500">
              <li className="hover:text-indigo-600 hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 transition-opacity"></span>Panduan</li>
              <li className="hover:text-indigo-600 hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 transition-opacity"></span>FAQ</li>
              <li className="hover:text-indigo-600 hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 transition-opacity"></span>Kontak</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-6 tracking-wide">Legal</h4>
            <ul className="space-y-4 text-slate-500">
              <li className="hover:text-indigo-600 hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 transition-opacity"></span>Privasi</li>
              <li className="hover:text-indigo-600 hover:translate-x-1 transition-all cursor-pointer flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-indigo-400 opacity-0 transition-opacity"></span>Syarat Ketentuan</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} Notasi.AI. All rights reserved.</p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 hover:scale-110 transition-all cursor-pointer shadow-sm">
              <Mail size={18}/>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
