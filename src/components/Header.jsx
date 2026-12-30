import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCartStore } from '../stores/cartStore';
import { useWishlistStore } from '../stores/wishlistStore';
import { useAuthStore } from '../stores/authStore';
import MiniCart from './MiniCart';
import api from '../utils/api';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [sections, setSections] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const cartItemCount = useCartStore((state) => state.getItemCount());
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const { isLoggedIn, logout } = useAuthStore();

  useEffect(() => {
    fetchSections();
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchSections = async () => {
    try {
      const response = await api.get('/sections');
      const navSections = response.data.filter(section => section.is_active && section.show_in_nav);
      setSections(navSections);
    } catch (error) {
      console.error('Failed to fetch sections:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/account');
    setIsMenuOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>


      {/* Main Premium Sticky Header */}
      <header 
        className={`${
          isHomePage ? (isScrolled ? 'fixed top-0' : 'absolute top-0') : 'sticky top-0'
        } w-full z-40 transition-all duration-500 ${
          isScrolled || !isHomePage
            ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 text-gray-800' 
            : 'bg-transparent py-5 text-white'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-3 items-center gap-4">
            
            {/* Left: Mobile Menu Toggle & Desktop Navigation Links */}
            <div className="flex items-center justify-start gap-4">
              <button
                onClick={() => setIsMenuOpen(true)}
                className={`p-2 -ml-2 lg:hidden transition-colors ${isScrolled || !isHomePage ? 'hover:text-primary-700' : 'hover:text-white/70'}`}
                aria-label="Open menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              
              <nav className="hidden lg:flex items-center space-x-6">
                <Link 
                  to="/" 
                  className={`font-serif font-medium text-[14px] tracking-widest uppercase transition-all relative group ${isScrolled || !isHomePage ? 'text-gray-700 hover:text-primary-800' : 'text-white/90 hover:text-white'}`}
                >
                  Home
                  <span className={`absolute bottom-0 left-0 right-0 h-[1px] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ${isScrolled || !isHomePage ? 'bg-primary-600' : 'bg-white'}`}></span>
                </Link>
                {sections.map((section) => (
                  <Link
                    key={section.id}
                    to={`/category/${section.slug}`}
                    className={`font-serif font-medium text-[14px] tracking-widest uppercase transition-all relative group ${isScrolled || !isHomePage ? 'text-gray-700 hover:text-primary-800' : 'text-white/90 hover:text-white'}`}
                  >
                    {section.name}
                    <span className={`absolute bottom-0 left-0 right-0 h-[1px] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ${isScrolled || !isHomePage ? 'bg-primary-600' : 'bg-white'}`}></span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Center: Logo */}
            <div className="flex justify-center">
              <Link to="/" className="flex items-center group">
                <img 
                  src="/buynest.png" 
                  alt="Buynest Ventures" 
                  className={`h-10 md:h-12 w-auto object-contain transition-all duration-500 group-hover:scale-105 ${!isScrolled && isHomePage ? 'brightness-0 invert' : ''}`}
                />
              </Link>
            </div>

            {/* Right: Actions (Search, Account, Wishlist, Cart) */}
            <div className="flex items-center justify-end space-x-1 sm:space-x-3">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className={`p-2 rounded-full transition-all ${isScrolled || !isHomePage ? 'hover:text-primary-800 hover:bg-primary-50' : 'hover:text-white/70 hover:bg-white/10'}`}
                aria-label="Open search"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              
              {/* Account icon */}
              <Link
                to="/account"
                className={`p-2 hidden sm:block rounded-full transition-all ${isScrolled || !isHomePage ? 'hover:text-primary-800 hover:bg-primary-50' : 'hover:text-white/70 hover:bg-white/10'}`}
                title="Account"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>

              {/* Wishlist icon */}
              <Link
                to="/account?tab=wishlist"
                className={`p-2 hidden sm:block rounded-full transition-all relative ${isScrolled || !isHomePage ? 'hover:text-primary-800 hover:bg-primary-50' : 'hover:text-white/70 hover:bg-white/10'}`}
                title="Wishlist"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 bg-primary-600 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold shadow-md">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className={`p-2 rounded-full transition-all relative ${isScrolled || !isHomePage ? 'hover:text-primary-800 hover:bg-primary-50' : 'hover:text-white/70 hover:bg-white/10'}`}
                title="Shopping Cart"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartItemCount > 0 && (
                  <span className="absolute top-1 right-1 bg-primary-600 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold shadow-md animate-pulse">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Side Slide-in Drawer Mobile Navigation Menu */}
      <div 
        className={`fixed inset-0 z-50 transition-all duration-300 lg:hidden ${
          isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {/* Backdrop overlay */}
        <div 
          onClick={() => setIsMenuOpen(false)}
          className="absolute inset-0 bg-black/45 backdrop-blur-sm transition-opacity duration-300"
        />

        {/* Drawer container */}
        <div 
          className={`absolute left-0 top-0 bottom-0 w-[80%] max-w-sm bg-white shadow-2xl z-10 p-6 flex flex-col transition-transform duration-300 ease-out ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
            <img src="/buynest.png" alt="Buynest Ventures" className="h-9 w-auto object-contain" />
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-full hover:bg-gray-50 text-gray-400 hover:text-gray-900 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer Navigation Content */}
          <div className="flex-1 overflow-y-auto space-y-4">
            <div className="space-y-2">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center text-gray-800 hover:text-primary-700 font-serif text-lg px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors"
              >
                Home
              </Link>
              {sections.map((section) => (
                <Link
                  key={section.id}
                  to={`/category/${section.slug}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center text-gray-800 hover:text-primary-700 font-serif text-lg px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors"
                >
                  {section.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="pt-4 border-t border-gray-100 space-y-3">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="w-full bg-gray-50 text-gray-800 hover:bg-gray-100 px-4 py-3 rounded-xl font-bold transition-all text-center flex items-center justify-center gap-2"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/account"
                onClick={() => setIsMenuOpen(false)}
                className="w-full bg-primary-600 text-white hover:bg-primary-700 px-4 py-3 rounded-xl font-bold transition-all text-center block shadow-md"
              >
                Login / Register
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Floating Full-screen Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-white z-50 p-6 flex flex-col animate-fadeIn lg:hidden">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-900">Search Products</h2>
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-900 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search premium collections..."
              className="w-full px-5 py-4 pr-12 rounded-2xl border border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-50 focus:outline-none text-base shadow-sm"
            />
            <button 
              type="submit"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-600 hover:text-primary-800"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      <MiniCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;
