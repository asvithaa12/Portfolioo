import React from 'react';
import { Mail, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Contact() {
  return (
    <footer id="contact" className="py-32 px-4 bg-cream relative">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-serif text-text-primary mb-6">
          Let's Build Something Amazing Together
        </h2>
        <p className="text-text-secondary text-lg mb-12 max-w-2xl mx-auto">
          Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
          <a href="mailto:hello@example.com" className="px-8 py-4 bg-text-primary text-cream rounded-full hover:bg-rose transition-colors duration-300 w-full sm:w-auto">
            Say Hello
          </a>
          <a href="/resume%20asvitha.pdf" target="_blank" className="px-8 py-4 border border-text-primary text-text-primary rounded-full hover:bg-surface transition-colors duration-300 flex items-center justify-center gap-2 w-full sm:w-auto">
            <Download className="w-4 h-4" /> Resume
          </a>
        </div>

        <div className="flex items-center justify-center gap-6 mb-16">
          <a href="#" className="p-4 bg-surface rounded-full hover:bg-accent transition-colors duration-300 text-text-primary">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/kanaparthi-asvitha-092472375/" target="_blank" rel="noreferrer" className="p-4 bg-surface rounded-full hover:bg-accent transition-colors duration-300 text-text-primary">
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a href="#" className="p-4 bg-surface rounded-full hover:bg-accent transition-colors duration-300 text-text-primary">
            <Mail className="w-5 h-5" />
          </a>
        </div>
        
        <div className="w-full h-px bg-rose opacity-20 mb-8" />
        
        <p className="text-text-secondary italic font-serif">
          Made with curiosity, creativity and coffee.
        </p>
      </div>
    </footer>
  );
}
