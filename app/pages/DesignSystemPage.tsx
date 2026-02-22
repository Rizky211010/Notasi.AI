'use client';

import { Download } from 'lucide-react';
import Button from '../components/Button';

export default function DesignSystemPage() {
  return (
    <div className="pt-28 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Design System</h1>
          <p className="text-slate-500 text-lg">Panduan visual untuk UI &quot;AI Converter Notasi Musik&quot;. Mengusung gaya modern, clean, dan premium.</p>
        </div>

        <section className="mb-16">
          <h2 className="text-xl font-bold border-b border-slate-200 pb-2 mb-6 text-slate-800">1. Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="h-24 rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-500/30 flex items-center justify-center text-white font-mono text-xs">Primary</div>
              <p className="font-medium text-sm">Indigo 600</p>
              <p className="text-xs text-slate-500">Action, Brand, Links</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-mono text-xs">Surface Dark</div>
              <p className="font-medium text-sm">Slate 900</p>
              <p className="text-xs text-slate-500">Headings, Dark Mode</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 rounded-2xl bg-violet-500 flex items-center justify-center text-white font-mono text-xs">Accent</div>
              <p className="font-medium text-sm">Violet 500</p>
              <p className="text-xs text-slate-500">Gradients, Highlights</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 font-mono text-xs">Background</div>
              <p className="font-medium text-sm">Slate 50</p>
              <p className="text-xs text-slate-500">Page Background</p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-xl font-bold border-b border-slate-200 pb-2 mb-6 text-slate-800">2. Typography</h2>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 space-y-6">
            <div>
              <h1 className="text-5xl font-bold text-slate-900">Heading 1</h1>
              <p className="text-xs text-slate-400 mt-1 font-mono">Bold / 3rem / Tight Tracking</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Heading 2</h2>
              <p className="text-xs text-slate-400 mt-1 font-mono">Bold / 1.875rem</p>
            </div>
            <div>
              <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
                Body Large. AI Notasi Musik menggunakan font sans-serif modern (Inter atau Plus Jakarta Sans) untuk keterbacaan maksimal pada not angka maupun antarmuka.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-xl font-bold border-b border-slate-200 pb-2 mb-6 text-slate-800">3. Components & Interactive</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <Button>Primary Button</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="dark" icon={Download}>With Icon</Button>
              </div>
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 relative overflow-hidden">
              <h3 className="text-sm font-bold text-slate-500 uppercase mb-4">Glassmorphism Card</h3>
              <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-xl text-white">
                <h4 className="font-bold text-lg mb-2">Glass Card</h4>
                <p className="text-white/70 text-sm">Efek blur dan transparansi digunakan untuk memberikan kesan kedalaman dan premium.</p>
              </div>
              {/* Abstract orb */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[60px] opacity-50"></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
