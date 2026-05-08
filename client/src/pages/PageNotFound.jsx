import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Ghost } from 'lucide-react';
import Logo from '../components/common/Logo';

const PageNotFound = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 relative overflow-hidden">
     

      <div className="z-10 text-center max-w-2xl w-full">

        <div className="flex justify-center mb-8">
          <Logo />
        </div>

       

        <h1 className="text-8xl font-black text-secondary mb-2 tracking-tighter">
          404
        </h1>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Oops! Page Not Found
        </h2>
        <p className="text-gray-500 mb-10 text-lg max-w-md mx-auto leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-2xl font-bold transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/25 group"
          >
            <Home size={20} className="group-hover:-translate-y-0.5 transition-transform" />
            Back to Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 bg-white text-secondary border-2 border-slate-100 hover:border-primary/20 hover:bg-slate-50 px-8 py-3.5 rounded-2xl font-bold transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Go Back
          </button>
        </div>
      </div>

      <p className="mt-16 text-slate-400 text-sm font-medium">
        Lost? Check out our <Link to="/" className="text-primary hover:underline">homepage</Link> for more.
      </p>
    </div>
  );
};

export default PageNotFound;
