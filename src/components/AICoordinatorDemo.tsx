import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Phone,
  MessageCircle,
  Mail,
  Smartphone,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Wrench,
  Camera,
  FileText,
  Database,
  DollarSign,
  Calendar,
  MapPin,
  Star,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';

const AICoordinatorDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const slideInterval = 4000; // 4 seconds per slide

  // Demo slides representing the 8 capabilities
  const demoSlides = [
    {
      id: 1,
      title: "Multi-Channel Information Collection",
      description: "AI receives and processes maintenance requests from any communication channel - SMS, app, email, or phone calls.",
      keyPoints: ["24/7 availability", "Instant response", "All channels unified"],
      icon: <MessageCircle className="h-6 w-6" />,
      color: "bg-blue-500",
      content: "phone-text"
    },
    {
      id: 2,
      title: "Proactive Self-Service",
      description: "AI guides residents through intelligent troubleshooting to resolve simple issues instantly without vendor dispatch.",
      keyPoints: ["67% issues self-resolved", "Instant guidance", "Cost savings"],
      icon: <CheckCircle className="h-6 w-6" />,
      color: "bg-green-500",
      content: "self-service"
    },
    {
      id: 3,
      title: "Smart Prioritization & Work Orders",
      description: "AI automatically classifies issues by urgency, creates detailed work orders, and predicts costs and timelines.",
      keyPoints: ["Priority classification", "Auto work orders", "Cost prediction"],
      icon: <AlertTriangle className="h-6 w-6" />,
      color: "bg-red-500",
      content: "work-order"
    },
    {
      id: 4,
      title: "Intelligent Vendor Selection",
      description: "AI contacts multiple vendors simultaneously and selects the best match based on availability, rating, and cost.",
      keyPoints: ["Multi-vendor outreach", "Instant selection", "Best match logic"],
      icon: <Phone className="h-6 w-6" />,
      color: "bg-orange-500",
      content: "vendor-selection"
    },
    {
      id: 5,
      title: "Seamless Appointment Scheduling",
      description: "AI coordinates between residents and vendors to schedule appointments with automatic confirmations and updates.",
      keyPoints: ["Auto scheduling", "All parties notified", "Confirmation tracking"],
      icon: <Calendar className="h-6 w-6" />,
      color: "bg-purple-500",
      content: "scheduling"
    },
    {
      id: 6,
      title: "Job Completion Verification",
      description: "AI collects before/after photos, completion reports, and resident feedback to verify work quality.",
      keyPoints: ["Photo evidence", "Quality verification", "Resident approval"],
      icon: <Camera className="h-6 w-6" />,
      color: "bg-indigo-500",
      content: "evidence"
    },
    {
      id: 7,
      title: "Automated Invoice Processing",
      description: "AI generates invoices, validates costs, handles approvals, and processes payments automatically.",
      keyPoints: ["Auto invoice generation", "Cost validation", "Payment processing"],
      icon: <DollarSign className="h-6 w-6" />,
      color: "bg-emerald-500",
      content: "invoice"
    },
    {
      id: 8,
      title: "Complete System Integration",
      description: "AI logs everything to your systems, provides analytics, and maintains complete audit trails for compliance.",
      keyPoints: ["Full audit trail", "Real-time analytics", "System integration"],
      icon: <Database className="h-6 w-6" />,
      color: "bg-gray-500",
      content: "logging"
    }
  ];

  // Auto-play functionality with smooth progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    let progressInterval: NodeJS.Timeout;

    if (autoPlay && isPlaying && !isHovered) {
      // Reset progress when starting a new slide
      setProgress(0);

      // Update progress bar smoothly
      progressInterval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + (100 / (slideInterval / 50)); // Update every 50ms
          if (newProgress >= 100) {
            return 100;
          }
          return newProgress;
        });
      }, 50);

      // Move to next slide
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          const nextStep = (prev + 1) % demoSlides.length;
          setProgress(0); // Reset progress for new slide
          return nextStep;
        });
      }, slideInterval);
    } else {
      // Pause progress when hovered or not playing
      setProgress((prev) => prev);
    }

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [autoPlay, isPlaying, isHovered, demoSlides.length, currentStep]);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const progressWidth = rect.width;
    const clickedProgress = (clickX / progressWidth) * 100;

    // Calculate which slide this corresponds to
    const slideWidth = 100 / demoSlides.length;
    const targetSlide = Math.floor(clickedProgress / slideWidth);

    setCurrentStep(Math.min(targetSlide, demoSlides.length - 1));
    setProgress(clickedProgress % slideWidth === 0 ? 0 : (clickedProgress % slideWidth) * (100 / slideWidth));
    setIsPlaying(true);
    setAutoPlay(true);
  };

  const togglePlayPause = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      setAutoPlay(true);
    } else {
      setIsPlaying(false);
      setAutoPlay(false);
    }
  };

  const goToPrevious = () => {
    setCurrentStep((prev) => (prev - 1 + demoSlides.length) % demoSlides.length);
    setIsPlaying(false);
    setAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentStep((prev) => (prev + 1) % demoSlides.length);
    setIsPlaying(false);
    setAutoPlay(false);
  };

  const renderSlideContent = () => {
    const slide = demoSlides[currentStep];

    switch (slide.content) {
      case "phone-text":
        return (
          <div className="w-full max-w-sm mx-auto space-y-4">
            {/* Phone Interface - Redesigned */}
            <div className="bg-foreground rounded-2xl p-3 mx-auto w-72">
              <div className="bg-background rounded-xl p-3 h-80">
                {/* Phone Header */}
                <div className="flex justify-between items-center mb-3 text-xs">
                  <span className="text-muted-foreground">9:41 AM</span>
                  <span className="text-foreground font-medium">Messages</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-1.5 bg-foreground rounded-full"></div>
                    <div className="w-1 h-1.5 bg-muted rounded-full"></div>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-2 overflow-y-auto h-64">
                  <div className="text-center text-muted-foreground text-xs">Today 9:30 AM</div>

                  {/* Resident message */}
                  <div className="flex justify-start">
                    <div className="bg-muted p-2 rounded-lg rounded-bl-sm max-w-[200px]">
                      <div className="text-xs font-medium text-foreground mb-1">Resident</div>
                      <p className="text-foreground text-xs">Emergency! Kitchen sink overflowing!</p>
                      <div className="text-xs text-muted-foreground mt-1">9:30 AM</div>
                    </div>
                  </div>

                  {/* AI Response */}
                  <div className="flex justify-end">
                    <div className="bg-primary p-2 rounded-lg rounded-br-sm max-w-[200px]">
                      <div className="text-xs font-medium text-primary-foreground mb-1">Havia AI</div>
                      <p className="text-primary-foreground text-xs">URGENT: Dispatching plumber now. Turn off water main valve.</p>
                      <div className="text-xs text-primary-foreground/70 mt-1">9:31 AM</div>
                    </div>
                  </div>

                  {/* Status indicator */}
                  <div className="flex justify-center">
                    <div className="bg-primary/10 px-2 py-1 rounded-full">
                      <span className="text-xs text-primary">Logged as Priority #1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Multi-channel indicators */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center space-x-2 bg-muted/30 p-2 rounded-lg">
                <Smartphone className="h-3 w-3 text-foreground" />
                <span className="text-xs text-foreground">App</span>
              </div>
              <div className="flex items-center space-x-2 bg-muted/30 p-2 rounded-lg">
                <MessageCircle className="h-3 w-3 text-foreground" />
                <span className="text-xs text-foreground">SMS</span>
              </div>
              <div className="flex items-center space-x-2 bg-muted/30 p-2 rounded-lg">
                <Phone className="h-3 w-3 text-foreground" />
                <span className="text-xs text-foreground">Call</span>
              </div>
              <div className="flex items-center space-x-2 bg-muted/30 p-2 rounded-lg">
                <Mail className="h-3 w-3 text-foreground" />
                <span className="text-xs text-foreground">Email</span>
              </div>
            </div>
          </div>
        );

      case "self-service":
        return (
          <div className="w-full max-w-sm mx-auto">
            {/* Self-service chat interface */}
            <div className="bg-background border border-border rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-border">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <CheckCircle className="h-3 w-3 text-primary-foreground" />
                </div>
                <span className="font-medium text-sm">AI Assistant</span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Self-Service</span>
              </div>

              <div className="space-y-3">
                <div className="bg-muted/30 p-3 rounded-lg">
                  <p className="text-xs font-medium">Let me help you try a quick fix first:</p>
                </div>

                <div className="space-y-2">
                  <div className="bg-background border border-border p-3 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <div className="w-4 h-4 bg-foreground rounded-full flex items-center justify-center text-xs text-background font-bold mt-0.5">1</div>
                      <div>
                        <p className="text-xs font-medium">Turn off water main valve</p>
                        <p className="text-xs text-muted-foreground">Under kitchen sink or basement</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-background border border-border p-3 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <div className="w-4 h-4 bg-foreground rounded-full flex items-center justify-center text-xs text-background font-bold mt-0.5">2</div>
                      <div>
                        <p className="text-xs font-medium">Check disposal/drain</p>
                        <p className="text-xs text-muted-foreground">Water backing up from disposal?</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 bg-primary text-primary-foreground text-xs py-2 px-3 rounded-md">Fixed it!</button>
                  <button className="flex-1 bg-background border border-border text-foreground text-xs py-2 px-3 rounded-md">Still need help</button>
                </div>

                <div className="text-center text-xs text-muted-foreground mt-2">
                  67% resolved with self-service
                </div>
              </div>
            </div>
          </div>
        );

      case "work-order":
        return (
          <div className="w-full max-w-sm mx-auto space-y-3">
            {/* Work Order Creation */}
            <div className="bg-background border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">WO #001247</h3>
                <div className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                  URGENT
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Priority:</span>
                  <span className="font-medium text-primary">P1 - Emergency</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium">Plumbing</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-medium">Apt 204</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Est. Cost:</span>
                  <span className="font-medium">$150-300</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">SLA:</span>
                  <span className="font-medium text-primary">2 hours</span>
                </div>
              </div>

              <div className="mt-3 p-2 bg-muted/30 rounded-lg">
                <p className="text-xs font-medium mb-1">Issue:</p>
                <p className="text-xs text-muted-foreground">Kitchen sink overflowing, water damage risk. Requires immediate intervention.</p>
              </div>

              <div className="mt-3 text-center text-xs text-muted-foreground">
                <span>Auto-generated in 0.3s</span>
              </div>
            </div>

            {/* AI Analysis */}
            <div className="bg-primary/10 p-3 rounded-lg">
              <p className="text-xs font-medium mb-1">AI Analysis:</p>
              <p className="text-xs text-muted-foreground">Keywords triggered P1 classification. 94% similar issues need professional service.</p>
            </div>
          </div>
        );

      case "vendor-selection":
        return (
          <div className="w-full max-w-sm mx-auto space-y-3">
            {/* Vendor Selection Process */}
            <div className="bg-background border border-border rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Phone className="h-4 w-4 text-primary" />
                <h3 className="font-medium text-sm">Vendor Selection</h3>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Live</span>
              </div>

              <div className="space-y-2">
                {/* Vendor 1 - Selected */}
                <div className="p-2 border border-primary/20 bg-primary/5 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="h-3 w-3 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-xs">Mike's Plumbing</p>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Star className="h-2 w-2 fill-primary text-primary" />
                          <span>4.8</span>
                          <span>•</span>
                          <span>0.8mi</span>
                          <span>•</span>
                          <span>Available</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-medium text-primary">SELECTED</div>
                      <div className="text-xs text-muted-foreground">$180</div>
                    </div>
                  </div>
                </div>

                {/* Vendor 2 - No Response */}
                <div className="p-2 border border-border rounded-lg opacity-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                        <User className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-xs">Quick Fix Co.</p>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Star className="h-2 w-2 fill-muted-foreground text-muted-foreground" />
                          <span>4.3</span>
                          <span>•</span>
                          <span>2.1mi</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">No response</div>
                      <div className="text-xs text-muted-foreground">$250</div>
                    </div>
                  </div>
                </div>

                {/* Vendor 3 - Declined */}
                <div className="p-2 border border-border rounded-lg opacity-30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                        <User className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-xs">Pro Drain Services</p>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Star className="h-2 w-2 fill-muted-foreground text-muted-foreground" />
                          <span>4.6</span>
                          <span>•</span>
                          <span>3.7mi</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Declined</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Selection reasoning */}
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-3 w-3 text-primary mt-0.5" />
                <div>
                  <p className="text-xs font-medium">Best Match Selected</p>
                  <p className="text-xs text-muted-foreground">Immediate availability, proximity & competitive pricing</p>
                </div>
              </div>
            </div>

            {/* Communication Summary */}
            <div className="text-center text-xs text-muted-foreground">
              3 calls • 2 SMS • 47 seconds
            </div>
          </div>
        );

      case "scheduling":
        return (
          <div className="w-full max-w-sm mx-auto space-y-3">
            {/* Communication Overview */}
            <div className="bg-background border border-border rounded-xl p-3">
              <div className="flex items-center space-x-2 mb-3">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="font-medium text-sm">Coordinating Schedule</span>
              </div>

              <div className="space-y-2">
                {/* Vendor Call */}
                <div className="bg-muted/30 p-2 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <Phone className="h-3 w-3 text-primary" />
                    <span className="text-xs font-medium">Mike (Vendor)</span>
                    <span className="text-xs bg-primary/10 text-primary px-1 py-0.5 rounded">Live</span>
                  </div>
                  <p className="text-xs text-muted-foreground">"I can be there in 20 minutes with emergency tools"</p>
                </div>

                {/* Resident SMS */}
                <div className="bg-muted/30 p-2 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <MessageCircle className="h-3 w-3 text-primary" />
                    <span className="text-xs font-medium">Sarah (Resident)</span>
                    <span className="text-xs bg-primary/10 text-primary px-1 py-0.5 rounded">SMS</span>
                  </div>
                  <p className="text-xs text-muted-foreground">"Great! Water is turned off. Thank you!"</p>
                </div>
              </div>
            </div>

            {/* Appointment Confirmation */}
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-3">
              <div className="flex items-center space-x-2 mb-3">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span className="font-medium text-sm">Appointment Confirmed</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span className="font-medium">Today, 10:10 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vendor:</span>
                  <span className="font-medium">Mike's Plumbing</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Estimate:</span>
                  <span className="font-medium">$180 + parts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ETA:</span>
                  <span className="font-medium text-primary">20 minutes</span>
                </div>
              </div>

              <div className="mt-3 text-center text-xs text-muted-foreground">
                Scheduled in 2.1 minutes • All parties notified
              </div>
            </div>
          </div>
        );

      case "evidence":
        return (
          <div className="w-full max-w-sm mx-auto space-y-3">
            {/* Evidence Collection */}
            <div className="bg-background border border-border rounded-xl p-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">Job Evidence</h3>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Verified ✓</span>
              </div>

              {/* Before/After Photos */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div>
                  <p className="text-xs font-medium mb-1">Before</p>
                  <div className="aspect-square bg-muted/30 rounded-lg flex items-center justify-center border border-border">
                    <div className="text-center">
                      <Camera className="h-4 w-4 text-muted-foreground mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Overflowing</p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium mb-1">After</p>
                  <div className="aspect-square bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                    <div className="text-center">
                      <CheckCircle className="h-4 w-4 text-primary mx-auto mb-1" />
                      <p className="text-xs text-primary">Fixed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vendor Report Summary */}
              <div className="bg-muted/30 rounded-lg p-2 mb-3">
                <div className="flex items-start space-x-2 mb-2">
                  <FileText className="h-3 w-3 text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-xs">Mike's Report</p>
                    <p className="text-xs text-muted-foreground">11:45 AM</p>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Issue:</span>
                    <span className="font-medium">Grease blockage</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Solution:</span>
                    <span className="font-medium">Power snake</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="font-medium">45 minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Parts:</span>
                    <span className="font-medium">$12</span>
                  </div>
                </div>
              </div>

              {/* Resident Confirmation */}
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-2">
                <div className="flex items-start space-x-2">
                  <User className="h-3 w-3 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-xs">Sarah's Review</p>
                    <p className="text-xs text-muted-foreground">"Perfect work! Very satisfied!" 5 stars</p>
                    <p className="text-xs text-muted-foreground mt-1">11:50 AM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Verification */}
            <div className="bg-primary/10 p-2 rounded-lg">
              <p className="text-xs font-medium mb-1">AI Verification Complete</p>
              <p className="text-xs text-muted-foreground">Photos • Report • Approval • Timesheet</p>
            </div>
          </div>
        );

      case "invoice":
        return (
          <div className="w-full max-w-sm mx-auto space-y-3">
            {/* Invoice Generation */}
            <div className="bg-background border border-border rounded-xl p-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold">Invoice #001247</h3>
                  <p className="text-xs text-muted-foreground">March 15, 2024</p>
                </div>
                <div className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  Auto-Generated
                </div>
              </div>

              {/* Line Items */}
              <div className="space-y-2 text-xs mb-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Emergency Drain Clearing</span>
                  <span className="font-medium">$180.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Drain Chemical</span>
                  <span className="font-medium">$12.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Emergency Fee</span>
                  <span className="font-medium">$25.00</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">$217.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (8.5%)</span>
                  <span className="font-medium">$18.45</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary">$235.45</span>
                </div>
              </div>

              {/* Status */}
              <div className="space-y-2">
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-2">
                  <div className="flex items-center space-x-2 mb-1">
                    <CheckCircle className="h-3 w-3 text-primary" />
                    <span className="font-medium text-xs">Auto-Approved</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Within budget limit ($300)</p>
                </div>

                <div className="bg-muted/30 rounded-lg p-2">
                  <div className="flex items-center space-x-2 mb-1">
                    <DollarSign className="h-3 w-3 text-foreground" />
                    <span className="font-medium text-xs">Payment Scheduled</span>
                  </div>
                  <p className="text-xs text-muted-foreground">ACH payment: 3/20/2024</p>
                </div>
              </div>
            </div>

            {/* AI Processing Summary */}
            <div className="bg-primary/10 p-2 rounded-lg">
              <p className="text-xs font-medium mb-1">Automated Processing</p>
              <p className="text-xs text-muted-foreground">Validated • Approved • Scheduled • Notified</p>
            </div>
          </div>
        );

      case "logging":
        return (
          <div className="w-full max-w-sm mx-auto space-y-3">
            {/* System of Record Dashboard */}
            <div className="bg-background border border-border rounded-xl p-3">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">System Audit Trail</h3>
                <div className="flex items-center space-x-1">
                  <Database className="h-3 w-3 text-primary" />
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Live</span>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-2 text-xs">
                <div className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                    <MessageCircle className="h-2 w-2 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Request Received</p>
                      <span className="text-muted-foreground">9:30:15</span>
                    </div>
                    <p className="text-muted-foreground">SMS from Sarah • Apt 204</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                    <CheckCircle className="h-2 w-2 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Self-Service Tried</p>
                      <span className="text-muted-foreground">9:30:45</span>
                    </div>
                    <p className="text-muted-foreground">Escalated to professional</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                    <AlertTriangle className="h-2 w-2 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Work Order Created</p>
                      <span className="text-muted-foreground">9:31:12</span>
                    </div>
                    <p className="text-muted-foreground">WO-001247 • P1 Emergency</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                    <Phone className="h-2 w-2 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Vendor Selected</p>
                      <span className="text-muted-foreground">9:32:00</span>
                    </div>
                    <p className="text-muted-foreground">Mike's Plumbing • 47 seconds</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                    <Calendar className="h-2 w-2 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Appointment Set</p>
                      <span className="text-muted-foreground">9:52:30</span>
                    </div>
                    <p className="text-muted-foreground">ETA: 10:10 AM • All notified</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                    <Wrench className="h-2 w-2 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Job Completed</p>
                      <span className="text-muted-foreground">11:45:00</span>
                    </div>
                    <p className="text-muted-foreground">Photos • Report • 5★ rating</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <div className="w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                    <DollarSign className="h-2 w-2 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Invoice Processed</p>
                      <span className="text-muted-foreground">11:46:00</span>
                    </div>
                    <p className="text-muted-foreground">$235.45 • Auto-approved</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics Summary */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-muted/30 p-2 rounded-lg text-center">
                <div className="font-semibold text-primary">2h 15m</div>
                <div className="text-muted-foreground">Resolution</div>
              </div>
              <div className="bg-muted/30 p-2 rounded-lg text-center">
                <div className="font-semibold text-primary">$235.45</div>
                <div className="text-muted-foreground">Total Cost</div>
              </div>
              <div className="bg-muted/30 p-2 rounded-lg text-center">
                <div className="font-semibold text-primary">5.0★</div>
                <div className="text-muted-foreground">Satisfaction</div>
              </div>
              <div className="bg-muted/30 p-2 rounded-lg text-center">
                <div className="font-semibold text-primary">100%</div>
                <div className="text-muted-foreground">SLA</div>
              </div>
            </div>

            {/* Integration Summary */}
            <div className="bg-primary/10 p-2 rounded-lg">
              <p className="text-xs font-medium mb-1">Complete Integration</p>
              <p className="text-xs text-muted-foreground">Property System • Financial • Vendor Portal • Analytics</p>
            </div>
          </div>
        );

      default:
        return <div>Step content not found</div>;
    }
  };

  return (
    <section className="relative w-full py-16 md:py-24 px-6 md:px-12 overflow-hidden bg-background">
      {/* Cosmic particle effect */}
      <div className="absolute inset-0 cosmic-grid opacity-30"></div>

      {/* Gradient glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full">
        <div className="w-full h-full opacity-10 bg-primary blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            AI Maintenance Coordinator Demo
          </h2>
        </div>

        {/* Slideshow Container with External Navigation */}
        <div className="relative flex items-center justify-center">
          {/* Left Navigation Arrow - OUTSIDE the tile */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 w-14 h-14 rounded-full bg-background/90 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-background hover:scale-110 transition-all duration-200 shadow-lg"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-7 w-7 text-foreground" />
          </button>

          {/* Right Navigation Arrow - OUTSIDE the tile */}
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 w-14 h-14 rounded-full bg-background/90 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-background hover:scale-110 transition-all duration-200 shadow-lg"
            aria-label="Next slide"
          >
            <ChevronRight className="h-7 w-7 text-foreground" />
          </button>

          {/* Main Slide Container - FIXED SIZE */}
          <div
            className="cosmic-glow relative rounded-xl overflow-hidden border border-border backdrop-blur-sm bg-card/80 shadow-lg w-full max-w-5xl transition-all duration-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Slide Content - FIXED HEIGHT for consistent sizing */}
            <div className="grid grid-cols-1 lg:grid-cols-2 h-[650px] transition-all duration-500 ease-in-out">
              {/* Left Side - Text Content - FIXED SIZE */}
              <div className="p-8 lg:p-10 flex flex-col justify-center bg-background/50 backdrop-blur-sm">
                <div className="space-y-6 max-w-md">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center bg-foreground text-background flex-shrink-0">
                      {demoSlides[currentStep].icon}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Step {currentStep + 1} of {demoSlides.length}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl lg:text-3xl font-semibold text-foreground mb-4 leading-tight">
                      {demoSlides[currentStep].title}
                    </h3>
                    <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                      {demoSlides[currentStep].description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {demoSlides[currentStep].keyPoints.map((point, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground text-sm lg:text-base">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side - Interactive Visual Demo - FIXED SIZE */}
              <div className="p-6 lg:p-8 flex items-center justify-center bg-card/30 backdrop-blur-sm overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-full h-full max-w-lg max-h-[500px] flex items-center justify-center">
                    {renderSlideContent()}
                  </div>
                </div>
              </div>
            </div>

            {/* YouTube-style Progress Bar */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4">
              <div
                className="relative h-1 bg-muted/50 rounded-full cursor-pointer hover:h-1.5 transition-all duration-200"
                onClick={handleProgressClick}
              >
                {/* Background segments for each slide */}
                <div className="absolute inset-0 flex">
                  {demoSlides.map((_, index) => (
                    <div
                      key={index}
                      className={`flex-1 h-full ${
                        index < currentStep ? 'bg-primary' :
                        index === currentStep ? 'bg-primary/30' : 'bg-transparent'
                      } ${index > 0 ? 'ml-0.5' : ''} rounded-full transition-colors duration-300`}
                    />
                  ))}
                </div>

                {/* Current slide progress */}
                <div
                  className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-100 ease-linear"
                  style={{
                    width: `${(currentStep * (100 / demoSlides.length)) + (progress / demoSlides.length)}%`
                  }}
                />

                {/* Hover tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-background border border-border px-2 py-1 rounded text-xs opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                  {currentStep + 1} / {demoSlides.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AICoordinatorDemo;