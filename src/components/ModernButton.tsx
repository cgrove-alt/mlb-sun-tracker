import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface ModernButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const ModernButton: React.FC<ModernButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-semibold transition-colors transition-shadow duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-[#15437D] to-[#0F3566] text-white hover:from-[#102F57] hover:to-[#0B1F3A] focus-visible:ring-brand-600 shadow-card hover:shadow-elevated',
    secondary:
      'bg-white text-ink-800 border border-slate-300 hover:bg-paper-soft hover:border-slate-400 focus-visible:ring-brand-600 shadow-xs',
    ghost:
      'bg-transparent text-ink-700 hover:bg-paper-soft hover:text-brand-900 focus-visible:ring-brand-600',
    danger:
      'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 focus-visible:ring-red-600 shadow-card hover:shadow-elevated',
    success:
      'bg-gradient-to-r from-emerald-700 to-emerald-800 text-white hover:from-emerald-800 hover:to-emerald-900 focus-visible:ring-emerald-700 shadow-card hover:shadow-elevated',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm rounded-[8px] gap-1.5',
    md: 'px-4 py-2 text-sm rounded-[10px] gap-2 min-h-[42px]',
    lg: 'px-6 py-3 text-base rounded-[12px] gap-2.5 min-h-[48px]',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  const combinedClassName = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`;

  return (
    <button
      className={combinedClassName}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <LoadingSpinner size="small" />
      ) : icon ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : null}
      <span>{children}</span>
    </button>
  );
};

export default React.memo(ModernButton);
