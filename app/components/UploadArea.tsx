'use client';

import { useState, useCallback } from 'react';
import { Upload, FileText, X, Image, Music } from 'lucide-react';

interface UploadAreaProps {
  onFileSelect?: (file: File) => void;
  accept?: string;
  maxSize?: number; // in MB
  className?: string;
}

export default function UploadArea({
  onFileSelect,
  accept = '.pdf,.png,.jpg,.jpeg,.xml,.mid,.midi',
  maxSize = 20,
  className = '',
}: UploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const getFileIcon = (type: string) => {
    if (type.includes('image')) return <Image size={24} />;
    if (type.includes('pdf')) return <FileText size={24} />;
    if (type.includes('midi') || type.includes('audio')) return <Music size={24} />;
    return <FileText size={24} />;
  };

  const validateFile = (file: File): boolean => {
    setError(null);
    
    if (file.size > maxSize * 1024 * 1024) {
      setError(`File terlalu besar. Maksimal ${maxSize}MB`);
      return false;
    }

    return true;
  };

  const handleFile = useCallback((file: File) => {
    if (validateFile(file)) {
      setSelectedFile(file);
      onFileSelect?.(file);
    }
  }, [onFileSelect, maxSize]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    setError(null);
  };

  return (
    <div className={className}>
      {!selectedFile ? (
        <label
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative block w-full p-16 rounded-[2.5rem] border-2 border-dashed
            text-center cursor-pointer transition-all duration-500 overflow-hidden group
            ${isDragging
              ? 'border-indigo-500 bg-indigo-50/80 shadow-inner'
              : 'border-indigo-200/60 bg-white/40 backdrop-blur-xl hover:border-indigo-400 hover:bg-indigo-50/50 hover:shadow-2xl hover:shadow-indigo-500/10'
            }
          `}
        >
          <div className="absolute inset-0 bg-grid-indigo-200/20 [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl group-hover:bg-indigo-400/20 transition-colors duration-500" />
          
          <input
            type="file"
            accept={accept}
            onChange={handleInputChange}
            className="sr-only"
          />
          
          <div className="relative z-10">
            <div className={`
              w-24 h-24 mx-auto bg-white rounded-3xl shadow-xl shadow-indigo-200/50
              flex items-center justify-center text-indigo-600 mb-8 border border-indigo-50
              transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-2
              ${isDragging ? 'scale-110 -translate-y-2' : ''}
            `}>
              <Upload size={40} strokeWidth={1.5} />
            </div>
            
            <h3 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Drag & Drop Partitur Anda
            </h3>
            <p className="text-lg text-slate-500 mb-6 max-w-md mx-auto">
              Mendukung format PDF, PNG, JPG, XML, MIDI
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold">
              Maksimal {maxSize}MB
            </div>
          </div>
        </label>
      ) : (
        <div className="p-8 rounded-[2rem] border border-indigo-100 bg-white/80 backdrop-blur-xl shadow-xl shadow-indigo-500/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -z-10" />
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
              {getFileIcon(selectedFile.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-lg text-slate-900 truncate mb-1">
                {selectedFile.name}
              </p>
              <p className="text-sm font-medium text-slate-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <button
              onClick={removeFile}
              className="p-3 hover:bg-red-50 rounded-xl transition-colors text-slate-400 hover:text-red-600 group"
            >
              <X size={24} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="mt-3 text-sm text-red-500 text-center">{error}</p>
      )}
    </div>
  );
}
