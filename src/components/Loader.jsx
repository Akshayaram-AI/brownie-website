import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { MENU_CATEGORIES } from '../data/menuData';

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const loaderRef = useRef(null);
  const progressRef = useRef(null);
  const svgsRef = useRef([]);

  useEffect(() => {
    // Collect all image URLs from menu data and gem images
    const imageUrls = [];
    
    // Add menu images
    Object.values(MENU_CATEGORIES).forEach(category => {
      category.items.forEach(item => {
        if (item.img) imageUrls.push(item.img);
        if (item.hoverImg) imageUrls.push(item.hoverImg);
      });
    });

    // Add gem images for reviews
    const gemImages = [
      '/brownie images webp/classic.webp',
      '/brownie images webp/classic_chocolava.webp',
      '/brownie images webp/eggless.webp',
      '/brownie images webp/blondie.webp',
      '/brownie images webp/nutelella.webp',
      '/brownie images webp/classic_triplechocolate.webp',
      '/brownie images webp/classic_nuts.webp',
      '/brownie images webp/brookies.webp',
      '/brownie images webp/coffee.webp',
      '/brownie images webp/rosemilk.webp',
      '/gem images/logo.webp'
    ];
    imageUrls.push(...gemImages);

    // Preload all images
    let loadedCount = 0;
    const totalImages = imageUrls.length;
    
    const preloadImage = (url) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          loadedCount++;
          const imageProgress = (loadedCount / totalImages) * 100;
          setProgress(Math.floor(imageProgress));
          resolve();
        };
        img.onerror = () => {
          loadedCount++;
          resolve(); // Still resolve even on error to continue
        };
        img.src = url;
      });
    };

    // Load all images
    Promise.all(imageUrls.map(url => preloadImage(url)))
      .then(() => {
        setImagesLoaded(true);
        setProgress(100);
      })
      .catch(() => {
        setImagesLoaded(true);
        setProgress(100);
      });
  }, []);

  useEffect(() => {
    // Animate SVGs floating
    svgsRef.current.forEach((svg, index) => {
      if (svg) {
        gsap.to(svg, {
          y: `${Math.random() * 40 - 20}`,
          x: `${Math.random() * 40 - 20}`,
          rotation: Math.random() * 20 - 10,
          duration: 2 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: index * 0.2
        });
      }
    });

    // Progress counter animation
    const duration = 3000; // 3 seconds
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.floor(newProgress));

      if (newProgress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Change to "READY"
        setTimeout(() => {
          // Slide up animation
          gsap.to(loaderRef.current, {
            y: '-100%',
            duration: 1.5,
            ease: 'power4.inOut',
            onComplete: () => {
              onComplete();
            }
          });
        }, 500);
      }
    };

    requestAnimationFrame(updateProgress);
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#3E2723' }}
    >
      {/* Floating SVGs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Whisk */}
        <svg
          ref={el => svgsRef.current[0] = el}
          className="absolute"
          style={{ top: '10%', left: '15%', opacity: 0.2 }}
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1"
        >
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>

        {/* Egg */}
        <svg
          ref={el => svgsRef.current[1] = el}
          className="absolute"
          style={{ top: '70%', left: '80%', opacity: 0.2 }}
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1"
        >
          <path d="M12 22c3.866 0 7-3.582 7-8s-3.134-8-7-8-7 3.582-7 8 3.134 8 7 8z" />
          <path d="M12 6v0c-1.105 0-2 .895-2 2v8" />
        </svg>

        {/* Flour Sack */}
        <svg
          ref={el => svgsRef.current[2] = el}
          className="absolute"
          style={{ top: '60%', left: '20%', opacity: 0.2 }}
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1"
        >
          <rect x="4" y="8" width="16" height="14" rx="2" />
          <path d="M8 2h8l2 6H6l2-6z" />
          <path d="M12 12v6" />
        </svg>

        {/* Chocolate Spoon */}
        <svg
          ref={el => svgsRef.current[3] = el}
          className="absolute"
          style={{ top: '20%', left: '70%', opacity: 0.2 }}
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1"
        >
          <path d="M7 13c0-3.866 3.134-7 7-7s7 3.134 7 7a7 7 0 0 1-7 7" />
          <path d="M14 20l-5 2" />
          <path d="M10 22l-1-4" />
          <circle cx="14" cy="13" r="2" fill="white" opacity="0.3" />
        </svg>

        {/* Mixing Bowl */}
        <svg
          ref={el => svgsRef.current[4] = el}
          className="absolute"
          style={{ top: '40%', left: '10%', opacity: 0.2 }}
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1"
        >
          <path d="M2 12h20" />
          <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6" />
          <path d="M6 12V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6" />
        </svg>

        {/* Dripping Chocolate */}
        <svg
          ref={el => svgsRef.current[5] = el}
          className="absolute"
          style={{ top: '50%', left: '85%', opacity: 0.2 }}
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1"
        >
          <path d="M12 2v0c-1.657 0-3 1.343-3 3v0c0 .552.224 1.052.586 1.414C10.448 7.276 12 9.657 12 12.5V22" />
          <ellipse cx="12" cy="22" rx="2" ry="1" fill="white" opacity="0.3" />
        </svg>
      </div>

      {/* Progress Counter */}
      <div className="relative z-10 text-center">
        <h1
          ref={progressRef}
          className="font-body font-bold text-[15vw] leading-none"
          style={{ color: '#F9F7F2' }}
        >
          {progress < 100 ? `${progress}%` : 'READY'}
        </h1>
        <p className="mt-4 text-xl tracking-widest" style={{ color: '#F9F7F2', opacity: 0.6 }}>
          {progress < 100 ? 'BAKING IN PROGRESS' : 'LET\'S BEGIN'}
        </p>
      </div>
    </div>
  );
};

export default Loader;
