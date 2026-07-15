import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "BlossomBoard",
    description: "Mood-based productivity application. Built around the philosophy that productivity should feel engaging rather than clinical. Features a Cute Theme and Professional Theme.",
    tech: ["React", "Tailwind CSS", "GSAP"],
    github: "https://github.com/asvithaa12/Blossom-Board.git",
    live: "https://blossom-board--asuvitha.replit.app/",
    image: "/blossom.png"
  },
  {
    title: "Barbie Dreamhouse Photobooth",
    description: "Interactive scrapbook-inspired photobooth featuring film strips, vintage aesthetics, cute stickers, and an interactive UI.",
    tech: ["React", "HTMLCanvas", "CSS"],
    github: "https://github.com/asvithaa12/y2k-photobooth.git",
    live: "https://y2k-photobooth-two.vercel.app/",
    image: "/photobooth.png"
  },
  {
    title: "Air Canvas",
    description: "Hand gesture drawing application using computer vision.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    github: "https://github.com/asvithaa12/handgestures",
    live: "#",
    image: "/aircanvas.png"
  },
  {
    title: "Wedding Invitation",
    description: "Elegant digital wedding invitation experience with smooth animations and premium design.",
    tech: ["HTML", "CSS", "JS", "GSAP"],
    github: "https://github.com/asvithaa12/wedding-invitation-site.git",
    live: "https://wedding-invitation-site-one.vercel.app/",
    image: "/wedding.png"
  }
];

export default function FeaturedProjects() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          }
        }
      );
    });
  }, []);

  return (
    <section id="projects" className="py-32 px-4 bg-surface" ref={containerRef}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-sm uppercase tracking-widest text-text-secondary mb-4">Selected Work</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-text-primary">Featured Projects</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <div 
              key={index} 
              ref={el => cardsRef.current[index] = el}
              className="group relative flex flex-col rounded-2xl overflow-hidden bg-cream shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h4 className="text-2xl font-serif text-text-primary mb-3">{project.title}</h4>
                <p className="text-text-secondary mb-6 flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs px-3 py-1 bg-surface text-text-secondary rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto">
                  <a href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-rose transition-colors">
                    <FaGithub className="w-4 h-4" /> Code
                  </a>
                  <a href={project.live} className="flex items-center gap-2 text-sm font-medium hover:text-rose transition-colors">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
