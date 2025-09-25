import React from 'react';
import { Clock, MessageSquare, Users } from 'lucide-react';

const ValueMetrics = () => {
  const metrics = [
    {
      value: "40%",
      label: "faster resolution times",
      description: "AI triage eliminates manual categorization delays",
      icon: <Clock size={32} className="text-primary" />
    },
    {
      value: "60%",
      label: "fewer resident follow-ups",
      description: "Automated status updates keep residents informed",
      icon: <MessageSquare size={32} className="text-primary" />
    },
    {
      value: "2x",
      label: "vendor response rate",
      description: "Smart routing to preferred contractors",
      icon: <Users size={32} className="text-primary" />
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 px-6 md:px-12 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            Results that Matter to Property Managers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proven metrics from property management teams using The Havia's maintenance coordination system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="text-center space-y-4 p-8 rounded-2xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex justify-center mb-4">
                {metric.icon}
              </div>
              <div className="space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-foreground">
                  {metric.value}
                </div>
                <div className="text-xl font-medium text-foreground">
                  {metric.label}
                </div>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  {metric.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueMetrics;