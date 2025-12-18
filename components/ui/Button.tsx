import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  // Enhanced padding for better touch targets on mobile
  const baseStyles = "px-6 md:px-8 py-3 rounded-md font-semibold transition-all transform active:scale-95 flex items-center justify-center gap-3 shadow-sm border text-sm md:text-base";
  
  const variants = {
    // Maroon background, white text
    primary: "bg-[#800000] hover:bg-[#600000] text-white border-[#800000]",
    // White background, Maroon border & text
    secondary: "bg-white hover:bg-slate-50 text-[#800000] border-[#800000]",
    // Red for danger
    danger: "bg-red-700 hover:bg-red-800 text-white border-red-700",
    // Green for success (keeping it deep/professional)
    success: "bg-green-700 hover:bg-green-800 text-white border-green-700",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...props}
    >
      {children}
    </button>
  );
};