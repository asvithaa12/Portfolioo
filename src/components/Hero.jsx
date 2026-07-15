import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { Mail, FileText, ArrowRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const floatingItems = [
  { id: 1, label: '🎀', top: '15%', left: '10%', size: 'text-4xl', speed: 0.05 },
  { id: 2, label: '🌸', top: '20%', left: '80%', size: 'text-5xl', speed: -0.04 },
  { id: 3, label: '☕', top: '70%', left: '15%', size: 'text-4xl', speed: 0.06 },
  { id: 4, label: '💻', top: '65%', left: '75%', size: 'text-5xl', speed: -0.03 },
  { id: 5, label: '📔', top: '40%', left: '85%', size: 'text-3xl', speed: 0.05 },
  { id: 6, label: '✨', top: '45%', left: '12%', size: 'text-3xl', speed: -0.05 },
];

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to('.floating-item', {
        x: (index, target) => {
          const speed = parseFloat(target.dataset.speed);
          return x * speed * 100;
        },
        y: (index, target) => {
          const speed = parseFloat(target.dataset.speed);
          return y * speed * 100;
        },
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-32 px-4"
      style={{ y, opacity }}
    >
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {floatingItems.map((item) => (
          <div
            key={item.id}
            className={`floating-item absolute ${item.size} drop-shadow-sm opacity-80`}
            style={{ top: item.top, left: item.left }}
            data-speed={item.speed}
          >
            {item.label}
          </div>
        ))}
      </div>

      <div className="z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }} // Wait for loader
          className="text-text-secondary uppercase tracking-[0.2em] text-sm md:text-base mb-6"
        >
          Frontend Developer
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-text-primary mb-8"
        >
          K. ASVITHA
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.2 }}
          className="text-lg md:text-2xl text-text-secondary italic font-serif mb-12"
        >
          Why be boring when you can be amazing.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#projects" className="group flex items-center gap-2 px-8 py-4 bg-text-primary text-cream rounded-full hover:bg-rose transition-colors duration-300">
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <div className="flex items-center gap-3 ml-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-4 bg-surface rounded-full hover:bg-accent transition-colors duration-300 text-text-primary">
              <FaGithub className="w-5 h-5" />
            </a>
            <a href="#" className="p-4 bg-surface rounded-full hover:bg-accent transition-colors duration-300 text-text-primary">
              <FileText className="w-5 h-5" />
            </a>
            <a href="#contact" className="p-4 bg-surface rounded-full hover:bg-accent transition-colors duration-300 text-text-primary">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
