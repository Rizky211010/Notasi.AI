'use client';

import { useState } from 'react';
import { Music, ArrowRight, FileText, Download, Sparkles, Edit3, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import AIProcessingModal from '../components/AIProcessingModal';
import AudioPlayer from '../components/AudioPlayer';
import { conversionApi } from '../lib/api';

interface AngkaToBalokPageProps {
  setPage: (page: string) => void;
}

export default function AngkaToBalokPage({ setPage }: AngkaToBalokPageProps) {
  const [step, setStep] = useState<'input' | 'processing' | 'result'>('input');
  const [notation, setNotation] = useState(`5 . 3 4 | 5 . 3 4 | 5 . 5 . | 1' . . 0
In - do - ne - sia  ta - nah  a - ir - ku

3 . 1 2 | 3 . 1 2 | 3 . 3 . | 5 . . 0
Ta - nah  tum - pah  da - rah - ku`);
  const [settings, setSettings] = useState({
    title: 'Indonesia Raya',
    composer: 'W.R. Supratman',
    key: 'C Mayor',
    timeSignature: '4/4',
  });
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleStartConversion = async () => {
    if (!notation.trim()) {
      setError('Silakan masukkan notasi angka terlebih dahulu');
      return;
    }

    setError('');
    setStep('processing');

    try {
      const response = await conversionApi.angkaToBalok(notation, {
        title: settings.title,
        composer: settings.composer,
        key: settings.key,
        timeSignature: settings.timeSignature,
      });

      if (response.success && response.data) {
        setResult(response.data);
        setStep('result');
      } else {
        setError(response.error || 'Konversi gagal. Silakan cek format notasi Anda.');
        setStep('input');
      }
    } catch (err) {
      setError('Terjadi kesalahan saat konversi');
      setStep('input');
    }
  };

  const handleProcessingComplete = () => {
    setStep('result');
  };

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-violet-300/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-purple-300/20 blur-[120px]" />
        <div className="absolute inset-0 bg-grid-indigo-200/20 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/80 backdrop-blur-md border border-violet-100/80 shadow-sm mb-8">
            <div className="flex items-center gap-2 text-violet-600 font-bold">
              <Music size={20} strokeWidth={2.5} />
              <span>Not Angka</span>
            </div>
            <ArrowRight size={20} className="text-violet-300" strokeWidth={2.5} />
            <div className="flex items-center gap-2 text-violet-600 font-bold">
              <span>Not Balok</span>
              <FileText size={20} strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Konversi Not Angka ke Not Balok
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Ketik atau paste not angka Anda dan AI akan menghasilkan partitur not balok profesional berstandar internasional.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-16 gap-4 bg-white/60 backdrop-blur-md py-4 px-8 rounded-full border border-slate-200/60 shadow-sm w-fit mx-auto">
          {['Input', 'Proses AI', 'Hasil'].map((label, idx) => {
            const currentIdx = step === 'input' ? 0 : step === 'processing' ? 1 : 2;
            const isActive = idx <= currentIdx;
            const isCurrent = idx === currentIdx;

            return (
              <div key={idx} className="flex items-center gap-3">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                  transition-all duration-500
                  ${isCurrent
                    ? 'bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/30 scale-110'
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

        {/* Input Step */}
        {step === 'input' && (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Input Area */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <Edit3 size={18} className="text-violet-600" />
                      Editor Not Angka
                    </h3>
                    <span className="text-xs text-slate-400">Ketik atau paste not angka</span>
                  </div>
                  <textarea
                    value={notation}
                    onChange={(e) => setNotation(e.target.value)}
                    placeholder="Contoh: 5 . 3 4 | 5 . 3 4 | 5 . 5 . | 1' . . 0"
                    className="w-full h-64 p-4 rounded-xl border border-slate-200 font-mono text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none"
                  />
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-xs text-slate-400">
                      Tips: Gunakan | untuk pemisah birama, . untuk ketukan, &apos; untuk oktaf tinggi
                    </p>
                    <Button onClick={handleStartConversion} icon={Sparkles}>
                      Konversi ke Balok
                    </Button>
                  </div>
                </div>
              </div>

              {/* Settings */}
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-900 mb-4 text-sm">Pengaturan</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-slate-500 block mb-1">Judul Lagu</label>
                      <input 
                        type="text" 
                        placeholder="Indonesia Raya"
                        className="w-full p-2 rounded-lg border border-slate-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 block mb-1">Komposer</label>
                      <input 
                        type="text" 
                        placeholder="W.R. Supratman"
                        className="w-full p-2 rounded-lg border border-slate-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 block mb-1">Nada Dasar</label>
                      <select className="w-full p-2 rounded-lg border border-slate-200 text-sm">
                        <option>C Mayor</option>
                        <option>G Mayor</option>
                        <option>F Mayor</option>
                        <option>D Mayor</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 block mb-1">Birama</label>
                      <select className="w-full p-2 rounded-lg border border-slate-200 text-sm">
                        <option>4/4</option>
                        <option>3/4</option>
                        <option>6/8</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 block mb-1">Tempo (BPM)</label>
                      <input 
                        type="number" 
                        defaultValue={100}
                        className="w-full p-2 rounded-lg border border-slate-200 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="bg-violet-50 rounded-2xl p-5 border border-violet-100">
                  <h3 className="font-bold text-violet-900 mb-3 text-sm">Panduan Notasi</h3>
                  <div className="space-y-2 text-xs text-violet-700">
                    <div><code className="bg-white px-1 rounded">1-7</code> = Not Angka</div>
                    <div><code className="bg-white px-1 rounded">.</code> = Perpanjangan</div>
                    <div><code className="bg-white px-1 rounded">|</code> = Garis Birama</div>
                    <div><code className="bg-white px-1 rounded">0</code> = Diam (Rest)</div>
                    <div><code className="bg-white px-1 rounded">&apos;</code> = Oktaf Atas</div>
                    <div><code className="bg-white px-1 rounded">,</code> = Oktaf Bawah</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Result Step */}
        {step === 'result' && (
          <div className="animate-fade-in">
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-900 mb-4 text-sm">Download</h3>
                  <div className="space-y-2">
                    <Button variant="secondary" icon={Download} className="w-full !py-2 text-sm">
                      PDF
                    </Button>
                    <Button variant="secondary" icon={Download} className="w-full !py-2 text-sm">
                      PNG
                    </Button>
                    <Button variant="secondary" icon={Download} className="w-full !py-2 text-sm">
                      MIDI
                    </Button>
                    <Button variant="secondary" icon={Download} className="w-full !py-2 text-sm">
                      MusicXML
                    </Button>
                  </div>
                </div>

                <AudioPlayer title="Preview Audio" />
              </div>

              {/* Main Content - Staff Notation Preview */}
              <div className="lg:col-span-3">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="h-14 border-b border-slate-100 flex items-center justify-between px-6 bg-slate-50/50">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-700">Indonesia Raya - Staff Notation</span>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-green-100 text-green-700 font-bold">
                        READY
                      </span>
                    </div>
                  </div>

                  <div className="p-8 min-h-[600px] bg-slate-50/30 flex justify-center">
                    <div className="bg-white shadow-xl p-10 w-full max-w-[800px]">
                      {/* Mock Staff Notation */}
                      <div className="text-center mb-8">
                        <h2 className="text-2xl font-serif font-bold">Indonesia Raya</h2>
                        <p className="text-sm text-slate-500 italic">W.R. Supratman</p>
                      </div>

                      {/* Staff Lines Mock */}
                      {[1, 2, 3, 4].map((line) => (
                        <div key={line} className="mb-8">
                          <div className="relative h-20 mb-4">
                            {/* 5 staff lines */}
                            {[0, 1, 2, 3, 4].map((i) => (
                              <div 
                                key={i} 
                                className="absolute w-full h-px bg-slate-300"
                                style={{ top: `${i * 20}%` }}
                              />
                            ))}
                            {/* Mock notes */}
                            <div className="absolute inset-0 flex items-center justify-around">
                              {[1, 2, 3, 4, 5, 6, 7, 8].map((note) => (
                                <div 
                                  key={note}
                                  className="w-4 h-4 bg-slate-800 rounded-full transform rotate-45"
                                  style={{ 
                                    marginTop: `${Math.sin(note) * 20}px`,
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-slate-500 italic text-center">
                            {line === 1 && 'In - do - ne - sia  ta - nah  a - ir - ku'}
                            {line === 2 && 'Ta - nah  tum - pah  da - rah - ku'}
                            {line === 3 && 'Di - sa - na - lah  a - ku  ber - di - ri'}
                            {line === 4 && 'Ja - di  pan - du  i - bu - ku'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-center gap-4 mt-8">
              <Button variant="secondary" onClick={() => setStep('input')}>
                Edit Notasi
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
          fileName="NotAngka_Input.txt"
        />
      </div>
    </div>
  );
}
