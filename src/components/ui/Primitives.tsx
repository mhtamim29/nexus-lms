import * as React from 'react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-[#0F0F0F] text-[#FAFAFA] hover:bg-[#1A1A1A] active:scale-[0.98]',
      secondary: 'bg-[#FAFAFA] text-[#0F0F0F] border border-[#E5E5E5] hover:bg-[#F3F3F3] active:scale-[0.98]',
      outline: 'bg-transparent border border-[#0F0F0F] text-[#0F0F0F] hover:bg-[#0F0F0F]/5 active:scale-[0.98]',
      ghost: 'bg-transparent text-[#0F0F0F] hover:bg-[#0F0F0F]/5 active:scale-[0.98]',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs font-medium rounded-sm',
      md: 'px-4 py-2 text-sm font-medium rounded-md',
      lg: 'px-6 py-3 text-base font-semibold rounded-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/20',
          variants[variant],
          sizes[size],
          className
        )}
        disabled={isLoading}
        {...props}
      >
        {isLoading ? (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-1.5 w-full">
        {label && <label className="text-xs font-medium text-[#666666]">{label}</label>}
        <input
          ref={ref}
          className={cn(
            'w-full bg-[#FAFAFA] border border-[#E5E5E5] px-3 py-2 text-sm rounded-md placeholder:text-[#A3A3A3] outline-none transition-all duration-150 focus:border-[#0F0F0F] focus:ring-[3px] focus:ring-[#0F0F0F]/5',
            error && 'border-red-500 focus:ring-red-500/5',
            className
          )}
          {...props}
        />
        {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}
      </div>
    );
  }
);

export const Card = ({ className, children, ...props }: { className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('bg-white border border-[#E5E5E5] rounded-xl overflow-hidden shadow-sm', className)} {...props}>
    {children}
  </div>
);

export const Badge = ({ className, children, variant = 'neutral' }: { className?: string; children: React.ReactNode, variant?: 'neutral' | 'accent' }) => {
  const variants = {
    neutral: 'bg-[#F3F3F3] text-[#666666]',
    accent: 'bg-indigo-50 text-indigo-600',
  };
  return (
    <span className={cn('px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full', variants[variant], className)}>
      {children}
    </span>
  );
};
