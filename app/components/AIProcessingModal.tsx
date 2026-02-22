'use client';

import { useEffect, useState } from 'react';
import { Loader2, CheckCircle, Music, FileSearch, Wand2 } from 'lucide-react';

interface AIProcessingModalProps {
  isOpen: boolean;
  onComplete: () => void;
  fileName?: string;
}

const PROCESSING_STEPS = [
  { id: 1, label: 'Mendeteksi Staf Notasi', icon: FileSearch },
  { id: 2, label: 'Menganalisis Nada & Ritme', icon: Music },
  { id: 3, label: 'Konversi dengan AI', icon: Wand2 },
  { id: 4, label: 'Rendering Hasil', icon: CheckCircle },
];

export default function AIProcessingModal({
  isOpen,
  onComplete,
  fileName = 'file.pdf',
}: AIProcessingModalProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setCurrentStep(1);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        
        // Update current step based on progress
        if (prev >= 75) setCurrentStep(4);
        else if (prev >= 50) setCurrentStep(3);
        else if (prev >= 25) setCurrentStep(2);
        
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 animate-fade-in-up">
        {/* Spinner */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="60"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${progress * 3.77} 377`}
              className="transition-all duration-300"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-indigo-600">{progress}%</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            Memproses dengan AI
          </h3>
          <p className="text-sm text-slate-500 truncate px-4">{fileName}</p>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {PROCESSING_STEPS.map((step) => {
            const isActive = step.id === currentStep;
            const isComplete = step.id < currentStep || progress === 100;
            const StepIcon = step.icon;

            return (
              <div
                key={step.id}
                className={`
                  flex items-center gap-3 p-3 rounded-xl transition-all duration-300
                  ${isActive ? 'bg-indigo-50' : ''}
                  ${isComplete ? 'opacity-100' : 'opacity-50'}
                `}
              >
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  ${isComplete ? 'bg-green-500 text-white' : isActive ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-400'}
                `}>
                  {isComplete ? (
                    <CheckCircle size={16} />
                  ) : isActive ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <StepIcon size={16} />
                  )}
                </div>
                <span className={`text-sm font-medium ${isActive ? 'text-indigo-700' : 'text-slate-600'}`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
