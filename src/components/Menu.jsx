import React, { useEffect, useRef, useState, memo, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU_CATEGORIES } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Menu = () => {
  const menuRef = useRef(null);
  const sidebarRef = useRef(null);
  const scrollTriggersRef = useRef([]);
  const [activeCategory, setActiveCategory] = useState('classic');
  const [isNavClick, setIsNavClick] = useState(false);
  const { setSelectedProduct, setIsCartOpen, getTotalItems } = useCart();
  const updateTimeoutRef = useRef(null);
  const navClickTimeoutRef = useRef(null);

  // Debounced category update for better performance
  const updateActiveCategory = useCallback((key) => {
    if (updateTimeoutRef.current) {
      clearTimeout(updateTimeoutRef.current);
    }
    updateTimeoutRef.current = setTimeout(() => {
      setActiveCategory(key);
    }, 50); // 50ms debounce
  }, []);

  useEffect(() => {
    // Kill existing triggers first
    scrollTriggersRef.current.forEach(trigger => trigger.kill());
    scrollTriggersRef.current = [];

    // Set up scroll triggers for each category with throttling
    Object.keys(MENU_CATEGORIES).forEach((key) => {
      const trigger = ScrollTrigger.create({
        trigger: `#category-${key}`,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => updateActiveCategory(key),
        onEnterBack: () => updateActiveCategory(key),
        // Optimize performance
        invalidateOnRefresh: false,
      });
      scrollTriggersRef.current.push(trigger);
    });

    return () => {
      if (updateTimeoutRef.current) {
        clearTimeout(updateTimeoutRef.current);
      }
      scrollTriggersRef.current.forEach(trigger => trigger.kill());
      scrollTriggersRef.current = [];
    };
  }, [updateActiveCategory]);

  // Auto-scroll the sidebar list so the active category stays in view
  useEffect(() => {
    if (!sidebarRef.current || isNavClick) return;

    const activeButton = sidebarRef.current.querySelector(
      `[data-category-button="${activeCategory}"]`
    );

    if (activeButton) {
      activeButton.scrollIntoView({
        block: 'center',
        behavior: 'smooth',
      });
    }
  }, [activeCategory, isNavClick]);

  // Clear nav-click flag on unmount
  useEffect(() => {
    return () => {
      if (navClickTimeoutRef.current) {
        clearTimeout(navClickTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section
      id="menu-section"
      ref={menuRef}
      className="relative py-24"
      style={{ backgroundColor: '#F9F7F2' }}
    >
      {/* Star Decorations */}
      <div className="star-decoration" style={{ top: '5%', left: '8%' }}>✦</div>
      <div className="star-decoration" style={{ top: '15%', right: '12%' }}>✧</div>
      <div className="star-decoration" style={{ top: '50%', left: '5%' }}>✦</div>
      <div className="star-decoration" style={{ bottom: '10%', right: '8%' }}>✧</div>
      
      {/* Shape Decorations */}
      <div className="shape-decoration shape-square" style={{ top: '12%', left: '3%' }}></div>
      <div className="shape-decoration shape-circle" style={{ top: '30%', right: '5%' }}></div>
      <div className="shape-decoration shape-diamond" style={{ top: '60%', left: '10%' }}></div>
      <div className="shape-decoration shape-triangle" style={{ bottom: '25%', right: '15%' }}></div>
      <div className="shape-decoration shape-heart" style={{ top: '75%', right: '3%' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Title */}
        <div className="mb-16 text-center">
          <h2 className="font-display text-5xl md:text-6xl font-bold" style={{ color: '#2D2420' }}>
            Our Menu
          </h2>
          <p className="mt-4 text-lg" style={{ color: '#2D2420', opacity: 0.7 }}>
            Handcrafted perfection in every bite
          </p>
        </div>

        {/* Desktop: 70/30 Layout */}
        <div className="hidden lg:flex gap-12 items-start">
          {/* Left Column - Sticky sidebar with scrollable list */}
          <div className="w-[30%] self-start">
            <div
              ref={sidebarRef}
              className="sticky top-[120px] max-h-[calc(100vh-160px)] overflow-y-auto pr-2"
            >
              <nav className="space-y-4">
                {Object.entries(MENU_CATEGORIES).map(([key, category]) => (
                  <button
                    key={key}
                    data-category-button={key}
                    onClick={() => {
                      if (navClickTimeoutRef.current) {
                        clearTimeout(navClickTimeoutRef.current);
                      }
                      setIsNavClick(true);
                      document
                        .getElementById(`category-${key}`)
                        ?.scrollIntoView({ behavior: 'smooth' });
                      navClickTimeoutRef.current = setTimeout(
                        () => setIsNavClick(false),
                        500
                      );
                    }}
                    className={`interactive block w-full text-left px-6 py-4 font-display text-2xl transition-all duration-300 rounded-card ${
                      activeCategory === key
                        ? 'bg-white shadow-md scale-105 opacity-100'
                        : 'opacity-40 hover:opacity-80'
                    }`}
                    style={{ color: '#2D2420' }}
                  >
                    {category.name}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Right Column - Products (70%) */}
          <div className="w-[70%] space-y-24 flecto-grid">
            {Object.entries(MENU_CATEGORIES).map(([key, category]) => (
              <div key={key} id={`category-${key}`} className="space-y-8">
                <h3 className="font-display text-4xl font-bold mb-8 sticky top-20 bg-[#F9F7F2] py-4 z-10 border-b-2" style={{ color: '#2D2420', borderColor: '#C66C49' }}>
                  {category.name}
                </h3>
                <div className="grid grid-cols-3 gap-6">
                  {category.items.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      onClick={() => setSelectedProduct(item)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: Products without category bar */}
        <div className="lg:hidden">
          {/* Products */}
          <div className="space-y-16">
            {Object.entries(MENU_CATEGORIES).map(([key, category]) => (
              <div key={key} id={`category-${key}`} className="space-y-6">
                {/* Category labels hidden on mobile - causing disturbance */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {category.items.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      onClick={() => setSelectedProduct(item)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductCard = memo(({ item, onClick }) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const rafRef = useRef(null);

  // Use Intersection Observer to only animate visible cards
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { rootMargin: '200px' } // Increased from 50px
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    const image = imageRef.current;
    
    if (!card || !image || !isVisible) return;

    let isAnimating = false;

    const handleMouseMove = (e) => {
      if (isAnimating) return;
      
      isAnimating = true;
      rafRef.current = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20; // Reduced from 15 to 20 for subtler effect
        const rotateY = (centerX - x) / 20;

        // Use CSS transform directly for better performance
        image.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        isAnimating = false;
      });
    };

    const handleMouseLeave = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      // Smooth transition back
      image.style.transition = 'transform 0.3s ease-out';
      image.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      setTimeout(() => {
        image.style.transition = '';
      }, 300);
    };

    card.addEventListener('mousemove', handleMouseMove, { passive: true });
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  const displayImg = isHovered && item.hoverImg ? item.hoverImg : item.img;

  return (
    <div
      ref={cardRef}
      className="brownie-card relative group cursor-pointer overflow-hidden bg-white shadow-lg transition-all duration-300 hover:shadow-2xl rounded-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={{ perspective: '1000px' }}
    >
      {/* Image */}
      <div ref={imageRef} className="relative overflow-hidden rounded-t-card" style={{ transformStyle: 'preserve-3d' }}>
        {!imageLoaded && (
          <div className="w-full h-64 bg-gray-200 animate-pulse"></div>
        )}
        <img
          src={displayImg}
          alt={item.name}
          loading="lazy"
          decoding="async"
          fetchpriority="low"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-64 transition-transform duration-500 group-hover:scale-110 ${!imageLoaded ? 'opacity-0 absolute' : 'opacity-100'}`}
          style={{ 
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
            objectFit: 'cover',
            objectPosition: 'center',
            scale: item.featured ? '1.5' : '1'
          }}
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-charcoal opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-6 relative pb-16">
        <h4 className="font-display text-2xl font-semibold mb-2" style={{ color: '#2D2420' }}>
          {item.name}
        </h4>
        <p className="text-sm mb-4 line-clamp-2" style={{ color: '#2D2420', opacity: 0.7 }}>
          {item.desc}
        </p>
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-xl" style={{ color: '#C66C49' }}>
            ₹{item.price}
          </span>
          <span className="text-sm font-bold" style={{ color: '#2D2420', opacity: 0.8 }}>
            {item.weight}
          </span>
        </div>
      </div>

      {/* Quick Add Button (appears on hover) */}
      <div className={`absolute bottom-0 left-0 right-0 transition-all duration-300 ${
        isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}>
        <button
          className="interactive w-full py-3 font-semibold"
          style={{
            backgroundColor: '#C66C49',
            color: '#F9F7F2'
          }}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
        >
          QUICK ADD
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default Menu;
