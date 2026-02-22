'use client';

import { useState } from 'react';
import { 
  FileText, Music, Download, Save, Play, Pause, 
  ZoomIn, ZoomOut, RotateCcw, Undo, Redo, 
  Type, Move, Trash2, Plus, Settings
} from 'lucide-react';
import Button from '../components/Button';
import AudioPlayer from '../components/AudioPlayer';

interface EditorPageProps {
  setPage: (page: string) => void;
}

export default function EditorPage({ setPage }: EditorPageProps) {
  const [zoom, setZoom] = useState(100);
  const [activeTab, setActiveTab] = useState<'angka' | 'balok'>('angka');
  const [selectedTool, setSelectedTool] = useState<string>('select');

  const tools = [
    { id: 'select', icon: Move, label: 'Select' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'add', icon: Plus, label: 'Add Note' },
    { id: 'delete', icon: Trash2, label: 'Delete' },
  ];

  return (
    <div className="pt-20 min-h-screen bg-slate-50/50 flex flex-col relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-300/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-300/20 blur-[120px]" />
        <div className="absolute inset-0 bg-grid-indigo-200/20 bg-[size:20px_20px] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
      </div>

      {/* Toolbar */}
      <div className="h-16 bg-white/80 backdrop-blur-xl border-b border-white/50 shadow-sm flex items-center justify-between px-6 sticky top-20 z-40">
        <div className="flex items-center gap-4">
          {/* File Info */}
          <div className="flex items-center gap-3 pr-6 border-r border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Music size={16} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-800 text-sm leading-tight">Indonesia_Raya.pdf</span>
              <span className="text-[10px] font-medium text-slate-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                Belum Disimpan
              </span>
            </div>
          </div>

          {/* History Actions */}
          <div className="flex items-center gap-1 px-2">
            <button className="p-2 hover:bg-slate-100/80 rounded-xl text-slate-500 disabled:opacity-40 transition-colors" title="Undo">
              <Undo size={18} />
            </button>
            <button className="p-2 hover:bg-slate-100/80 rounded-xl text-slate-500 disabled:opacity-40 transition-colors" title="Redo">
              <Redo size={18} />
            </button>
          </div>

          {/* Tools */}
          <div className="flex items-center gap-1 px-4 border-l border-slate-200/60">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool.id)}
                  className={`p-2.5 rounded-xl transition-all duration-200 ${
                    selectedTool === tool.id 
                      ? 'bg-indigo-100 text-indigo-700 shadow-sm scale-105' 
                      : 'hover:bg-slate-100/80 text-slate-500 hover:text-slate-700'
                  }`}
                  title={tool.label}
                >
                  <Icon size={18} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1 px-4 border-r border-slate-200/60 bg-slate-50/50 rounded-xl p-1">
            <button 
              onClick={() => setZoom(z => Math.max(50, z - 10))}
              className="p-1.5 hover:bg-white rounded-lg text-slate-500 shadow-sm transition-all"
            >
              <ZoomOut size={16} />
            </button>
            <span className="text-sm font-bold text-slate-700 min-w-[60px] text-center font-mono">
              {zoom}%
            </span>
            <button 
              onClick={() => setZoom(z => Math.min(200, z + 10))}
              className="p-1.5 hover:bg-white rounded-lg text-slate-500 shadow-sm transition-all"
            >
              <ZoomIn size={16} />
            </button>
            <div className="w-px h-4 bg-slate-200 mx-1"></div>
            <button 
              onClick={() => setZoom(100)}
              className="p-1.5 hover:bg-white rounded-lg text-slate-500 shadow-sm transition-all"
              title="Reset Zoom"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          {/* Save & Export */}
          <div className="flex items-center gap-2">
            <Button variant="secondary" icon={Save} className="!py-2 !px-4 text-sm !rounded-xl bg-white hover:bg-slate-50 border-slate-200 shadow-sm">
              Simpan
            </Button>
            <Button icon={Download} className="!py-2 !px-4 text-sm !rounded-xl shadow-md shadow-indigo-200">
              Ekspor
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Properties */}
        <div className="w-72 bg-white/80 backdrop-blur-xl border-r border-white/50 p-5 overflow-y-auto shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] z-10">
          <div className="space-y-8">
            {/* Metadata */}
            <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
              <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FileText size={14} />
                Informasi Lagu
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1.5">Judul</label>
                  <input 
                    type="text" 
                    defaultValue="Indonesia Raya"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1.5">Komposer</label>
                  <input 
                    type="text" 
                    defaultValue="W.R. Supratman"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Music Settings */}
            <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
              <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Settings size={14} />
                Pengaturan Musik
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1.5">Nada Dasar</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800">
                    <option>C Mayor</option>
                    <option>G Mayor</option>
                    <option>F Mayor</option>
                    <option>D Mayor</option>
                    <option>A Minor</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1.5">Birama</label>
                    <select className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800">
                      <option>4/4</option>
                      <option>3/4</option>
                      <option>6/8</option>
                      <option>2/4</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1.5">Tempo</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        defaultValue={100}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800 pr-8"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium">BPM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Style Settings */}
            <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
              <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Type size={14} />
                Tampilan
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1.5">Ukuran Font</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800">
                    <option>Small</option>
                    <option>Medium</option>
                    <option>Large</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1.5">Jarak Baris</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-800">
                    <option>Compact</option>
                    <option>Normal</option>
                    <option>Relaxed</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Canvas */}
        <div className="flex-1 overflow-auto p-8 bg-transparent relative">
          {/* View Tabs */}
          <div className="flex justify-center mb-8 sticky top-0 z-20">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-1.5 shadow-lg border border-white/50 flex gap-1">
              <button
                onClick={() => setActiveTab('angka')}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === 'angka' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                    : 'text-slate-600 hover:bg-slate-100/80'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Music size={16} />
                  Not Angka
                </span>
              </button>
              <button
                onClick={() => setActiveTab('balok')}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === 'balok' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                    : 'text-slate-600 hover:bg-slate-100/80'
                }`}
              >
                <span className="flex items-center gap-2">
                  <FileText size={16} />
                  Not Balok
                </span>
              </button>
            </div>
          </div>

          {/* Score Canvas */}
          <div 
            className="bg-white shadow-2xl rounded-sm mx-auto transition-transform duration-200 border border-slate-200"
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'top center',
              width: '850px',
              minHeight: '1100px',
              padding: '80px',
            }}
          >
            {activeTab === 'angka' ? (
              // Not Angka View
              <div className="space-y-12 font-mono text-slate-900">
                <div className="text-center mb-16 border-b-2 border-slate-900 pb-8">
                  <h2 className="text-4xl font-serif font-bold mb-3 tracking-wide">Indonesia Raya</h2>
                  <p className="text-lg text-slate-700 italic font-serif">W.R. Supratman</p>
                  <div className="flex justify-between items-end mt-8 text-sm font-bold">
                    <div className="text-left">
                      <div>Do = C</div>
                      <div>4/4</div>
                    </div>
                    <div className="text-right">
                      <div>Tempo = 100</div>
                      <div>Maestoso</div>
                    </div>
                  </div>
                </div>
                
                {[
                  { notes: "5 . 3 4 | 5 . 3 4 | 5 . 5 . | 1' . . 0", lyrics: "In - do - ne - sia  ta - nah  a - ir - ku" },
                  { notes: "3 . 1 2 | 3 . 1 2 | 3 . 3 . | 5 . . 0", lyrics: "Ta - nah  tum - pah  da - rah - ku" },
                  { notes: "1 . 1 . | 2 . 3 . | 4 . 3 . | 2 . 1 .", lyrics: "Di - sa - na - lah  a - ku  ber - di - ri" },
                  { notes: "6 . 5 . | 4 . 3 . | 2 . . . | 1 . . 0", lyrics: "Ja - di  pan - du  i - bu - ku" },
                ].map((bar, idx) => (
                  <div 
                    key={idx} 
                    className="relative py-4 border-b border-slate-100/50 last:border-b-0 hover:bg-indigo-50/30 cursor-pointer rounded-lg transition-colors group px-4 -mx-4"
                  >
                    <div className="text-xl tracking-[0.25em] font-bold mb-3 text-slate-900">
                      {bar.notes}
                    </div>
                    <div className="text-base text-slate-700 font-serif italic tracking-wide">
                      {bar.lyrics}
                    </div>
                    <span className="absolute -left-8 top-4 text-sm text-slate-400 font-bold">
                      {idx + 1}
                    </span>
                    {/* Edit indicator on hover */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-md rounded-lg p-2 border border-slate-100">
                      <Settings size={18} className="text-indigo-500" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Not Balok View
              <div>
                <div className="text-center mb-16 border-b-2 border-slate-900 pb-8">
                  <h2 className="text-4xl font-serif font-bold mb-3 tracking-wide">Indonesia Raya</h2>
                  <p className="text-lg text-slate-700 italic font-serif">W.R. Supratman</p>
                  <div className="flex justify-between items-end mt-8 text-sm font-bold">
                    <div className="text-left">
                      <div>C Major</div>
                      <div>4/4</div>
                    </div>
                    <div className="text-right">
                      <div>♩ = 100</div>
                      <div>Maestoso</div>
                    </div>
                  </div>
                </div>

                {[1, 2, 3, 4].map((line) => (
                  <div key={line} className="mb-16 hover:bg-indigo-50/30 p-4 -mx-4 rounded-lg cursor-pointer transition-colors relative group">
                    <div className="relative h-28 mb-4">
                      {/* 5 staff lines */}
                      {[0, 1, 2, 3, 4].map((i) => (
                        <div 
                          key={i} 
                          className="absolute w-full h-[1.5px] bg-slate-900"
                          style={{ top: `${20 + i * 15}%` }}
                        />
                      ))}
                      {/* Mock notes */}
                      <div className="absolute inset-0 flex items-center justify-around px-12">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((note) => (
                          <div 
                            key={note}
                            className="relative"
                            style={{ marginTop: `${Math.sin(note * 0.8) * 15}px` }}
                          >
                            <div className="w-5 h-3.5 bg-slate-900 rounded-[50%] transform -rotate-12" />
                            {note % 2 === 0 && (
                              <div className="absolute left-[18px] bottom-1 w-[1.5px] h-10 bg-slate-900" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    <p className="text-base text-slate-700 font-serif italic text-center tracking-wide">
                      {line === 1 && 'In - do - ne - sia  ta - nah  a - ir - ku'}
                      {line === 2 && 'Ta - nah  tum - pah  da - rah - ku'}
                      {line === 3 && 'Di - sa - na - lah  a - ku  ber - di - ri'}
                      {line === 4 && 'Ja - di  pan - du  i - bu - ku'}
                    </p>
                    {/* Edit indicator on hover */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-md rounded-lg p-2 border border-slate-100">
                      <Settings size={18} className="text-indigo-500" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Audio Player */}
        <div className="w-80 bg-white/80 backdrop-blur-xl border-l border-white/50 p-5 shadow-[-4px_0_24px_-12px_rgba(0,0,0,0.1)] z-10 flex flex-col">
          <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-xl shadow-slate-900/20 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl -z-0 translate-x-1/2 -translate-y-1/2" />
            <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-4 relative z-10">
              Audio Preview
            </h3>
            <div className="relative z-10">
              <AudioPlayer title="Indonesia Raya" bpm={100} duration={180} />
            </div>
          </div>

          <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 flex-1">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-4">
              Aksi Cepat
            </h3>
            <div className="space-y-3">
              <Button variant="secondary" className="w-full !py-3 text-sm !rounded-xl bg-white hover:bg-indigo-50 border-slate-200 shadow-sm group" onClick={() => setPage('balok-to-angka')}>
                <span className="flex items-center justify-center gap-2">
                  <Music size={16} className="text-indigo-500 group-hover:scale-110 transition-transform" />
                  Konversi ke Angka
                </span>
              </Button>
              <Button variant="secondary" className="w-full !py-3 text-sm !rounded-xl bg-white hover:bg-indigo-50 border-slate-200 shadow-sm group" onClick={() => setPage('angka-to-balok')}>
                <span className="flex items-center justify-center gap-2">
                  <FileText size={16} className="text-indigo-500 group-hover:scale-110 transition-transform" />
                  Konversi ke Balok
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
