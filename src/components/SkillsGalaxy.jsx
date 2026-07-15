import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'React', radius: 160, speed: 20, angle: 0 },
  { name: 'Tailwind CSS', radius: 160, speed: 20, angle: 120 },
  { name: 'JavaScript', radius: 160, speed: 20, angle: 240 },
  
  { name: 'HTML', radius: 260, speed: -25, angle: 45 },
  { name: 'CSS', radius: 260, speed: -25, angle: 135 },
  { name: 'Git', radius: 260, speed: -25, angle: 225 },
  { name: 'GitHub', radius: 260, speed: -25, angle: 315 },
  
  { name: 'Python', radius: 360, speed: 35, angle: 30 },
  { name: 'Java', radius: 360, speed: 35, angle: 90 },
  { name: 'OpenCV', radius: 360, speed: 35, angle: 150 },
  { name: 'MediaPipe', radius: 360, speed: 35, angle: 210 },
  { name: 'Canva', radius: 360, speed: 35, angle: 270 },
  { name: 'Figma', radius: 360, speed: 35, angle: 330 },
];

export default function SkillsGalaxy() {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    // Reveal animation when scrolling into view
    gsap.fromTo(containerRef.current, 
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );
  }, []);

  return (
    <section className="py-32 px-4 bg-cream overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <div className="text-center mb-16 z-10">
          <h2 className="text-sm uppercase tracking-widest text-text-secondary mb-4">Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-text-primary">Skills Galaxy</h3>
        </div>

        <div ref={containerRef} className="relative w-full max-w-[800px] aspect-square flex items-center justify-center">
          
          {/* Decorative Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="absolute w-[320px] h-[320px] rounded-full border border-text-secondary border-dashed" />
            <div className="absolute w-[520px] h-[520px] rounded-full border border-text-secondary border-dashed" />
            <div className="absolute w-[720px] h-[720px] rounded-full border border-text-secondary border-dashed" />
          </div>

          {/* Core */}
          <div className="absolute w-24 h-24 bg-rose rounded-full flex items-center justify-center text-cream font-serif shadow-lg z-20">
            Core
          </div>

          {/* Orbital Skills */}
          {skills.map((skill, index) => {
            // Using inline styles for the CSS animation logic 
            // We define an orbit animation in standard css to rotate the container, 
            // and counter-rotate the item to keep it horizontal.
            // For simplicity in React, we can generate a unique style for each.
            
            return (
              <div 
                key={index}
                className="absolute left-1/2 top-1/2 origin-top-left group"
                style={{
                  animation: `orbit ${Math.abs(skill.speed)}s linear infinite ${skill.speed < 0 ? 'reverse' : 'normal'}`,
                  animationPlayState: isHovered ? 'paused' : 'running',
                  animationDelay: `-${(skill.angle / 360) * Math.abs(skill.speed)}s`,
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:scale-110 cursor-default"
                  style={{
                    transform: `translate(${skill.radius}px, 0)`,
                  }}
                >
                  {/* Counter rotation wrapper to keep text upright */}
                  <div
                    className="glass-panel px-4 py-2 rounded-full whitespace-nowrap text-sm text-text-primary font-medium"
                    style={{
                      animation: `counter-orbit ${Math.abs(skill.speed)}s linear infinite ${skill.speed < 0 ? 'reverse' : 'normal'}`,
                      animationPlayState: isHovered ? 'paused' : 'running',
                      animationDelay: `-${(skill.angle / 360) * Math.abs(skill.speed)}s`,
                    }}
                  >
                    {skill.name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes counter-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
      `}} />
    </section>
  );
}
