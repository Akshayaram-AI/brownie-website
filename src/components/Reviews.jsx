import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REVIEWS } from '../data/menuData';

gsap.registerPlugin(ScrollTrigger);

const Reviews = () => {
  const reviewsRef = useRef(null);
  const column1Ref = useRef(null);
  const column2Ref = useRef(null);
  const column3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Check if refs exist before animating
      if (!column1Ref.current || !column2Ref.current || !column3Ref.current || !reviewsRef.current) {
        return;
      }

      // Column 1 & 3: Move UP as user scrolls DOWN (reduced distance)
      gsap.to([column1Ref.current, column3Ref.current], {
        y: -150,
        ease: 'none',
        scrollTrigger: {
          trigger: reviewsRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5
        }
      });

      // Column 2: Move DOWN as user scrolls DOWN (reduced distance)
      gsap.to(column2Ref.current, {
        y: 75,
        ease: 'none',
        scrollTrigger: {
          trigger: reviewsRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5
        }
      });

      // Rotating stars
      const stars = reviewsRef.current.querySelectorAll('.floating-star');
      stars.forEach((star, index) => {
        gsap.to(star, {
          rotation: 360,
          duration: 20 + index * 5,
          repeat: -1,
          ease: 'none'
        });
      });

    }, reviewsRef);

    return () => ctx.revert();
  }, []);

  // Distribute reviews across 3 columns
  const column1 = REVIEWS.filter((_, i) => i % 3 === 0);
  const column2 = REVIEWS.filter((_, i) => i % 3 === 1);
  const column3 = REVIEWS.filter((_, i) => i % 3 === 2);

  return (
    <section
      id="reviews-section"
      ref={reviewsRef}
      className="relative py-24 overflow-hidden"
      style={{ backgroundColor: '#F9F7F2' }}
    >
      {/* Floating Stars Background */}
      <svg
        className="floating-star absolute top-20 left-10 opacity-10"
        width="120"
        height="120"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C66C49"
        strokeWidth="1"
      >
        <polygon points="12,2 15,10 23,10 17,15 19,23 12,18 5,23 7,15 1,10 9,10" />
      </svg>

      <svg
        className="floating-star absolute top-1/3 right-20 opacity-10"
        width="150"
        height="150"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C66C49"
        strokeWidth="1"
      >
        <polygon points="12,2 15,10 23,10 17,15 19,23 12,18 5,23 7,15 1,10 9,10" />
      </svg>

      <svg
        className="floating-star absolute bottom-20 left-1/4 opacity-10"
        width="100"
        height="100"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C66C49"
        strokeWidth="1"
      >
        <polygon points="12,2 15,10 23,10 17,15 19,23 12,18 5,23 7,15 1,10 9,10" />
      </svg>

      {/* Title */}
      <div className="text-center mb-16 px-6">
        <h2 className="font-display text-5xl md:text-6xl font-bold" style={{ color: '#2D2420' }}>
          What Our Customers Say
        </h2>
        <p className="mt-4 text-lg" style={{ color: '#2D2420', opacity: 0.7 }}>
          Don't just take our word for it
        </p>
      </div>

      {/* 3 Column Shearing Layout - 2 columns on mobile */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {/* Column 1 */}
        <div ref={column1Ref} className="space-y-4 md:space-y-6" style={{ willChange: 'transform' }}>
          {column1.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Column 2 */}
        <div ref={column2Ref} className="space-y-4 md:space-y-6" style={{ willChange: 'transform' }}>
          {column2.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Column 3 - hidden on mobile, reviews distributed to col 1 & 2 */}
        <div ref={column3Ref} className="hidden md:block space-y-4 md:space-y-6" style={{ willChange: 'transform' }}>
          {column3.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewCard = ({ review }) => {
  const [isHovered, setIsHovered] = React.useState(false);
  
  // Cycle through different brownie images from gem folder
  const brownieImages = [
    '/brownie images webp/classic.webp',
    '/brownie images webp/classic_chocolava.webp',
    '/brownie images webp/eggless.webp',
    '/brownie images webp/blondie.webp',
    '/brownie images webp/triplechocolate.webp',
    '/brownie images webp/classic_nuts.webp',
    '/brownie images webp/brookies.webp',
    '/brownie images webp/coffee.webp',
    '/brownie images webp/rosemilk.webp',
    '/brownie images webp/kambu.webp',
    '/brownie images webp/ragi.webp',
    '/brownie images webp/nutelella.webp'
  ];
  
  const imageIndex = review.id % brownieImages.length;
  const brownieImage = brownieImages[imageIndex];

  return (
    <div
      className="relative bg-white shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer rounded-card"
      style={{ 
        border: '1px solid rgba(45, 36, 32, 0.1)',
        height: '320px',
        willChange: 'transform'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Brownie Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={brownieImage}
          alt={review.name}
          className="w-full h-full object-cover transition-all duration-300"
          style={{ 
            opacity: isHovered ? 0.15 : 1,
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            willChange: 'transform, opacity'
          }}
        />
      </div>
      
      {/* Dark overlay on image when not hovered */}
      <div 
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent transition-opacity duration-300"
        style={{ opacity: isHovered ? 0 : 1 }}
      />

      {/* Review Content - Hidden by default, shows on hover */}
      <div 
        className="relative h-full p-6 flex flex-col justify-between transition-all duration-300"
        style={{ 
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
          willChange: 'transform, opacity'
        }}
      >
        {/* Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(review.rating)].map((_, i) => (
            <svg
              key={i}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="#C66C49"
            >
              <polygon points="12,2 15,10 23,10 17,15 19,23 12,18 5,23 7,15 1,10 9,10" />
            </svg>
          ))}
        </div>

        {/* Review Text */}
        <p className="text-base mb-4 leading-relaxed font-medium" style={{ color: '#2D2420' }}>
          "{review.text}"
        </p>

        {/* Author & Date */}
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg" style={{ color: '#2D2420' }}>
            {review.name}
          </span>
          <span className="text-sm" style={{ color: '#2D2420', opacity: 0.6 }}>
            {review.date}
          </span>
        </div>
      </div>
      
      {/* Customer name overlay on image (visible when not hovered) */}
      <div 
        className="absolute bottom-0 left-0 right-0 p-6 transition-all duration-300"
        style={{ 
          opacity: isHovered ? 0 : 1,
          transform: isHovered ? 'translate3d(0, 20px, 0)' : 'translate3d(0, 0, 0)',
          willChange: 'transform, opacity'
        }}
      >
        <p className="text-white font-display text-2xl font-bold drop-shadow-lg">
          {review.name}
        </p>
        <div className="flex gap-1 mt-2">
          {[...Array(review.rating)].map((_, i) => (
            <svg
              key={i}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="#FFD700"
              className="drop-shadow"
            >
              <polygon points="12,2 15,10 23,10 17,15 19,23 12,18 5,23 7,15 1,10 9,10" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
