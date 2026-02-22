'use client';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export default function Card({
  children,
  className = '',
  hover = false,
  glass = false,
  padding = 'md',
}: CardProps) {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`
        rounded-2xl border
        ${glass
          ? 'bg-white/70 backdrop-blur-xl border-white/20'
          : 'bg-white border-slate-200'
        }
        ${hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : 'shadow-sm'}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
