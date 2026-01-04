import React, { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '../context/CartContext';

const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);
  const wrapperRef = useRef(null);
  const { isCartOpen } = useCart();

  useEffect(() => {
    // Disable Lenis on mobile/touch devices to prevent rendering issues
    const isMobile = window.matchMedia('(max-width: 768px)').matches || 
                     ('ontouchstart' in window);
    
    if (isMobile) {
      return; // Use native scrolling on mobile
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 0.6,
      smoothTouch: false,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    const ticker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      gsap.ticker.remove(ticker);
    };
  }, []);

  useEffect(() => {
    // Disable slide animation to preserve sticky positioning
    // The transform breaks position: sticky on child elements
    // Cart will work without this animation
    
    /* 
    // Don't apply slide animation on mobile
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    
    if (wrapperRef.current && !isMobile) {
      if (isCartOpen) {
        gsap.to(wrapperRef.current, {
          x: '-400px',
          duration: 0.5,
          ease: 'power3.out'
        });
      } else {
        gsap.to(wrapperRef.current, {
          x: '0px',
          duration: 0.5,
          ease: 'power3.out'
        });
      }
    }
    */
  }, [isCartOpen]);

  return (
    <div 
      ref={wrapperRef}
      style={{ 
        position: 'relative'
      }}
    >
      {children}
    </div>
  );
};

export default SmoothScroll;
