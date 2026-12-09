import React from 'react';

const Button = ({
  children,
  type = 'button',
  variant = 'primary', // 'primary', 'secondary', 'outline', 'danger', 'ghost'
  size = 'md',        // 'sm', 'md', 'lg'
  disabled = false,
  loading = false,
  onClick,
  className = '',
  icon: Icon = null,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-bold tracking-[0.2em] uppercase transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const sizeStyles = {
    sm: 'text-[10px] px-3 py-1.5 gap-1.5',
    md: 'text-xs px-5 py-2.5 gap-2',
    lg: 'text-xs px-7 py-3.5 gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-white text-black hover:bg-gray-200 border border-white',
    secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/20',
    outline: 'bg-transparent text-white hover:bg-white hover:text-black border border-white/30',
    danger: 'bg-red-600 text-white hover:bg-red-700 border border-red-600',
    ghost: 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5 border-none',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent animate-spin rounded-full" />
      ) : Icon ? (
        <Icon className="w-3.5 h-3.5" />
      ) : null}
      <span>{children}</span>
    </button>
  );
};

export default Button;
