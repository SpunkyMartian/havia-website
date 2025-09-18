
import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Phone, MessageCircle, Clock, CheckCircle, Users } from 'lucide-react';

const ContactSales = () => {
  return (
    <section id="contact-sales" className="relative w-full py-20 px-6 md:px-12 overflow-hidden bg-background">
      {/* Cosmic particle effect (background dots) */}
      <div className="absolute inset-0 cosmic-grid opacity-30"></div>

      {/* Gradient glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full">
        <div className="w-full h-full opacity-10 bg-primary blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center space-y-6 max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Users size={16} />
            Ready to Transform Your Property Management?
          </div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-foreground">
            Let's discuss your specific needs
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every property portfolio is unique. Schedule a personalized demo with our team to see how Havia can be tailored to your specific requirements.
          </p>
        </div>

        {/* Main CTA Card */}
        <div className="max-w-4xl mx-auto">
          <div className="p-6 md:p-8 rounded-2xl border border-border bg-card/80 backdrop-blur-sm relative overflow-hidden">
            {/* Card background effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-32 translate-x-32"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-6">
                <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">
                  Schedule Your Personal Demo
                </h3>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Join hundreds of property managers who've transformed their operations with AI.
                  Book a 30-minute call to explore how Havia fits your workflow.
                </p>
              </div>

              {/* Features grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4">
                  <div className="h-12 w-12 rounded-full bg-muted/20 flex items-center justify-center mx-auto mb-3">
                    <Calendar size={20} className="text-foreground/70" />
                  </div>
                  <h4 className="font-medium text-foreground mb-1">Personalized Demo</h4>
                  <p className="text-sm text-muted-foreground">See Havia in action with your specific use cases</p>
                </div>
                <div className="text-center p-4">
                  <div className="h-12 w-12 rounded-full bg-muted/20 flex items-center justify-center mx-auto mb-3">
                    <MessageCircle size={20} className="text-foreground/70" />
                  </div>
                  <h4 className="font-medium text-foreground mb-1">Expert Consultation</h4>
                  <p className="text-sm text-muted-foreground">Get insights on optimizing your property management</p>
                </div>
                <div className="text-center p-4">
                  <div className="h-12 w-12 rounded-full bg-muted/20 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle size={20} className="text-foreground/70" />
                  </div>
                  <h4 className="font-medium text-foreground mb-1">Custom Solution</h4>
                  <p className="text-sm text-muted-foreground">Tailored implementation plan for your portfolio</p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <p className="text-lg text-foreground mb-4 font-medium">
                  Schedule a Call with Sales Team
                </p>
                <a
                  href="https://cal.com/aashrith-v/havia-sales"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-4 h-auto font-medium"
                  >
                    <Calendar size={20} className="mr-2" />
                    Schedule
                  </Button>
                </a>
                <p className="text-sm text-muted-foreground mt-3">
                  30-minute call • No commitment required • Free consultation
                </p>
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
              Send us your questions and we'll get back to you within 24 hours
            </p>
            <a href="mailto:sales@thehavia.com" className="text-primary hover:underline font-medium">
              sales@thehavia.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSales;
