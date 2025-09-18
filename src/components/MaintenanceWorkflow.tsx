import React, { useState, useEffect } from 'react';
import { ArrowRight, Phone, Brain, UserCheck, Eye, CheckCircle } from 'lucide-react';

const MaintenanceWorkflow = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Resident request",
      description: "Tenant calls about broken HVAC system",
      details: "Maria from Apt 4B calls at 11:30 PM about her air conditioning not working",
      icon: <Phone size={24} className="text-primary" />,
      time: "11:30 PM"
    },
    {
      title: "AI triage",
      description: "System categorizes as urgent HVAC issue",
      details: "AI identifies HVAC emergency based on keywords and resident history, flags as high priority",
      icon: <Brain size={24} className="text-primary" />,
      time: "11:31 PM"
    },
    {
      title: "Vendor assignment",
      description: "Preferred HVAC contractor auto-contacted",
      details: "System routes to ProCool HVAC (preferred vendor) with job details and confirms availability",
      icon: <UserCheck size={24} className="text-primary" />,
      time: "11:32 PM"
    },
    {
      title: "Supervisor oversight",
      description: "Dashboard shows confirmed assignment",
      details: "Supervisor sees real-time update: vendor confirmed for 8 AM next day, no action needed",
      icon: <Eye size={24} className="text-primary" />,
      time: "11:33 PM"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section className="w-full py-16 md:py-24 px-6 md:px-12 bg-gradient-to-br from-primary/5 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Brain size={16} />
            AI-Powered Workflow
          </div>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            See how your backlog shrinks in real time
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Watch the complete maintenance coordination flow: from resident request to vendor assignment to supervisor oversight
          </p>
        </div>

        {/* Workflow Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center gap-6 p-6 rounded-2xl border transition-all duration-500 ${
                activeStep === index
                  ? 'border-primary bg-primary/5 shadow-lg scale-105'
                  : 'border-border bg-background hover:bg-muted/20'
              }`}
            >
              {/* Step Number & Icon */}
              <div className="flex flex-col items-center gap-4 flex-shrink-0">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm transition-colors ${
                  activeStep === index
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {index + 1}
                </div>
                <div className={`p-3 rounded-full transition-colors ${
                  activeStep === index
                    ? 'bg-primary/20 text-primary'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {step.icon}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className={`text-xl font-semibold transition-colors ${
                    activeStep === index ? 'text-primary' : 'text-foreground'
                  }`}>
                    {step.title}
                  </h3>
                  <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded-full">
                    {step.time}
                  </span>
                </div>
                <p className="text-lg text-foreground">
                  {step.description}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.details}
                </p>
              </div>

              {/* Arrow (not on last step) */}
              {index < steps.length - 1 && (
                <div className="flex-shrink-0">
                  <ArrowRight size={24} className={`transition-colors ${
                    activeStep === index ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                </div>
              )}

              {/* Check mark on last step when active */}
              {index === steps.length - 1 && activeStep === index && (
                <div className="flex-shrink-0">
                  <CheckCircle size={24} className="text-green-500" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Result Summary */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border border-green-200/50 dark:border-green-800/50">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-green-600 dark:text-green-400">
              <CheckCircle size={20} />
              <span className="font-semibold">Workflow Complete</span>
            </div>
            <h3 className="text-2xl font-semibold text-foreground">
              Emergency resolved without waking the supervisor
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Maria gets an immediate text confirmation that her HVAC repair is scheduled for 8 AM.
              The supervisor sleeps peacefully, knowing urgent issues are handled automatically.
            </p>
            <div className="flex justify-center gap-8 text-sm text-muted-foreground pt-4">
              <div className="text-center">
                <div className="font-semibold text-green-600">3 minutes</div>
                <div>Total resolution time</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-green-600">0 calls</div>
                <div>To supervisor</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-green-600">1 happy</div>
                <div>Resident</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MaintenanceWorkflow;