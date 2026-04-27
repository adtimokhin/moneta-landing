import React from 'react';
interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}
export const Button = ({
  children,
  href,
  className = '',
  variant = 'primary'
}: ButtonProps) => {
  const baseStyles = 'inline-block px-6 py-3 rounded-md font-medium transition-all duration-300 text-center';
  const variantStyles = {
    primary: 'bg-primary-400 hover:bg-primary-500 text-white border border-primary-400 shadow-sm',
    secondary: 'bg-dark-300 hover:bg-dark-200 text-light-300 hover:text-light-200 border border-dark-200 shadow-sm',
    outline: 'border border-primary-400 text-primary-400 hover:bg-primary-400 hover:text-white'
  };
  const buttonClasses = `${baseStyles} ${variantStyles[variant]} ${className}`;
  return href ? <a href={href} className={buttonClasses} target="_blank" rel="noopener noreferrer">
      {children}
    </a> : <button className={buttonClasses}>{children}</button>;
};