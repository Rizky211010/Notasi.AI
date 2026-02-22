'use client';

import { useState, useEffect } from 'react';
import { Upload, Play, Pause, FileText, Music, FileAudio, MoveRight, Type } from 'lucide-react';
import Button from '../components/Button';

export default function ConverterPage() {
  const [step, setStep] = useState<'upload' | 'processing' | 'editor'>('upload');
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Simulation of AI Processing
  useEffect(() => {
    if (step === 'processing') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep('editor'), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [step]);

  return (
    <div className="pt-28 pb-12 px-4 min-h-screen flex flex-col">
      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col">
        
        {/* Header Step Indicator */}
        <div className="flex items-center justify-center mb-16 gap-4 bg-white/60 backdrop-blur-md py-4 px-8 rounded-full border border-slate-200/60 shadow-sm w-fit mx-auto">
          {['Upload File', 'AI Scanning', 'Editor Hasil'].map((label, idx) => {
            const currentStepIdx = step === 'upload' ? 0 : step === 'processing' ? 1 : 2;
            const isActive = idx <= currentStepIdx;
            return (
              <div key={idx} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 ${isActive ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30 scale-110' : 'bg-slate-100 text-slate-400'}`}>
                  {idx + 1}
                </div>
                <span className={`text-sm font-semibold tracking-wide transition-colors duration-500 ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>{label}</span>
                {idx < 2 && <div className={`w-12 h-[2px] mx-2 transition-colors duration-500 ${idx < currentStepIdx ? 'bg-indigo-500' : 'bg-slate-200'}`} />}
              </div>
            );
          })}
        </div>

        {/* STEP 1: UPLOAD */}
        {step === 'upload' && (
          <div className="flex-1 flex items-center justify-center animate-fade-in">
            <div 
              className="w-full max-w-3xl p-16 rounded-[3rem] border-2 border-dashed border-indigo-200/60 bg-white/40 backdrop-blur-xl text-center cursor-pointer transition-all duration-500 hover:border-indigo-400 hover:bg-indigo-50/50 hover:shadow-2xl hover:shadow-indigo-500/10 relative overflow-hidden group"
              onClick={() => setStep('processing')}
            >
              <div className="absolute inset-0 bg-grid-indigo-200/20 [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-50" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl group-hover:bg-indigo-400/20 transition-colors duration-500" />
              
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto bg-white rounded-3xl shadow-xl shadow-indigo-200/50 flex items-center justify-center text-indigo-600 mb-8 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 border border-indigo-50">
                  <Upload size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Drag & Drop Partitur Anda</h3>
                <p className="text-lg text-slate-500 mb-10 max-w-md mx-auto">Mendukung format PDF, PNG, JPG, atau XML dengan ukuran maksimal 20MB</p>
                <div className="flex justify-center gap-4">
                  <Button className="text-lg">Pilih File</Button>
                  <Button variant="secondary" className="text-lg">Dari URL</Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: PROCESSING */}
        {step === 'processing' && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-full max-w-md text-center">
              <div className="relative w-32 h-32 mx-auto mb-8">
                {/* Decorative spinner */}
                <div className="absolute inset-0 rounded-full border-4 border-indigo-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-indigo-600">
                  {progress}%
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Menganalisis Harmoni...</h3>
              <p className="text-slate-500 mb-6 text-sm">AI sedang mendeteksi not balok dan mengonversi ke angka.</p>
              
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-4 flex justify-between text-xs text-slate-400 font-mono">
                <span>DETECTING STAVES</span>
                <span>MATCHING PITCH</span>
                <span>RENDERING</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: EDITOR */}
        {step === 'editor' && (
          <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-[500px] animate-fade-in">
            {/* Sidebar Tools */}
            <div className="w-full lg:w-64 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-6 shadow-sm overflow-y-auto">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Pengaturan Konversi</h4>
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <label className="text-xs text-slate-500 block mb-1">Nada Dasar (Key)</label>
                    <select className="w-full bg-transparent font-semibold text-slate-900 outline-none">
                      <option>C Mayor</option>
                      <option>G Mayor</option>
                      <option>F Mayor</option>
                    </select>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <label className="text-xs text-slate-500 block mb-1">Birama</label>
                    <select className="w-full bg-transparent font-semibold text-slate-900 outline-none">
                      <option>4/4</option>
                      <option>3/4</option>
                      <option>6/8</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Export</h4>
                <div className="space-y-2">
                  <Button variant="secondary" className="w-full justify-start !px-3 !py-2 text-sm" icon={FileText}>Download PDF</Button>
                  <Button variant="secondary" className="w-full justify-start !px-3 !py-2 text-sm" icon={Music}>Download MIDI</Button>
                  <Button variant="secondary" className="w-full justify-start !px-3 !py-2 text-sm" icon={FileAudio}>Download XML</Button>
                </div>
              </div>
            </div>

            {/* Score Viewer */}
            <div className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-sm relative overflow-hidden flex flex-col">
              {/* Toolbar */}
              <div className="h-14 border-b border-slate-100 flex items-center justify-between px-6 bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-700">Partitur_01.pdf</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-green-100 text-green-700 font-bold">SAVED</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-600"><MoveRight size={18} /></button>
                  <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-600"><Type size={18} /></button>
                </div>
              </div>

              {/* Canvas Area (Mock) */}
              <div className="flex-1 p-8 overflow-auto bg-slate-50/30 flex justify-center">
                <div className="w-full max-w-[800px] min-h-[600px] bg-white shadow-xl p-10 relative">
                  {/* Mock Score Content - Not Angka Representation */}
                  <div className="space-y-12 font-mono text-slate-800">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-serif font-bold">Indonesia Raya</h2>
                      <p className="text-sm italic">W.R. Supratman</p>
                    </div>
                    
                    {/* Mock Bars */}
                    {[1, 2, 3, 4].map((row) => (
                      <div key={row} className="relative">
                        <div className="flex justify-between text-lg tracking-widest font-bold mb-1">
                          <span>5 . 3 4 | 5 . 3 4 | 5 . 5 . | 1&apos; . . 0</span>
                        </div>
                        <div className="flex justify-between text-sm text-slate-500 italic">
                          <span>In - do - ne - sia  ta - nah  a - ir - ku</span>
                        </div>
                        {/* Garis birama mock */}
                        <div className="absolute top-0 bottom-0 left-0 w-px bg-slate-800 h-full opacity-20"></div>
                        <div className="absolute top-0 bottom-0 right-0 w-px bg-slate-800 h-full opacity-20"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Audio Player */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white p-3 rounded-full shadow-2xl flex items-center gap-4 px-6 z-20">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center hover:bg-indigo-400 transition"
                >
                  {isPlaying ? <Pause size={18} fill="white" /> : <Play size={18} fill="white" />}
                </button>
                <div className="flex flex-col w-48">
                  <div className="flex justify-between text-[10px] text-slate-400 font-medium mb-1">
                    <span>00:12</span>
                    <span>03:45</span>
                  </div>
                  <div className="w-full bg-slate-700 h-1 rounded-full overflow-hidden">
                    <div className="w-1/3 bg-indigo-500 h-full"></div>
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-300">120 BPM</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
