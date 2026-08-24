import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'elevated' | 'flat' | 'sage';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  variant = 'elevated',
  padding = 'md',
  children,
  className = '',
  ...props
}) => {
  const variantStyles = {
    elevated: 'bg-white rounded-[16px] border border-[#EAE6DC] shadow-[0_1px_3px_rgba(34,35,31,0.04),0_1px_2px_rgba(34,35,31,0.03)]',
    flat: 'bg-white rounded-[16px] border border-[#EAE6DC]',
    sage: 'bg-[#EFF4ED] rounded-[16px] border border-[#D8E4D5]',
  };

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3 sm:p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      className={`${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
