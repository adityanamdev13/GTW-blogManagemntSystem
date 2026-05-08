import React from 'react';

const AuthFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto flex justify-center items-center text-gray-400 text-xs font-medium">
        <p>© {currentYear} GTW Blogs. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default AuthFooter;