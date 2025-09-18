import React from 'react';
import { AlertTriangle, Phone, MessageCircleX, Clock, BarChart } from 'lucide-react';

const SupervisorPainPoints = () => {
  const painPoints = [
    {
      title: "Backlog headaches",
      description: "Too many tickets, no clear priority, and pressure from both residents and upper management.",
      icon: <AlertTriangle size={24} className="text-destructive" />
    },
    {
      title: "Chasing vendors",
      description: "Time wasted calling or texting contractors just to confirm who's coming when.",
      icon: <Phone size={24} className="text-destructive" />
    },
    {
      title: "Unhappy residents",
      description: "Long response times lead to bad reviews, renewal risks, and angry calls.",
      icon: <MessageCircleX size={24} className="text-destructive" />
    },
    {
      title: "Night and weekend stress",
      description: "Emergencies at 2 AM that either get missed or eat into on-call staff's sanity.",
      icon: <Clock size={24} className="text-destructive" />
    },
    {
      title: "Reporting gaps",
      description: "Leadership asking \"what's our average resolution time?\" while supervisors dig through spreadsheets.",
      icon: <BarChart size={24} className="text-destructive" />
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            What supervisors actually worry about
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The daily maintenance coordination challenges that keep property management supervisors up at night
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-destructive/20 bg-destructive/5 hover:bg-destructive/10 transition-colors duration-200"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2 rounded-lg bg-destructive/10">
                  {point.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium text-lg text-foreground">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupervisorPainPoints;