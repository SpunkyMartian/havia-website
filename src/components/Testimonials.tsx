
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "The Havia handles our after-hours calls perfectly. Tenants get immediate responses and our team can actually sleep. Our tenant satisfaction scores increased by 35%.",
      author: "Sarah Martinez",
      position: "Property Manager at Riverside Apartments",
      avatar: "bg-cosmic-light/30"
    },
    {
      quote: "The AI maintenance triage is incredible. It correctly prioritizes urgent requests and routes them to the right vendors automatically. We save 15 hours per week.",
      author: "David Kim",
      position: "Operations Director at Metro Properties",
      avatar: "bg-cosmic-light/20"
    },
    {
      quote: "Managing 500+ units used to require a huge team. With The Havia's AI assistant, we've streamlined everything while improving tenant experience.",
      author: "Jennifer Thompson",
      position: "CEO at Thompson Property Group",
      avatar: "bg-cosmic-light/40"
    }
  ];
  
  return (
    <section className="w-full py-20 px-6 md:px-12 bg-card relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 cosmic-grid opacity-20"></div>
      
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-foreground">
            Trusted by property managers everywhere
          </h2>
          <p className="text-muted-foreground text-lg">
            See how The Havia transforms property management operations for companies of all sizes
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl border border-border bg-background/80 backdrop-blur-sm hover:border-border/60 transition-all duration-300"
            >
              <div className="mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary inline-block mr-1">★</span>
                ))}
              </div>
              <p className="text-lg mb-8 text-foreground/90 italic">"{testimonial.quote}"</p>
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-full ${testimonial.avatar} bg-muted`}></div>
                <div>
                  <h4 className="font-medium text-foreground">{testimonial.author}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
