import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white py-8 border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-xs font-medium">
            © {currentYear} GTW Blogs. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-xs font-medium">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>by Aditya Namdev</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;