import { Loader2 } from 'lucide-react';

const Button = ({ 
  children, 
  type = 'button', 
  variant = 'primary', 
  className = '', 
  isLoading = false,
  ...props 
}) => {
  const baseStyles = 'w-full py-4 px-6 rounded-2xl font-black text-sm transition-all duration-300 active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer';
  
  const variants = {
    primary: 'bg-secondary text-white shadow-xl shadow-secondary/20 hover:bg-black hover:-translate-y-0.5',
    outline: 'bg-transparent border-2 border-gray-100 text-secondary hover:border-secondary hover:bg-secondary/5',
    ghost: 'bg-transparent text-gray-500 hover:bg-gray-50 hover:text-secondary',
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <Loader2 className="animate-spin h-5 w-5" />
          <span>Processing...</span>
        </div>
      ) : children}
    </button>
  );
};

export default Button;

