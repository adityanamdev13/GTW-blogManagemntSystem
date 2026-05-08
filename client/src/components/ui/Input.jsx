import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Input = ({ 
  label, 
  type = 'text', 
  placeholder, 
  error, 
  icon: Icon,
  className = '',
  ...props 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      {label && (
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
            <Icon size={18} />
          </div>
        )}
        <input
          type={inputType}
          placeholder={placeholder}
          className={`w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 transition-all duration-300 outline-none
            ${Icon ? 'pl-14' : 'px-6'}
            ${isPassword ? 'pr-14' : 'pr-6'}
            ${error 
              ? 'border-red-500/50 bg-red-50/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10' 
              : 'focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 group-hover:border-gray-200'
            }
            text-secondary font-medium placeholder:text-gray-400 text-sm`}
          {...props}
        />
        
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors outline-none cursor-pointer"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <span className="text-[10px] font-bold text-red-500 px-1 mt-0.5">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;

