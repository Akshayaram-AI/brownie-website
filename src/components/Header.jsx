import React, { useEffect, useRef, useState } from 'react';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { gsap } from 'gsap';
import { auth } from '../firebase/config';

const Header = () => {
  const { setIsCartOpen, getTotalItems, isCartOpen, selectedProduct } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!auth) return;
    
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (headerRef.current) {
      if (isCartOpen) {
        gsap.to(headerRef.current, {
          x: '-400px',
          duration: 0.5,
          ease: 'power3.out'
        });
      } else {
        gsap.to(headerRef.current, {
          x: '0px',
          duration: 0.5,
          ease: 'power3.out'
        });
      }
    }
  }, [isCartOpen]);

  // Fade out header when product modal is open
  useEffect(() => {
    if (headerRef.current) {
      if (selectedProduct) {
        gsap.to(headerRef.current, {
          opacity: 0,
          pointerEvents: 'none',
          duration: 0.3,
          ease: 'power2.out'
        });
      } else {
        gsap.to(headerRef.current, {
          opacity: 1,
          pointerEvents: 'auto',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    }
  }, [selectedProduct]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <>
    <header 
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md"
      style={{ 
        borderBottom: '1px solid rgba(45, 36, 32, 0.1)',
        willChange: 'transform'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/brownie images webp/logo.png" 
              alt="A3 Brownies" 
              className="h-14 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="flex items-center gap-6">
          <button
            onClick={() => scrollToSection('menu-section')}
            className="interactive text-base font-semibold tracking-wide hover:text-opacity-70 transition-all relative group"
            style={{ color: '#2D2420' }}
          >
            Menu
            <span className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: '#C66C49' }}></span>
          </button>
          <button
            onClick={() => scrollToSection('about-section')}
            className="interactive text-base font-semibold tracking-wide hover:text-opacity-70 transition-all relative group"
            style={{ color: '#2D2420' }}
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: '#C66C49' }}></span>
          </button>
          <button
            onClick={() => scrollToSection('reviews-section')}
            className="interactive text-base font-semibold tracking-wide hover:text-opacity-70 transition-all relative group"
            style={{ color: '#2D2420' }}
          >
            Reviews
            <span className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ backgroundColor: '#C66C49' }}></span>
          </button>
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="interactive flex items-center gap-2 text-base font-medium hover:opacity-70 transition-opacity"
                style={{ color: '#2D2420' }}
              >
                <User size={18} />
                {user.displayName || user.email?.split('@')[0] || 'User'}
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 z-50" style={{ border: '1px solid rgba(45, 36, 32, 0.1)' }}>
                  <button
                    onClick={() => {
                      auth.signOut();
                      setUserMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors"
                    style={{ color: '#2D2420' }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => window.location.hash = '#/admin'}
              className="interactive text-base font-medium hover:opacity-70 transition-opacity"
              style={{ color: '#2D2420' }}
            >
              Login
            </button>
          )}
          <button
            onClick={() => setIsCartOpen(true)}
            className="interactive flex items-center gap-2 px-6 py-2 rounded-lg transition-all hover:scale-105"
            style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}
          >
            <ShoppingCart size={20} />
            <span>Cart ({getTotalItems()})</span>
          </button>
        </nav>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Top Row: Logo and Hamburger */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img 
                src="/brownie images webp/logo.png" 
                alt="A3 Brownies" 
                className="h-12 w-auto"
              />
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="interactive p-2"
              style={{ color: '#2D2420' }}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div 
          className="md:hidden bg-white border-t"
          style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}
        >
          <nav className="px-6 py-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection('menu-section')}
              className="interactive text-left text-base font-semibold py-2 tracking-wide"
              style={{ color: '#2D2420' }}
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('about-section')}
              className="interactive text-left text-base font-semibold py-2 tracking-wide"
              style={{ color: '#2D2420' }}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('reviews-section')}
              className="interactive text-left text-base font-semibold py-2 tracking-wide"
              style={{ color: '#2D2420' }}
            >
              Reviews
            </button>
            <button
              onClick={() => {
                window.location.hash = '#/admin';
                setMobileMenuOpen(false);
              }}
              className="interactive text-left text-base font-semibold py-2 tracking-wide"
              style={{ color: '#2D2420' }}
            >
              Login
            </button>
          </nav>
        </div>
      )}

    </header>
    
    {/* Mobile Cart Button - Fixed Bottom Right (outside header to avoid GSAP transforms) */}
    {!isCartOpen && (
      <button
        onClick={() => setIsCartOpen(true)}
        className="md:hidden fixed z-[60] flex items-center gap-2 px-4 py-3 rounded-full shadow-2xl transition-all hover:scale-105"
        style={{ 
          backgroundColor: '#C66C49', 
          color: '#F9F7F2', 
          position: 'fixed', 
          bottom: '2rem', 
          right: '1rem',
          top: 'auto',
          left: 'auto'
        }}
      >
        <ShoppingCart size={20} />
        <span className="font-semibold">{getTotalItems()}</span>
      </button>
    )}
    </>
  );
};

export default Header;
