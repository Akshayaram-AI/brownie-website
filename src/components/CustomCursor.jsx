import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorPos = useRef({ x: 0, y: 0 });
  const cursorSpeed = 0.15;
  const [crumbs, setCrumbs] = useState([]);
  const [sprinkles, setSprinkles] = useState([]);
  const crumbIdRef = useRef(0);
  const sprinkleIdRef = useRef(0);
  const maxCrumbs = 15;
  const maxSprinkles = 10;
  const rafRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Check if device is mobile or has touch
  useEffect(() => {
    const checkMobile = () => {
      const mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                     ('ontouchstart' in window) || 
                     (navigator.maxTouchPoints > 0) ||
                     window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile && cursorRef.current) {
        cursorRef.current.style.display = 'none';
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Sprinkle colors
  const sprinkleColors = ['#FF69B4', '#FFD700', '#87CEEB', '#FF6347', '#32CD32', '#FF1493', '#00CED1', '#FF4500'];

  useEffect(() => {
    // Don't run on mobile
    if (isMobile) return;
    
    const cursor = cursorRef.current;
    if (!cursor) return;
    
    const onMouseMove = (e) => {
      cursorPos.current = { x: e.clientX, y: e.clientY };
      
      // Create sprinkles occasionally while moving
      if (Math.random() > 0.97 && sprinkles.length < maxSprinkles) {
        const newSprinkle = {
          id: sprinkleIdRef.current++,
          x: e.clientX + (Math.random() - 0.5) * 30,
          y: e.clientY,
          color: sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)],
          rotation: Math.random() * 360,
        };
        
        setSprinkles(prev => [...prev, newSprinkle]);
        
        // Remove sprinkle after animation (2 seconds)
        setTimeout(() => {
          setSprinkles(prev => prev.filter(s => s.id !== newSprinkle.id));
        }, 2500);
      }
      
      // Create crumb trail less frequently and only if under limit
      if (Math.random() > 0.92 && crumbs.length < maxCrumbs) {
        const newCrumb = {
          id: crumbIdRef.current++,
          x: e.clientX + (Math.random() - 0.5) * 15,
          y: e.clientY + (Math.random() - 0.5) * 15,
          size: Math.random() * 3 + 2,
          rotation: Math.random() * 360,
        };
        
        setCrumbs(prev => [...prev, newCrumb]);
        
        // Remove crumb after animation
        setTimeout(() => {
          setCrumbs(prev => prev.filter(c => c.id !== newCrumb.id));
        }, 1200);
      }
    };

    const onMouseEnter = (e) => {
      if (e.target && typeof e.target.closest === 'function' && e.target.closest('button, a, .brownie-card, .interactive')) {
        cursor?.classList.add('hover');
      }
    };

    const onMouseLeave = (e) => {
      if (e.target && typeof e.target.closest === 'function' && e.target.closest('button, a, .brownie-card, .interactive')) {
        cursor?.classList.remove('hover');
      }
    };

    // Smooth cursor animation with RAF - improved performance
    const updateCursor = () => {
      if (!cursor) return;
      
      const currentLeft = parseFloat(cursor.style.left || 0);
      const currentTop = parseFloat(cursor.style.top || 0);
      const dx = cursorPos.current.x - currentLeft;
      const dy = cursorPos.current.y - currentTop;
      
      // Use transform instead of left/top for better performance
      const newLeft = currentLeft + dx * cursorSpeed;
      const newTop = currentTop + dy * cursorSpeed;
      
      cursor.style.left = `${newLeft}px`;
      cursor.style.top = `${newTop}px`;
      
      rafRef.current = requestAnimationFrame(updateCursor);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseenter', onMouseEnter, true);
    document.addEventListener('mouseleave', onMouseLeave, true);
    
    rafRef.current = requestAnimationFrame(updateCursor);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter, true);
      document.removeEventListener('mouseleave', onMouseLeave, true);
    };
  }, [crumbs.length, sprinkles.length, isMobile]);

  // Don't render cursor on mobile
  if (isMobile) {
    return null;
  }

  return (
    <>
      <div ref={cursorRef} className="custom-cursor">
        <svg className="brownie-chunk" viewBox="0 0 50 50" width="30" height="30">
          {/* Main brownie chunk - rounded irregular shape */}
          <path 
            d="M 15 20 Q 10 25, 12 32 Q 15 38, 22 40 Q 30 42, 36 38 Q 42 34, 40 26 Q 38 18, 30 15 Q 22 12, 15 20 Z" 
            fill="#5D4037"
            stroke="#4A342E"
            strokeWidth="1"
          />
          {/* Gooey highlight */}
          <path 
            d="M 18 22 Q 20 20, 28 18 Q 32 20, 32 22" 
            fill="#6D4C41"
            opacity="0.7"
          />
          {/* Chocolate chip pointer */}
          <circle cx="25" cy="28" r="4" fill="#3E2723" stroke="#2C1810" strokeWidth="0.5"/>
          <circle cx="26" cy="27" r="1.5" fill="#4A342E" opacity="0.5"/>
          {/* Additional chocolate chips */}
          <circle cx="18" cy="28" r="2.5" fill="#3E2723"/>
          <circle cx="32" cy="30" r="2" fill="#3E2723"/>
          <circle cx="24" cy="35" r="1.8" fill="#3E2723"/>
        </svg>
      </div>
      
      {/* Crumb Trail */}
      {crumbs.map(crumb => (
        <div
          key={crumb.id}
          className="brownie-crumb"
          style={{
            left: `${crumb.x}px`,
            top: `${crumb.y}px`,
            width: `${crumb.size}px`,
            height: `${crumb.size}px`,
            transform: `rotate(${crumb.rotation}deg)`,
          }}
        />
      ))}

      {/* Sprinkles */}
      {sprinkles.map(sprinkle => (
        <div
          key={sprinkle.id}
          className="sprinkle"
          style={{
            left: `${sprinkle.x}px`,
            top: `${sprinkle.y}px`,
            backgroundColor: sprinkle.color,
            transform: `rotate(${sprinkle.rotation}deg)`,
          }}
        />
      ))}
    </>
  );
};

export default CustomCursor;
