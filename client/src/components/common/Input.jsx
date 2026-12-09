import React from 'react';

const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error = null,
  helperText = null,
  rows = 4,
  options = [], // for select type
  className = '',
  ...props
}) => {
  const inputBaseStyle =
    'w-full px-3.5 py-2.5 bg-neutral-900 border border-white/20 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors duration-200';

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-xs uppercase tracking-[0.15em] text-gray-400 font-medium">
          {label} {required && <span className="text-red-400">*</span>}
        </label>
      )}

      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          rows={rows}
          placeholder={placeholder}
          required={required}
          className={`${inputBaseStyle} ${error ? 'border-red-500' : ''}`}
          {...props}
        />
      ) : type === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className={`${inputBaseStyle} ${error ? 'border-red-500' : ''}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value ?? opt} value={opt.value ?? opt} className="bg-neutral-900 text-white">
              {opt.label ?? opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`${inputBaseStyle} ${error ? 'border-red-500' : ''}`}
          {...props}
        />
      )}

      {helperText && !error && (
        <p className="text-[11px] text-gray-500">{helperText}</p>
      )}

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
};

export default Input;
