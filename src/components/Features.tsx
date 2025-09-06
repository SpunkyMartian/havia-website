
import React, { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Phone, Wrench, Calendar, MessageCircle, UserCheck, Building2 } from "lucide-react";

const Features = () => {
  const [openFeature, setOpenFeature] = useState<number | null>(null);
  
  const features = [
    {
      title: "After Hours Call Service",
      description: "24/7 AI-powered call handling for tenant inquiries, emergencies, and maintenance requests.",
      expandedDescription: "Never miss a tenant call again. Our AI assistant handles after-hours calls with natural conversation, logs all interactions, and escalates emergencies appropriately. Provide instant responses to common questions while ensuring urgent matters reach the right people immediately.",
      icon: (
        <Phone size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "Maintenance Triage & Coordination",
      description: "Smart maintenance request processing with automatic vendor routing and priority assessment.",
      expandedDescription: "AI automatically categorizes maintenance requests by urgency and type, routes to appropriate vendors, schedules appointments, and tracks progress. Reduce response times and ensure tenant satisfaction with intelligent maintenance coordination.",
      icon: (
        <Wrench size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "Appointment Scheduler",
      description: "Automated scheduling for property showings, inspections, and maintenance appointments.",
      expandedDescription: "Streamline your scheduling with AI that coordinates between tenants, prospects, vendors, and your team. Handle lease renewals, property showings, maintenance visits, and inspections with smart calendar management and automatic confirmations.",
      icon: (
        <Calendar size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "Front Desk Receptionist",
      description: "Virtual receptionist for tenant communications, lease inquiries, and general support.",
      expandedDescription: "Your AI receptionist handles routine tenant communications, answers policy questions, processes service requests, and provides property information. Maintain professional communication 24/7 while freeing up your staff for higher-value tasks.",
      icon: (
        <MessageCircle size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "Virtual Executive Assistant",
      description: "AI assistant for administrative tasks, documentation, and property management workflows.",
      expandedDescription: "Automate routine administrative work including lease documentation, compliance tracking, vendor management, and reporting. Your AI assistant handles data entry, generates reports, and manages workflows so you can focus on strategic decisions.",
      icon: (
        <UserCheck size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "Multi-Property Management",
      description: "Centralized management platform for residential, commercial, and mixed-use properties.",
      expandedDescription: "Manage multiple properties from a single dashboard. Track performance metrics across your portfolio, standardize processes, and maintain consistency in tenant experience. Scale your operations efficiently with unified property management.",
      icon: (
        <Building2 size={24} className="text-cosmic-accent" />
      )
    }
  ];
  
  const toggleFeature = (index: number) => {
    setOpenFeature(openFeature === index ? null : index);
  };
  
  return (
    <section id="features" className="w-full py-12 md:py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            AI-powered property management services
          </h2>
          <p className="text-cosmic-muted text-lg">
            Comprehensive automation tools designed for property managers who want to focus on their residents
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Collapsible
              key={index}
              open={openFeature === index}
              onOpenChange={() => toggleFeature(index)}
              className={`rounded-xl border ${openFeature === index ? 'border-cosmic-light/40' : 'border-cosmic-light/20'} cosmic-gradient transition-all duration-300`}
            >
              <CollapsibleTrigger className="w-full text-left p-6 flex flex-col">
                <div className="flex justify-between items-start">
                  <div className="h-16 w-16 rounded-full bg-cosmic-light/10 flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-cosmic-muted transition-transform duration-200 ${
                      openFeature === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                <h3 className="text-xl font-medium tracking-tighter mb-3">{feature.title}</h3>
                <p className="text-cosmic-muted">{feature.description}</p>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-6 pb-6 pt-2">
                <div className="pt-3 border-t border-cosmic-light/10">
                  <p className="text-cosmic-muted">{feature.expandedDescription}</p>
                  <div className="mt-4 flex justify-end">
                    <button className="text-cosmic-accent hover:text-cosmic-accent/80 text-sm font-medium">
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

export default Features;
