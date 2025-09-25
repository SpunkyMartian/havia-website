import React from 'react';
import { Clock, AlertTriangle, HelpCircle, Users, CheckCircle, ClipboardList, Database, Zap, Heart } from 'lucide-react';

const KPIsSection = () => {
  // Feature flag to control visibility of the "Every Challenge Mapped" section
  const showChallengesSection = false;

  const challenges = [
    {
      title: "Time to Response",
      tagline: "Faster replies, fewer escalations.",
      description: "Slow acknowledgment leaves tenants frustrated and small issues escalating. Delayed responses damage trust, increase costs, and turn manageable repairs into emergencies.",
      aiSolution: ["AI-powered intake tools respond instantly, ensuring 24/7 coverage. Tenants feel acknowledged immediately, reducing frustration and preventing minor issues from escalating.", "Automated workflows route requests faster than human teams, cutting wait times and lowering operational costs while boosting trust in service reliability."],
      icon: <Clock size={24} className="text-primary" />
    },
    {
      title: "Prioritisation & Triage",
      tagline: "Sort the urgent from the noise.",
      description: "Not all problems are equal. Without clear triage, urgent issues compete with minor ones, causing riskier delays, mounting frustration, higher costs, and inefficient use of valuable resources.",
      aiSolution: ["AI sorts and ranks requests using data-driven triage, ensuring urgent issues are flagged first. Safety and costly damages are minimized.", "Smart routing directs tasks to the right people quickly, reducing errors and optimizing resource use across properties at scale."],
      icon: <AlertTriangle size={24} className="text-primary" />
    },
    {
      title: "Self Service Chances",
      tagline: "Empower tenants, reduce calls.",
      description: "Many requests involve simple fixes tenants could resolve themselves. Without guidance, these generate unnecessary work orders, wasting vendor time and driving up costs.",
      aiSolution: ["AI chatbots guide tenants through simple, step-by-step troubleshooting anytime, reducing unnecessary vendor dispatches and cutting costs.", "Automated self-service empowers tenants to solve minor issues faster, freeing staff and vendors for complex tasks that truly require professional attention."],
      icon: <HelpCircle size={24} className="text-primary" />
    },
    {
      title: "Vendor Coordination",
      tagline: "The right vendor, at the right time.",
      description: "Aligning schedules, matching skills, and chasing availability is chaotic. Miscommunication and missed appointments lead to inefficiency, tenant frustration, and repeated coordination headaches.",
      aiSolution: ["AI scheduling matches vendors based on skills, location, and availability, reducing wasted time and improving first-time attendance.", "Automated coordination eliminates back-and-forth emails and calls, lowering administrative costs while guaranteeing faster, more reliable vendor alignment."],
      icon: <Users size={24} className="text-primary" />
    },
    {
      title: "First Time Fix Rate",
      tagline: "Solve it once, solve it right.",
      description: "Technicians often arrive unprepared, missing tools, context, or parts. Repeat visits increase costs, prolong downtime, and erode tenant confidence in overall maintenance reliability.",
      aiSolution: ["AI analyzes request data to predict required tools, parts, and expertise, ensuring technicians arrive fully prepared for the job.", "Data-driven insights improve first-time resolution rates, reducing costly repeat visits and boosting both tenant satisfaction and vendor efficiency."],
      icon: <CheckCircle size={24} className="text-primary" />
    },
    {
      title: "Repair Backlog",
      tagline: "Stop the pileup before it grows.",
      description: "Tasks pile up quickly, overwhelming teams. Unresolved work orders stretch timelines, reduce efficiency, frustrate tenants, and increase operational strain for property managers.",
      aiSolution: ["AI forecasts workloads and identifies bottlenecks, enabling managers to allocate resources proactively before backlogs spiral out of control.", "Automated reminders and smart prioritization reduce delays, keeping maintenance pipelines clear while lowering overall operational costs."],
      icon: <ClipboardList size={24} className="text-primary" />
    },
    {
      title: "Data & Communication Silos",
      tagline: "One story, one source of truth.",
      description: "Updates scatter across emails, texts, and calls. Fragmented communication hides critical context, slows decisions, and makes performance tracking nearly impossible.",
      aiSolution: ["AI platforms centralize all communication—emails, messages, updates—into one accessible system, eliminating fragmentation and ensuring shared visibility.", "Data-driven dashboards track performance in real-time, giving managers actionable insights to make faster, cheaper, and smarter decisions."],
      icon: <Database size={24} className="text-primary" />
    },
    {
      title: "Predictive Maintenance",
      tagline: "Fix tomorrow's problems today.",
      description: "Repairs usually happen after breakdowns. Reactive approaches cost more, cause unexpected downtime, and shorten the lifespan of critical building systems and equipment.",
      aiSolution: ["AI analyzes sensor and usage data to predict failures before they happen, enabling preventative action and reducing emergency calls.", "Predictive tools extend asset lifespans, lower repair costs, and minimize downtime, transforming maintenance from reactive firefighting into proactive care."],
      icon: <Zap size={24} className="text-primary" />
    },
    {
      title: "Customer Satisfaction",
      tagline: "Happy tenants, thriving properties.",
      description: "Poor communication, delays, and recurring issues erode trust quickly. Unhappy tenants lower property ratings, drive turnover, and significantly increase the costs of finding replacements.",
      aiSolution: ["AI ensures faster responses, 24/7 availability, and consistent updates, creating a transparent, reliable experience tenants can trust.", "Data-driven insights highlight service gaps and track satisfaction trends, empowering managers to continuously improve tenant experiences at scale."],
      icon: <Heart size={24} className="text-primary" />
    }
  ];

  // Conditionally render the section based on feature flag
  if (!showChallengesSection) {
    return null;
  }

  return (
    <section id="services" className="relative w-full py-16 md:py-24 px-6 md:px-12 overflow-hidden bg-background">
      {/* Cosmic particle effect (background dots) */}
      <div className="absolute inset-0 cosmic-grid opacity-30"></div>

      {/* Gradient glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full">
        <div className="w-full h-full opacity-10 bg-primary blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            Every Challenge Mapped, Every Solution Designed
          </h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            From response times to satisfaction, we've thought it through.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge, index) => (
            <div
              key={index}
              className="group relative h-auto min-h-[175px] w-full [perspective:1000px]"
            >
              <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front of card */}
                <div className="absolute inset-0 rounded-xl border border-border bg-background p-5 shadow-sm [backface-visibility:hidden]">
                  <div className="h-full flex flex-col">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="flex-shrink-0 p-3 rounded-lg bg-muted">
                        {challenge.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base text-foreground mb-1">
                          {challenge.title}
                        </h3>
                        <p className="text-muted-foreground text-sm font-medium">
                          {challenge.tagline}
                        </p>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-xs leading-normal">
                        {challenge.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 rounded-xl border border-border bg-foreground p-5 shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div className="h-full flex flex-col justify-center">
                    <ul className="text-background/90 text-xs leading-relaxed space-y-2">
                      {challenge.aiSolution.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-background/60 text-xs mt-1">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KPIsSection;