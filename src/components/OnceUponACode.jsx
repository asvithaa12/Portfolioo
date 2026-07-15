import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const storyItems = [
  {
    title: "The Beginning",
    description: "First Year CSE student at Anurag University with a deep passion for frontend development.",
    year: "2025"
  },
  {
    title: "The Spark",
    description: "Discovered a love for combining creativity with technology to build engaging digital experiences.",
    year: "2025"
  },
  {
    title: "The Journey",
    description: "Continuous learner growing through hackathons, personal projects, and design explorations.",
    year: "2026"
  },
  {
    title: "The Philosophy",
    description: "Software shouldn't just work—it should create memorable, beautiful experiences.",
    year: "Now"
  }
];

export default function OnceUponACode() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    // Animate the vertical line drawing down
    gsap.fromTo(lineRef.current,
      { scaleY: 0, transformOrigin: "top center" },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 1,
        }
      }
    );

    // Animate each item
    itemsRef.current.forEach((item, index) => {
      gsap.fromTo(item,
        { opacity: 0, y: 50, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
          }
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-4 bg-surface relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-sm uppercase tracking-widest text-text-secondary mb-4">About Me</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-text-primary">Once Upon A Code</h3>
        </div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-rose opacity-30 transform md:-translate-x-1/2">
            <div ref={lineRef} className="absolute inset-0 bg-rose origin-top" />
          </div>

          <div className="space-y-24">
            {storyItems.map((item, index) => (
              <div 
                key={index}
                ref={el => itemsRef.current[index] = el}
                className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-cream border-2 border-rose transform -translate-x-1/2 mt-1.5 md:mt-0 md:top-1/2 md:-translate-y-1/2 z-10" />

                {/* Content */}
                <div className={`pl-12 md:pl-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                  <span className="text-rose font-serif text-lg italic mb-2 block">{item.year}</span>
                  <h4 className="text-2xl font-serif text-text-primary mb-3">{item.title}</h4>
                  <p className="text-text-secondary leading-relaxed text-balance">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
