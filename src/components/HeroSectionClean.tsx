import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Loader } from 'lucide-react';

const HeroSectionClean = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleStartForFreeClick = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSffbrpEIgngYFBmKMrQmRWYlpCb4WvboDfxSJXQ-PjJbXvWjw/viewform?usp=header', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative w-full py-30 md:py-44 px-8 md:px-16 flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Cosmic particle effect (background dots) */}
      <div className="absolute inset-0 cosmic-grid opacity-30"></div>

      {/* Gradient glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full">
        <div className="w-full h-full opacity-10 bg-primary blur-[120px]"></div>
      </div>

      <div className={`relative z-10 max-w-5xl text-center space-y-12 transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="flex justify-center">
          <a
            href="https://www.joinef.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full bg-muted text-primary hover:bg-muted hover:text-primary active:bg-muted active:text-primary focus:bg-muted focus:text-primary pointer-events-auto">
              <span className="flex h-2 w-2 rounded-full bg-primary"></span>
              Backed by Entrepreneurs First
            </Button>
          </a>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tighter text-balance text-foreground leading-tight">
          Streamline Maintenance and Reduce Response Times
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
          24/7 AI triage and vendor coordination that reduces costs, keeps residents updated, cuts after-hours emergencies in half.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center pt-12 items-center">
          <Button
            onClick={handleStartForFreeClick}
            className="bg-primary text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground text-lg h-14 px-10 transition-all duration-200 font-medium"
          >
            Join waitlist
          </Button>
          <a
            href="https://cal.com/aashrith-v/havia-demo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="border-border text-foreground hover:bg-accent hover:text-accent-foreground text-lg h-14 px-10 transition-all duration-200 font-medium">
              Book a demo
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionClean;