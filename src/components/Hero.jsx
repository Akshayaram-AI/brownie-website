import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const blobRef = useRef(null);

  // Carousel state
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Featured brownies for the carousel - ALL brownies from menu
  const featuredBrownies = [
    // Classic Brownies
    { name: "Classic Fudge", image: "/brownie images webp/classic.webp" },
    { name: "Nutty Euphoria", image: "/brownie images webp/classic_nuts.webp" },
    { name: "Choco Chip Heaven", image: "/brownie images webp/classic_chocochips.webp" },
    { name: "Triple Chocolate", image: "/brownie images webp/triplechocolate.webp" },
    { name: "Choco Lava", image: "/brownie images webp/classic_chocolava.webp" },
    // Eggless Brownies
    { name: "Eggless Classic", image: "/brownie images webp/eggless.webp" },
    { name: "Eggless Nutty", image: "/brownie images webp/eggless_nuts.webp" },
    { name: "Eggless Choco Chip", image: "/brownie images webp/eggless_chocochips.webp" },
    { name: "Eggless Triple Choco", image: "/brownie images webp/eggless_triplechocolate.webp" },
    { name: "Eggless Lava", image: "/brownie images webp/eggless_chocolava.webp" },
    // Healthy Options
    { name: "Kambu Essence", image: "/brownie images webp/kambu.webp" },
    { name: "Kambu Nutty", image: "/brownie images webp/kambu_nuts.webp" },
    { name: "Kambu Choco Fusion", image: "/brownie images webp/kambu_chocochips.webp" },
    { name: "Ragi Rich", image: "/brownie images webp/ragi.webp" },
    { name: "Ragi Nutty", image: "/brownie images webp/ragi_nuts.webp" },
    { name: "Ragi Choco Delight", image: "/brownie images webp/ragi_chocochips.webp" },
    { name: "Sugar-Free Bliss", image: "/brownie images webp/sugar_free.webp" },
    // Blondie Brownies
    { name: "Blondie Belle", image: "/brownie images webp/blondie.webp" },
    { name: "Blondie Choco Chips", image: "/brownie images webp/blondie_chocochips.webp" },
    { name: "Blondie Nutty", image: "/brownie images webp/blondie_nuts.webp" },
    { name: "Blondie Triple Treat", image: "/brownie images webp/blondie_triplechocolate.webp" },
    { name: "Blondie Choco Lava", image: "/brownie images webp/blondie_chocolava.webp" },
    { name: "Blondie Butterscotch", image: "/brownie images webp/blondie_butterscotch.webp" },
    { name: "Blondie Nutella", image: "/brownie images webp/blondie_nutella.webp" },
    { name: "Blondie Caramel", image: "/brownie images webp/blondie_caramel.webp" },
    { name: "Blondie Bischoff", image: "/brownie images webp/blondie_bischoff.webp" },
    // Fusion Brownies
    { name: "Rosemilk Romance", image: "/brownie images webp/rosemilk.webp" },
    { name: "Nutella Nirvana", image: "/brownie images webp/nutelella.webp" },
    { name: "Coffee Awakening", image: "/brownie images webp/coffee.webp" },
    { name: "Brookies", image: "/brownie images webp/brookies.webp" },
    { name: "Muttai Mittai Magic", image: "/brownie images webp/muttai_mittai.webp" },
    { name: "Bischoff Bliss", image: "/brownie images webp/bischoff.webp" },
    { name: "Kunafa Delight", image: "/brownie images webp/kunafa.webp" },
    { name: "Butterscotch Dream", image: "/brownie images webp/butterscotch.webp" },
    { name: "Caramel Swirl", image: "/brownie images webp/caramel.webp" },
    { name: "Cream Cheese Bliss", image: "/brownie images webp/cream_cheese.webp" },
  ];

  // Get the items for the 3 visible slots
  const getVisibleItems = () => {
    const total = featuredBrownies.length;
    return [
      featuredBrownies[(activeIndex - 1 + total) % total], // Top
      featuredBrownies[activeIndex], // Middle (active)
      featuredBrownies[(activeIndex + 1) % total], // Bottom
    ];
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredBrownies.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredBrownies.length) % featuredBrownies.length);
  };

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredBrownies.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text curtain reveal animation
      const textLines = textRef.current.querySelectorAll('.hero-line');
      
      gsap.fromTo(textLines,
        { 
          y: '100%',
          opacity: 0 
        },
        {
          y: '0%',
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power4.out',
          delay: 0.5
        }
      );

      // Blob morph animation
      const blob = blobRef.current;
      if (blob) {
        gsap.to(blob, {
          duration: 3,
          attr: {
            d: "M60,-70.1C75.6,-59.8,85.3,-39.2,88.7,-18.1C92.2,3,89.4,24.6,79.8,42.5C70.2,60.4,53.8,74.6,35.2,81.4C16.6,88.2,-4.2,87.6,-23.4,81.1C-42.6,74.6,-60.1,62.2,-71.4,45.5C-82.7,28.8,-87.8,7.8,-85.3,-12.1C-82.8,-32,-72.7,-50.8,-57.8,-61.3C-42.9,-71.8,-23.2,-73.9,-2.1,-71.3C19,-68.7,44.4,-80.4,60,-70.1Z"
          },
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }

      // Parallax effect on carousel - only if element exists
      const carouselContainer = document.querySelector('.carousel-container');
      if (carouselContainer) {
        gsap.to(carouselContainer, {
          y: 100,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center px-4 md:px-6 lg:px-8 overflow-hidden"
      style={{ backgroundColor: '#F9F7F2', paddingTop: '120px' }}
    >
      {/* Star Decorations */}
      <div className="star-decoration" style={{ top: '10%', left: '5%' }}>✦</div>
      <div className="star-decoration" style={{ top: '20%', right: '10%' }}>✧</div>
      <div className="star-decoration" style={{ bottom: '15%', left: '15%' }}>✦</div>
      <div className="star-decoration" style={{ top: '60%', right: '5%' }}>✧</div>
      
      {/* Shape Decorations */}
      <div className="shape-decoration shape-circle" style={{ top: '25%', left: '8%' }}></div>
      <div className="shape-decoration shape-square" style={{ top: '45%', right: '15%' }}></div>
      <div className="shape-decoration shape-diamond" style={{ bottom: '30%', left: '20%' }}></div>
      <div className="shape-decoration shape-triangle" style={{ top: '70%', right: '25%' }}></div>
      <div className="shape-decoration shape-heart" style={{ top: '35%', left: '12%' }}></div>
      <div className="shape-decoration shape-circle" style={{ bottom: '20%', right: '8%' }}></div>
      
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Typography */}
        <div ref={textRef} className="space-y-6 overflow-hidden">
          <div className="overflow-hidden">
            <h1 className="hero-line font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-none" style={{ color: '#2D2420' }}>
              THE
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="hero-line font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-none" style={{ color: '#C66C49' }}>
              FUDGIEST.
            </h1>
          </div>
          <div className="overflow-hidden">
            <p className="hero-line text-lg md:text-xl mt-8" style={{ color: '#2D2420', opacity: 0.7 }}>
              Handcrafted brownies that redefine indulgence. <br />
              Each bite is a journey to chocolate heaven.
            </p>
          </div>
          <div className="overflow-hidden">
            <button className="hero-line interactive mt-8 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105" 
              style={{ 
                backgroundColor: '#C66C49', 
                color: '#F9F7F2',
                borderRadius: '0px'
              }}
              onClick={() => {
                document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              EXPLORE MENU
            </button>
          </div>
        </div>

        {/* Right Side - Single Brownie Showcase */}
        <div className="relative h-[400px] md:h-[600px] flex items-center justify-center mt-8 lg:mt-0">
          {/* Single Brownie Display */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px]"
          >
            {/* Circular White Card */}
            <div 
              className="relative w-full h-full rounded-full bg-white overflow-hidden"
              style={{
                boxShadow: '0 25px 50px -12px rgba(198, 108, 73, 0.5)',
              }}
            >
              {/* Brownie Image */}
              <img
                src={featuredBrownies[activeIndex].image}
                alt={featuredBrownies[activeIndex].name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Brownie Name Below */}
            <div
              className="px-4"
              style={{
                position: 'absolute',
                bottom: '-60px',
                left: '0',
                right: '0',
                textAlign: 'center',
              }}
            >
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-xl md:text-2xl font-bold" 
                style={{ color: '#2D2420' }}
              >
                {featuredBrownies[activeIndex].name}
              </motion.h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
