import React from 'react';
import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-tr from-primary to-primary-hover p-0.5 shadow-md shadow-primary/10 transition-transform group-hover:scale-105">
        <div className="bg-white rounded-[10px] p-1">
          <img
            src="/logo.webp"
            alt="GTW Logo"
            className="h-8 w-8 sm:h-10 sm:w-10 object-contain"
          />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-xl sm:text-2xl font-black tracking-tighter text-secondary leading-none">
          GTW
        </span>
        <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
          Blogs
        </span>
      </div>
    </Link>
  );
};

export default Logo;
