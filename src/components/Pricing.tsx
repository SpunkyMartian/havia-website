
import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Phone, MessageCircle, Clock, CheckCircle, Users } from 'lucide-react';

const ContactSales = () => {
  return (
    <section id="contact-sales" className="w-full py-16 md:py-24 px-6 md:px-12 bg-gradient-to-br from-primary/5 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-foreground">
            Let's discuss your specific needs
          </h2>
        </div>

        {/* Main CTA Card */}
        <div className="max-w-4xl mx-auto">
          <div className="p-6 md:p-8 rounded-2xl border border-border bg-card/80 backdrop-blur-sm relative overflow-hidden">
            {/* Card background effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-32 translate-x-32"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-6">
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Every property portfolio is unique. Schedule a personalized demo with our team to see how The Havia can be tailored to your specific requirements.
                </p>
              </div>


              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button
                  onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSffbrpEIgngYFBmKMrQmRWYlpCb4WvboDfxSJXQ-PjJbXvWjw/viewform?usp=header', '_blank', 'noopener,noreferrer')}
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
          </div>
        </div>

        {/* Additional contact options */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm text-center">
            <Phone size={24} className="mx-auto mb-3 text-foreground/70" />
            <h4 className="font-medium text-foreground mb-2">Prefer to Call?</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Speak directly with our property management specialists
            </p>
            <p className="text-foreground font-medium">+1 478 818 6426</p>
          </div>
          
          <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm text-center">
            <MessageCircle size={24} className="mx-auto mb-3 text-foreground/70" />
            <h4 className="font-medium text-foreground mb-2">Have Questions?</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Reach us, we'll get back to you within 24 hours
            </p>
            <a href="mailto:anvith@thehavia.com" className="text-primary hover:underline font-medium">
              anvith@thehavia.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSales;
