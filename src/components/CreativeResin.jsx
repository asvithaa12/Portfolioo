import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, Code2 } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

export default function CreativeResin() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(sectionRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-4 bg-surface overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-widest text-text-secondary mb-4">Beyond Code</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-text-primary mb-6">Creative Corner</h3>
          <p className="text-text-secondary text-lg max-w-xl mx-auto text-balance">
            When I'm not writing code, I love exploring UI design, video editing, and crafting custom resin art pieces.
          </p>
        </div>

        {/* Two cards side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Creative Dev Card */}
          <div className="glass-panel rounded-3xl p-10 flex flex-col gap-6">
            <div className="w-14 h-14 bg-rose/20 rounded-2xl flex items-center justify-center">
              <Code2 className="w-7 h-7 text-rose" />
            </div>
            <div>
              <h4 className="text-2xl font-serif text-text-primary mb-3">Creative Development</h4>
              <p className="text-text-secondary leading-relaxed">
                I love building UIs that feel alive — from animated loaders to interactive galleries. 
                Design and code are my two favorite languages.
              </p>
            </div>
          </div>

          {/* Resin Art Business Card */}
          <div className="glass-panel rounded-3xl p-10 flex flex-col gap-6">
            <div className="w-14 h-14 bg-rose/20 rounded-2xl flex items-center justify-center">
              <Palette className="w-7 h-7 text-rose" />
            </div>
            <div>
              <h4 className="text-2xl font-serif text-text-primary mb-3">Resin Art Business</h4>
              <p className="text-text-secondary leading-relaxed">
                I run a small resin art business — crafting custom keychains, bookmarks, and decorative pieces. 
                Blending creativity and entrepreneurship one pour at a time.
              </p>
            </div>
            <a
              href="https://www.instagram.com/resin_by_asvitha?igsh=MW5sZWoyY2s3b3A1bA=="
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-rose hover:text-text-primary transition-colors duration-300 font-medium mt-auto"
            >
            <FaInstagram className="w-5 h-5" />
              <span>@resin_by_asvitha</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
