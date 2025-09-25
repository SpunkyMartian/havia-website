
import React from 'react';
import Logo from './Logo';
import { ChevronUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full py-16 px-6 md:px-12 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start">
          <div className="space-y-6">
            <Logo />
            <p className="text-muted-foreground max-w-xs">
              AI-powered property management that handles the mundane repetitive tasks so you can focus on your residents.
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"
            aria-label="Back to top"
          >
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
