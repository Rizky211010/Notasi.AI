'use client';

import { LucideIcon } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  className?: string;
  icon?: LucideIcon;
  onClick?: () => void;
  disabled?: boolean;
}

const THEME = {
  colors: {
    primary: 'from-violet-600 via-indigo-600 to-blue-600',
    border: 'border-slate-200/60',
    textMain: 'text-slate-900',
  },
  radius: 'rounded-full',
};

export default function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon: Icon, 
  onClick, 
  disabled 
}: ButtonProps) {
  const baseStyle = `px-8 py-4 font-bold transition-all duration-300 flex items-center justify-center gap-3 ${THEME.radius} disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none`;
  
  const variants = {
    primary: `bg-gradient-to-r ${THEME.colors.primary} text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]`,
    secondary: `bg-white/80 backdrop-blur-md border ${THEME.colors.border} ${THEME.colors.textMain} shadow-sm hover:shadow-md hover:bg-slate-50 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]`,
    ghost: `bg-transparent ${THEME.colors.textMain} hover:bg-slate-100/80 active:scale-[0.98]`,
    dark: `bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:shadow-slate-900/40 hover:bg-slate-800 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]`,
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={20} strokeWidth={2.5} />}
      {children}
    </button>
  );
}
