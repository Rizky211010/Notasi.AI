'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/ui/Input';

interface ContactPageProps {
  setPage: (page: string) => void;
}

export default function ContactPage({ setPage }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Pesan Anda telah terkirim! Kami akan menghubungi Anda segera.');
  };

  return (
    <div className="pt-32 pb-24 px-4 relative min-h-screen">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-300/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-300/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-blue-300/10 blur-[100px]" />
        <div className="absolute inset-0 bg-grid-indigo-200/20 bg-[size:20px_20px] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50/80 backdrop-blur-sm border border-indigo-100 text-indigo-600 font-medium text-sm mb-6 shadow-sm">
            <MessageCircle size={16} />
            <span>Hubungi Kami</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Mari <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Berbincang</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Ada pertanyaan atau masukan? Tim kami siap membantu Anda kapan saja.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Cards */}
            <div className="space-y-6">
              <div className="p-8 bg-white/80 backdrop-blur-xl rounded-[2rem] border border-white/50 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform duration-300">
                  <Mail size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Email</h3>
                <p className="text-slate-600 mb-4">Kirim email untuk pertanyaan umum</p>
                <a href="mailto:hello@notasi.ai" className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
                  hello@notasi.ai
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div className="p-8 bg-white/80 backdrop-blur-xl rounded-[2rem] border border-white/50 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-purple-200 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Live Chat</h3>
                <p className="text-slate-600 mb-4">Chat langsung dengan tim support</p>
                <button className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                  Mulai Chat
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="p-8 bg-white/80 backdrop-blur-xl rounded-[2rem] border border-white/50 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-300">
                  <Phone size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Telepon</h3>
                <p className="text-slate-600 mb-4">Senin - Jumat, 09:00 - 17:00 WIB</p>
                <a href="tel:+6221-1234-5678" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  +62 21-1234-5678
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Office Address */}
            <div className="p-8 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2rem] text-white shadow-xl shadow-indigo-200/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -z-10 translate-x-1/2 -translate-y-1/2" />
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <MapPin size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2">Kantor Kami</h3>
              <p className="text-white/90 leading-relaxed mb-6">
                Jl. Sudirman No. 123<br />
                Jakarta Selatan, 12190<br />
                Indonesia
              </p>
              <div className="flex items-center gap-3 text-white/80 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm w-fit">
                <Clock size={16} />
                <span className="text-sm font-medium">Senin - Jumat, 09:00 - 17:00 WIB</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/50 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl -z-10 opacity-50 translate-x-1/2 -translate-y-1/2" />
              
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Kirim Pesan</h2>
              <p className="text-slate-600 mb-8 text-lg">Isi form di bawah dan kami akan merespons dalam 24 jam</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Nama Lengkap</label>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-white/50 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 rounded-2xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Email</label>
                    <Input
                      type="email"
                      placeholder="nama@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-white/50 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 rounded-2xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Subjek</label>
                  <Input
                    type="text"
                    placeholder="Pilih topik..."
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="bg-white/50 border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 rounded-2xl"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Pesan</label>
                  <textarea
                    rows={6}
                    placeholder="Tulis pesan Anda di sini..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white/50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"
                  />
                </div>

                <Button type="submit" className="w-full py-4 text-lg rounded-2xl shadow-lg shadow-indigo-200 group">
                  <span className="flex items-center justify-center gap-2">
                    Kirim Pesan
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
