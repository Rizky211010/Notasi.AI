'use client';

import { Check, Star, Zap, Crown } from 'lucide-react';
import Button from '../components/Button';

interface PricingPageProps {
  setPage: (page: string) => void;
}

const PLANS = [
  {
    name: 'Starter',
    icon: Star,
    price: 'Gratis',
    period: 'selamanya',
    description: 'Cocok untuk mencoba fitur dasar',
    features: [
      '5 Konversi per bulan',
      'Export PDF standar',
      'Basic AI Model',
      'Watermark pada hasil',
      'Email support',
    ],
    limitations: [
      'Tidak ada batch processing',
      'Tidak ada API access',
    ],
    cta: 'Mulai Gratis',
    variant: 'secondary' as const,
  },
  {
    name: 'Pro',
    icon: Zap,
    price: 'Rp 49.000',
    period: '/bulan',
    description: 'Untuk musisi dan arranger profesional',
    features: [
      'Unlimited Konversi',
      'Export PDF, MIDI, MusicXML',
      'High-Accuracy AI Model',
      'Tanpa watermark',
      'Priority support 24/7',
      'Audio playback preview',
      'Cloud storage 5GB',
    ],
    limitations: [],
    cta: 'Berlangganan Pro',
    variant: 'primary' as const,
    recommended: true,
  },
  {
    name: 'Studio',
    icon: Crown,
    price: 'Rp 199.000',
    period: '/bulan',
    description: 'Untuk tim dan institusi musik',
    features: [
      'Semua fitur Pro',
      'Multi-user (5 akun)',
      'API Access',
      'Custom branding',
      'Batch processing',
      'Cloud storage 50GB',
      'Dedicated account manager',
      'SLA 99.9% uptime',
    ],
    limitations: [],
    cta: 'Hubungi Sales',
    variant: 'dark' as const,
  },
];

export default function PricingPage({ setPage }: PricingPageProps) {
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
            <Star size={16} />
            <span>Harga Transparan</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Pilih Paket yang{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Tepat untuk Anda
            </span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Mulai gratis, upgrade kapan saja. Tanpa biaya tersembunyi.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 items-center">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`
                  relative rounded-[2.5rem] p-8 transition-all duration-500
                  ${plan.recommended
                    ? 'bg-gradient-to-b from-indigo-600 to-purple-700 text-white shadow-2xl shadow-indigo-500/40 md:scale-110 z-10 border border-indigo-400/30'
                    : 'bg-white/80 backdrop-blur-xl border border-white/50 shadow-xl hover:shadow-2xl hover:-translate-y-2'
                  }
                `}
              >
                {plan.recommended && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-full text-sm font-bold shadow-lg shadow-orange-500/30 flex items-center gap-2">
                    <Crown size={16} />
                    PALING POPULER
                  </div>
                )}

                {/* Plan Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner
                    ${plan.recommended ? 'bg-white/20 backdrop-blur-md text-white' : 'bg-gradient-to-br from-indigo-50 to-purple-50 text-indigo-600'}
                  `}>
                    <Icon size={28} />
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${plan.recommended ? 'text-white' : 'text-slate-900'}`}>
                      {plan.name}
                    </h3>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-5xl font-extrabold tracking-tight ${plan.recommended ? 'text-white' : 'text-slate-900'}`}>
                      {plan.price}
                    </span>
                    <span className={`text-lg font-medium ${plan.recommended ? 'text-indigo-200' : 'text-slate-500'}`}>
                      {plan.period}
                    </span>
                  </div>
                  <p className={`mt-3 text-base ${plan.recommended ? 'text-indigo-100' : 'text-slate-600'}`}>
                    {plan.description}
                  </p>
                </div>

                {/* CTA Button */}
                <button
                  className={`
                    w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 mb-8 shadow-lg
                    ${plan.recommended 
                      ? 'bg-white text-indigo-600 hover:bg-indigo-50 hover:scale-105 shadow-white/20' 
                      : 'bg-slate-900 text-white hover:bg-indigo-600 hover:scale-105 shadow-slate-900/20'
                    }
                  `}
                  onClick={() => setPage('register')}
                >
                  {plan.cta}
                </button>

                {/* Features */}
                <div className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 group">
                      <div className={`
                        w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors
                        ${plan.recommended 
                          ? 'bg-indigo-500/50 text-white group-hover:bg-white/20' 
                          : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100'
                        }
                      `}>
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className={`text-base font-medium ${plan.recommended ? 'text-indigo-50' : 'text-slate-700'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Link */}
        <div className="text-center bg-white/50 backdrop-blur-sm rounded-3xl p-8 border border-white/50 shadow-lg max-w-2xl mx-auto">
          <p className="text-lg text-slate-700">
            Masih ragu atau punya pertanyaan khusus?{' '}
            <br className="md:hidden" />
            <button onClick={() => setPage('faq')} className="text-indigo-600 hover:text-indigo-700 font-bold underline decoration-2 underline-offset-4 transition-colors">
              Lihat FAQ
            </button>
            {' '}atau{' '}
            <button onClick={() => setPage('contact')} className="text-indigo-600 hover:text-indigo-700 font-bold underline decoration-2 underline-offset-4 transition-colors">
              hubungi tim kami
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
