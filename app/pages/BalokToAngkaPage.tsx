'use client';

import { useState } from 'react';
import { Music, ArrowRight, FileText, Download, Sparkles, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import UploadArea from '../components/UploadArea';
import AIProcessingModal from '../components/AIProcessingModal';
import ScoreViewer from '../components/ScoreViewer';
import AudioPlayer from '../components/AudioPlayer';
import { conversionApi } from '../lib/api';

interface BalokToAngkaPageProps {
  setPage: (page: string) => void;
}

export default function BalokToAngkaPage({ setPage }: BalokToAngkaPageProps) {
  const [step, setStep] = useState<'upload' | 'processing' | 'result'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setError('');
  };

  const handleStartConversion = async () => {
    if (!selectedFile) {
      console.log('⚠️ No file selected');
      setError('Silakan pilih file terlebih dahulu');
      return;
    }

    console.log('\n🎵 ========================================');
    console.log('🎵 Starting Conversion');
    console.log('🎵 ========================================');
    console.log('📁 File:', selectedFile.name);
    console.log('   MIME:', selectedFile.type);
    console.log('   Size:', selectedFile.size, 'bytes');
    console.log('   Is PDF:', selectedFile.type === 'application/pdf');
    
    setError('');
    setStep('processing');

    try {
      const response = await conversionApi.balokToAngka(selectedFile);
      
      console.log('📦 Full response:', response);
      
      if (response.success && response.data) {
        console.log('✅ Conversion successful!');
        console.log('📝 Result data:', response.data);
        setResult(response.data);
        setStep('result');
      } else {
        const errorMsg = response.error || 'Konversi gagal. Silakan coba lagi.';
        console.error('❌ Conversion failed:', errorMsg);
        setError(errorMsg);
        setStep('upload');
      }
    } catch (err: any) {
      console.error('❌ Conversion exception:', err);
      const errorMsg = err.message || 'Terjadi kesalahan saat konversi';
      setError(errorMsg);
      setStep('upload');
    }
  };

  const handleProcessingComplete = () => {
    setStep('result');
  };

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-indigo-300/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-violet-300/20 blur-[120px]" />
        <div className="absolute inset-0 bg-grid-indigo-200/20 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/80 backdrop-blur-md border border-indigo-100/80 shadow-sm mb-8">
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <FileText size={20} strokeWidth={2.5} />
              <span>Not Balok</span>
            </div>
            <ArrowRight size={20} className="text-indigo-300" strokeWidth={2.5} />
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <span>Not Angka</span>
              <Music size={20} strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Konversi Not Balok ke Not Angka
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Upload partitur not balok Anda dan AI kami akan mengkonversinya ke format not angka dengan akurasi tinggi dalam hitungan detik.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-16 gap-4 bg-white/60 backdrop-blur-md py-4 px-8 rounded-full border border-slate-200/60 shadow-sm w-fit mx-auto">
          {['Upload', 'Proses AI', 'Hasil'].map((label, idx) => {
            const currentIdx = step === 'upload' ? 0 : step === 'processing' ? 1 : 2;
            const isActive = idx <= currentIdx;
            const isCurrent = idx === currentIdx;

            return (
              <div key={idx} className="flex items-center gap-3">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                  transition-all duration-500
                  ${isCurrent
                    ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30 scale-110'
                    : isActive
                      ? 'bg-green-500 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }
                `}>
                  {isActive && idx < currentIdx ? '✓' : idx + 1}
                </div>
                <span className={`text-sm font-semibold tracking-wide transition-colors duration-500 ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>
                  {label}
                </span>
                {idx < 2 && (
                  <div className={`w-12 h-[2px] mx-2 transition-colors duration-500 ${isActive && idx < currentIdx ? 'bg-green-500' : 'bg-slate-200'}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Upload Step */}
        {step === 'upload' && (
          <div className="max-w-2xl mx-auto animate-fade-in">
            {error && (
              <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3">
                <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <UploadArea onFileSelect={handleFileSelect} />
            
            {selectedFile && (
              <div className="mt-8 text-center">
                <p className="text-sm text-slate-600 mb-4">File dipilih: <span className="font-medium">{selectedFile.name}</span></p>
                <Button onClick={handleStartConversion} icon={Sparkles}>
                  Mulai Konversi dengan AI
                </Button>
              </div>
            )}

            {/* Note for PDF */}
            {selectedFile?.type === 'application/pdf' && (
              <p className="mt-4 text-sm text-amber-600 text-center">
                ⚠️ Untuk file PDF, hanya halaman pertama yang akan dikonversi.
              </p>
            )}

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-4 mt-12">
              {[
                { icon: '⚡', title: 'Super Cepat', desc: 'Proses < 5 detik' },
                { icon: '🎯', title: 'Akurasi 99.8%', desc: 'AI terlatih' },
                { icon: '📄', title: 'Multi Format', desc: 'PDF, PNG, JPG, WEBP' },
              ].map((item, idx) => (
                <div key={idx} className="text-center p-4 rounded-xl bg-white border border-slate-100">
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <h4 className="font-semibold text-slate-900 text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Result Step */}
        {step === 'result' && result && (
          <div className="animate-fade-in">
            <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200">
              <p className="text-sm text-green-700 font-medium">✓ Konversi berhasil! Akurasi: {(result.accuracy || 0).toFixed(1)}%</p>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-900 mb-4 text-sm">Hasil Konversi</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-xs text-slate-500">Status</p>
                      <p className="font-medium text-slate-900 capitalize">{result.status}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Waktu Proses</p>
                      <p className="font-medium text-slate-900">{(result.processing_time_ms || 0) / 1000}s</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-900 mb-4 text-sm">Download</h3>
                  <div className="space-y-2">
                    <Button variant="secondary" className="w-full justify-start !px-3 !py-2 text-sm" icon={Download}>Download TXT</Button>
                    <Button variant="secondary" className="w-full justify-start !px-3 !py-2 text-sm" icon={Music}>Download MIDI</Button>
                  </div>
                </div>

                <AudioPlayer title="Preview Audio" />
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                <ScoreViewer className="h-[700px]" />
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-center gap-4 mt-8">
              <Button variant="secondary" onClick={() => setStep('upload')}>
                Konversi File Lain
              </Button>
              <Button onClick={() => setPage('dashboard')}>
                Simpan ke Dashboard
              </Button>
            </div>
          </div>
        )}

        {/* Processing Modal */}
        <AIProcessingModal
          isOpen={step === 'processing'}
          onComplete={handleProcessingComplete}
          fileName={selectedFile?.name}
        />
      </div>
    </div>
  );
}
