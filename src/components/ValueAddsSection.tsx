import React, { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Wrench, UserCheck, MessageCircle, Building2 } from "lucide-react";

const ValueAddsSection = () => {
  const [openFeature, setOpenFeature] = useState<number | null>(null);

  const features = [
    {
      title: "Triage & Prioritization",
      description: "Urgent issues flagged instantly",
      expandedDescription: "AI captures maintenance requests 24/7, automatically categorizes by urgency (HVAC vs. plumbing vs. cosmetic), and flags true emergencies. Supervisors see a priority list instead of chaos, spending time only on exceptions that need human judgment.",
      icon: (
        <Wrench size={24} className="text-primary" />
      )
    },
    {
      title: "Vendor Dispatch",
      description: "Jobs routed & confirmed without phone tag",
      expandedDescription: "Requests automatically routed to preferred vendors with real-time accept/decline tracking. No more calling 3 plumbers to see who's available - the system shows confirmed assignments instantly, eliminating endless back-and-forth communications.",
      icon: (
        <UserCheck size={24} className="text-primary" />
      )
    },
    {
      title: "Resident Updates",
      description: "Automatic status texts, fewer follow-ups",
      expandedDescription: "Residents receive automated status updates ('Vendor confirmed for tomorrow 9 AM') so they don't call back repeatedly. Supervisors get fewer angry voicemails and residents feel heard throughout the entire maintenance process.",
      icon: (
        <MessageCircle size={24} className="text-primary" />
      )
    },
    {
      title: "Reporting Dashboard",
      description: "KPIs supervisors can share with leadership",
      expandedDescription: "Real-time dashboard shows mean time to respond, completion rates, and vendor SLA compliance. Supervisors can hand metrics to leadership in 2 clicks instead of manually compiling ticket counts and resolution times from spreadsheets.",
      icon: (
        <Building2 size={24} className="text-primary" />
      )
    }
  ];

  const toggleFeature = (index: number) => {
    setOpenFeature(openFeature === index ? null : index);
  };

  return (
    <section id="features" className="w-full py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            Maintenance coordination that actually works
          </h2>
          <p className="text-muted-foreground text-lg">
            Turn your maintenance backlog into a streamlined priority system with AI triage and automated vendor dispatch
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Collapsible
              key={index}
              open={openFeature === index}
              onOpenChange={() => toggleFeature(index)}
              className={`rounded-xl border transition-all duration-300 hover:shadow-lg ${
                openFeature === index
                  ? 'border-primary/40 bg-primary/5 shadow-lg'
                  : 'border-border bg-background hover:bg-muted/20'
              }`}
            >
              <CollapsibleTrigger className="w-full text-left p-6 flex flex-col">
                <div className="flex justify-between items-start">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${
                      openFeature === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                <h3 className="text-xl font-semibold tracking-tight mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-6 pb-6 pt-2">
                <div className="pt-3 border-t border-border/50">
                  <p className="text-muted-foreground leading-relaxed">{feature.expandedDescription}</p>
                  <div className="mt-4 flex justify-end">
                    <button className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
                      Learn more →
                    </button>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueAddsSection;