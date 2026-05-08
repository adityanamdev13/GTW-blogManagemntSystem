import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Menu, LogOut, User as UserIcon } from 'lucide-react';
import MobileHeader from './MobileHeader';
import Logo from './Logo';
import { logoutUser } from '../../redux/slices/authSlice';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login');
  };

  const navLinks = [
    { name: 'All Blogs', path: '/' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-gray-200 ${isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-sm py-2'
          : 'bg-white py-4'
          }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            <div className="flex items-center gap-4 lg:gap-8">
              <Logo />

              <nav className="hidden lg:flex items-center gap-1 ml-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-full hover:bg-gray-100/80 ${location.pathname === link.path
                      ? 'text-primary bg-primary/5'
                      : 'text-gray-600 hover:text-secondary'
                      }`}
                  >
                    {link.name}
                    {location.pathname === link.path && (
                      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                    )}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              {user ? (
                <>
                  <div className="hidden sm:flex items-center gap-3 pr-2 border-r border-gray-100">
                    <div className="flex flex-col items-end">
                      <span className="text-xs font-bold text-secondary truncate max-w-[120px]">{user.name}</span>
                      <span className="text-[10px] text-gray-400 font-medium truncate max-w-[120px]">{user.email}</span>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs border border-primary/20">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-secondary hover:bg-black rounded-xl transition-all shadow-md active:scale-95 group"
                  >
                    <LogOut className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                    Logout
                  </button>
                </>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-5 py-2 text-sm font-bold text-secondary hover:bg-gray-100 rounded-xl transition-all"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2 text-sm font-bold text-white bg-primary hover:bg-primary/90 rounded-xl transition-all shadow-md"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              <button
                className="lg:hidden p-2.5 text-secondary hover:bg-gray-100 rounded-xl transition-all active:scale-90"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileHeader
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
        navLinks={navLinks}
        user={user}
      />
    </>
  );
};

export default Header;