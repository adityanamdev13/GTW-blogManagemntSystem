import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { X, LogOut, Sparkles, LogIn, UserPlus } from 'lucide-react';
import Logo from './Logo';
import { logoutUser } from '../../redux/slices/authSlice';

const MobileHeader = ({ isOpen, setIsOpen, navLinks, user }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    setIsOpen(false);
    navigate('/login');
  };

  return (
    <div
      className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${isOpen ? 'visible' : 'invisible'
        }`}
    >
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`absolute right-0 top-0 bottom-0 w-[280px] bg-white shadow-2xl transition-transform duration-500 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >

        <div className="p-6 flex items-center justify-between border-b border-gray-50">
          <div className="flex items-center gap-2">
            <Logo />

          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {user ? (
          <div className="p-6 bg-gray-50/50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20">
                {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-base font-bold text-secondary truncate">{user?.name}</span>
                <span className="text-xs text-gray-500 truncate">{user?.email}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 flex flex-col gap-3">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-gray-50 text-secondary font-bold rounded-xl transition-all border border-gray-100"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all"
            >
              <UserPlus className="w-4 h-4" />
              Sign Up
            </Link>
          </div>
        )}

        <div className="flex-1 px-4 py-6 flex flex-col gap-1 overflow-y-auto">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">Main Navigation</span>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all ${location.pathname === link.path
                  ? 'bg-primary/5 text-primary'
                  : 'text-secondary hover:bg-gray-50'
                }`}
              onClick={() => setIsOpen(false)}
            >
              <div className={`w-1.5 h-1.5 rounded-full transition-all ${location.pathname === link.path ? 'bg-primary scale-100' : 'bg-transparent scale-0'
                }`} />
              {link.name}
            </Link>
          ))}
        </div>

        {user && (
          <div className="p-6 mt-auto border-t border-gray-50">
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-3 w-full py-4 bg-secondary text-white font-bold rounded-xl shadow-lg transition-all active:scale-95"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileHeader;
