'use client';

import { ZoomIn, ZoomOut, RotateCcw, Download, Maximize2 } from 'lucide-react';
import { useState } from 'react';

interface ScoreViewerProps {
  title?: string;
  composer?: string;
  className?: string;
}

export default function ScoreViewer({
  title = 'Indonesia Raya',
  composer = 'W.R. Supratman',
  className = '',
}: ScoreViewerProps) {
  const [zoom, setZoom] = useState(100);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 10, 200));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 10, 50));
  const handleReset = () => setZoom(100);

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col ${className}`}>
      {/* Toolbar */}
      <div className="h-14 border-b border-slate-100 flex items-center justify-between px-4 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-slate-700">{title}</span>
          <span className="text-xs text-slate-400">oleh {composer}</span>
        </div>
        
        <div className="flex items-center gap-1">
          <button
            onClick={handleZoomOut}
            className="p-2 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut size={18} />
          </button>
          <span className="px-3 text-sm font-medium text-slate-600 min-w-[60px] text-center">
            {zoom}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-2 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors"
            title="Zoom In"
          >
            <ZoomIn size={18} />
          </button>
          <div className="w-px h-6 bg-slate-200 mx-2" />
          <button
            onClick={handleReset}
            className="p-2 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors"
            title="Reset"
          >
            <RotateCcw size={18} />
          </button>
          <button
            className="p-2 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors"
            title="Fullscreen"
          >
            <Maximize2 size={18} />
          </button>
          <button
            className="p-2 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors"
            title="Download"
          >
            <Download size={18} />
          </button>
        </div>
      </div>

      {/* Score Canvas */}
      <div className="flex-1 p-8 overflow-auto bg-slate-50/30 flex justify-center">
        <div
          className="bg-white shadow-xl p-10 transition-transform duration-200"
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center',
            width: '800px',
            minHeight: '1000px',
          }}
        >
          {/* Mock Score Content - Not Angka Representation */}
          <div className="space-y-10 font-mono text-slate-800">
            {/* Header */}
            <div className="text-center mb-12 border-b border-slate-200 pb-6">
              <h2 className="text-3xl font-serif font-bold mb-2">{title}</h2>
              <p className="text-sm text-slate-500 italic">{composer}</p>
              <div className="flex justify-center gap-6 mt-4 text-xs text-slate-400">
                <span>Nada Dasar: C Mayor</span>
                <span>Birama: 4/4</span>
                <span>Tempo: 100 BPM</span>
              </div>
            </div>
            
            {/* Mock Bars */}
            {[
              { notes: "5 . 3 4 | 5 . 3 4 | 5 . 5 . | 1' . . 0", lyrics: "In - do - ne - sia  ta - nah  a - ir - ku" },
              { notes: "3 . 1 2 | 3 . 1 2 | 3 . 3 . | 5 . . 0", lyrics: "Ta - nah  tum - pah  da - rah - ku" },
              { notes: "1 . 1 . | 2 . 3 . | 4 . 3 . | 2 . 1 .", lyrics: "Di - sa - na - lah  a - ku  ber - di - ri" },
              { notes: "6 . 5 . | 4 . 3 . | 2 . . . | 1 . . 0", lyrics: "Ja - di  pan - du  i - bu - ku" },
              { notes: "5 . 5 . | 6 . 5 4 | 3 . 2 1 | 2 . . 0", lyrics: "In - do - ne - sia  ke - bang - sa - an - ku" },
              { notes: "3 . 3 . | 4 . 3 2 | 1 . 7< 6< | 1 . . 0", lyrics: "Bang - sa  dan  ta - nah  a - ir - ku" },
            ].map((bar, idx) => (
              <div key={idx} className="relative py-4 border-b border-slate-100 last:border-b-0">
                <div className="text-lg tracking-[0.2em] font-bold mb-2 text-slate-800">
                  {bar.notes}
                </div>
                <div className="text-sm text-slate-500 italic tracking-wide">
                  {bar.lyrics}
                </div>
                <span className="absolute left-0 top-0 text-xs text-slate-300 font-bold">
                  {idx + 1}
                </span>
              </div>
            ))}

            {/* Legend */}
            <div className="mt-12 pt-6 border-t border-slate-200">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Keterangan</h4>
              <div className="grid grid-cols-3 gap-4 text-xs text-slate-500">
                <div><span className="font-mono font-bold">1-7</span> = Not Angka</div>
                <div><span className="font-mono font-bold">.</span> = Ketukan</div>
                <div><span className="font-mono font-bold">|</span> = Garis Birama</div>
                <div><span className="font-mono font-bold">0</span> = Rest/Diam</div>
                <div><span className="font-mono font-bold">&apos;</span> = Oktaf Tinggi</div>
                <div><span className="font-mono font-bold">&lt;</span> = Oktaf Rendah</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
