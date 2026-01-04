import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const bentoRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Implode animation - boxes start separated and snap together
      bentoRefs.current.forEach((box, index) => {
        if (box) {
          gsap.from(box, {
            scale: 0.8,
            opacity: 0,
            x: (index % 2 === 0 ? -100 : 100),
            y: (index < 2 ? -100 : 100),
            scrollTrigger: {
              trigger: aboutRef.current,
              start: 'top center',
              end: 'center center',
              scrub: 1
            }
          });
        }
      });

      // Parallax effect on the first image box
      const imageBox = bentoRefs.current[0];
      if (imageBox) {
        const img = imageBox.querySelector('img');
        if (img) {
          gsap.to(img, {
            y: 30,
            scrollTrigger: {
              trigger: imageBox,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          });
        }
      }

    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-section"
      ref={aboutRef}
      className="relative py-24"
      style={{ backgroundColor: '#F9F7F2' }}
    >
      {/* Star Decorations */}
      <div className="star-decoration" style={{ top: '8%', left: '10%' }}>✦</div>
      <div className="star-decoration" style={{ top: '18%', right: '15%' }}>✧</div>
      <div className="star-decoration" style={{ bottom: '20%', left: '12%' }}>✦</div>
      <div className="star-decoration" style={{ bottom: '12%', right: '10%' }}>✧</div>
      
      {/* Shape Decorations */}
      <div className="shape-decoration shape-circle" style={{ top: '15%', left: '5%' }}></div>
      <div className="shape-decoration shape-diamond" style={{ top: '40%', right: '8%' }}></div>
      <div className="shape-decoration shape-square" style={{ bottom: '35%', left: '18%' }}></div>
      <div className="shape-decoration shape-triangle" style={{ bottom: '25%', right: '20%' }}></div>
      <div className="shape-decoration shape-heart" style={{ top: '50%', left: '3%' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl font-bold" style={{ color: '#2D2420' }}>
            Our Story
          </h2>
          <p className="mt-4 text-lg" style={{ color: '#2D2420', opacity: 0.7 }}>
            Baked with love, crafted with passion
          </p>
        </div>

        {/* Bento Grid - 3 Boxes Only */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[220px]">
          
          {/* Box 1 - Combined Brownies Image (Large) */}
          <div
            ref={el => bentoRefs.current[0] = el}
            className="md:col-span-4 md:row-span-2 relative overflow-hidden rounded-3xl"
            style={{ backgroundColor: '#C66C49' }}
          >
            <img
              src="/brownie images webp/combined.webp"
              alt="All Our Brownies"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4 md:p-10">
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                <div>
                  <h3 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-3" style={{ color: '#F9F7F2' }}>
                    Fudge Fast,
                  </h3>
                  <h3 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4" style={{ color: '#F9F7F2' }}>
                    Savor Slow
                  </h3>
                  <p className="text-base md:text-xl" style={{ color: '#F9F7F2', opacity: 0.95 }}>
                    Every bite is a journey through chocolate heaven.
                  </p>
                </div>
                <div className="flex items-end justify-start md:justify-end mt-4 md:mt-0">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center">
                    <p className="font-display text-5xl md:text-7xl font-bold mb-2" style={{ color: '#FFD54F' }}>
                      50+
                    </p>
                    <p className="text-lg md:text-2xl font-bold" style={{ color: '#F9F7F2' }}>
                      Varieties of
                    </p>
                    <p className="text-lg md:text-2xl font-bold" style={{ color: '#F9F7F2' }}>
                      Brownies
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Box 2 - Our Signature (Dribble Chocolate) */}
          <div
            ref={el => bentoRefs.current[1] = el}
            className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl"
            style={{ backgroundColor: '#8D6E63' }}
          >
            <img
              src="/brownie images webp/triplechocolate.webp"
              alt="Our Signature Triple Chocolate Brownie"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div>
                <p className="font-display text-4xl md:text-5xl font-bold mb-3" style={{ color: '#F9F7F2', textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                  Our Signature
                </p>
                <p className="text-xl font-semibold" style={{ color: '#F9F7F2', textShadow: '1px 1px 4px rgba(0,0,0,0.6)' }}>
                  Triple Chocolate Dream
                </p>
              </div>
            </div>
          </div>

          {/* Box 3 - 100% Homemade Brownies */}
          <div
            ref={el => bentoRefs.current[2] = el}
            className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl p-6 md:p-10 flex items-center justify-center"
            style={{ backgroundColor: '#C66C49' }}
          >
            <div className="text-center">
              <div className="text-6xl md:text-8xl mb-4 md:mb-6">🏠</div>
              <p className="font-display text-3xl md:text-5xl font-bold mb-3 md:mb-4" style={{ color: '#F9F7F2' }}>
                100% Homemade
              </p>
              <p className="text-xl md:text-2xl font-semibold mb-4 md:mb-6" style={{ color: '#F9F7F2', opacity: 0.95 }}>
                Brownies
              </p>
              <p className="text-sm md:text-lg leading-relaxed" style={{ color: '#F9F7F2', opacity: 0.9 }}>
                Hand-crafted with love, baked fresh daily with premium ingredients. No preservatives, just pure chocolate bliss.
              </p>
            </div>
          </div>

        </div>

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <h4 className="font-display text-4xl font-bold mb-2" style={{ color: '#C66C49' }}>
              50+
            </h4>
            <p className="text-lg font-semibold mb-1" style={{ color: '#2D2420' }}>
              Unique Flavors
            </p>
            <p className="text-sm" style={{ color: '#2D2420', opacity: 0.6 }}>
              From Classic to Fusion creations
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <h4 className="font-display text-4xl font-bold mb-2" style={{ color: '#C66C49' }}>
              5000+
            </h4>
            <p className="text-lg font-semibold mb-1" style={{ color: '#2D2420' }}>
              Happy Customers
            </p>
            <p className="text-sm" style={{ color: '#2D2420', opacity: 0.6 }}>
              Spreading joy, one brownie at a time
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <h4 className="font-display text-4xl font-bold mb-2" style={{ color: '#C66C49' }}>
              100%
            </h4>
            <p className="text-lg font-semibold mb-1" style={{ color: '#2D2420' }}>
              Fresh Daily
            </p>
            <p className="text-sm" style={{ color: '#2D2420', opacity: 0.6 }}>
              No preservatives, pure goodness
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
