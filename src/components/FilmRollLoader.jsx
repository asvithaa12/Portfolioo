import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function FilmRollLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    // Basic GSAP timeline for loader
    const tl = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
      }
    });

    // Animate film strip moving down
    tl.to(stripRef.current, {
      yPercent: -50,
      duration: 2.5,
      ease: "power2.inOut",
    }, 0);

    // Fade in and out text
    tl.fromTo(textRef.current, 
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
      0.5
    )
    .to(textRef.current, { opacity: 0, duration: 0.5 }, 2);

    // Slide whole loader up to reveal Hero
    tl.to(containerRef.current, {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut"
    }, 2.5);

  }, []);

  if (!isLoading && false) return null; // We keep it in DOM but moved out of view for smooth exit

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-cream overflow-hidden"
    >
      {/* Decorative film strip background */}
      <div 
        ref={stripRef}
        className="absolute inset-0 flex flex-col justify-between opacity-10 pointer-events-none"
        style={{ height: '200%' }}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="flex justify-between w-full px-4 py-8">
            <div className="w-8 h-8 border-2 border-text-primary rounded-sm"></div>
            <div className="w-8 h-8 border-2 border-text-primary rounded-sm"></div>
          </div>
        ))}
      </div>

      <h1 
        ref={textRef}
        className="text-2xl md:text-4xl lg:text-5xl font-serif text-text-primary tracking-wide z-10 text-balance text-center px-4"
      >
        Loading Creative Universe...
      </h1>
    </div>
  );
}
