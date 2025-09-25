import React, { useState, useEffect } from 'react';
import TaskBoard from './TaskBoard';
import AICoordinatorDemo from './AICoordinatorDemo';

const DashboardSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  // Feature flag to control visibility of the dashboard overview section
  const showDashboardOverview = false;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="dashboard">
      {/* AI Coordinator Demo - Main Feature */}
      <AICoordinatorDemo />

      {/* Original Dashboard Preview - Additional Context */}
      {showDashboardOverview && (
        <section className="relative w-full py-8 md:py-12 px-6 md:px-12 overflow-hidden bg-muted/20">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-8">
            <h3 className="text-2xl md:text-3xl font-medium tracking-tighter">
              Dashboard Overview
            </h3>
            <p className="text-muted-foreground">
              All maintenance activities centralized in one intelligent dashboard
            </p>
          </div>

          {/* Dashboard UI */}
          <div className={`w-full z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="cosmic-glow relative rounded-xl overflow-hidden border border-border backdrop-blur-sm bg-card shadow-lg">
              {/* Dashboard Header */}
              <div className="bg-card backdrop-blur-md w-full">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <div className="flex items-center gap-4">
                    <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center">
                      <div className="h-3 w-3 rounded-sm bg-foreground"></div>
                    </div>
                    <span className="text-foreground font-medium">Maintenance Dashboard</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="h-8 w-8 rounded-full bg-muted border-2 border-card"></div>
                      <div className="h-8 w-8 rounded-full bg-muted/80 border-2 border-card"></div>
                      <div className="h-8 w-8 rounded-full bg-muted/60 border-2 border-card"></div>
                      <div className="h-8 w-8 rounded-full bg-muted/40 border-2 border-card flex items-center justify-center text-xs text-foreground">+3</div>
                    </div>

                    <div className="h-8 px-3 rounded-md bg-muted flex items-center justify-center text-foreground text-sm">
                      Share
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="flex h-[600px] overflow-hidden">
                  {/* Sidebar */}
                  <div className="w-64 border-r border-border p-4 space-y-4 hidden md:block bg-card">
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground uppercase">Navigation</div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted text-foreground">
                          <div className="h-3 w-3 rounded-sm bg-foreground"></div>
                          <span>Maintenance</span>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50">
                          <div className="h-3 w-3 rounded-sm bg-muted-foreground/30"></div>
                          <span>Calls</span>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50">
                          <div className="h-3 w-3 rounded-sm bg-muted-foreground/30"></div>
                          <span>Scheduling</span>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50">
                          <div className="h-3 w-3 rounded-sm bg-muted-foreground/30"></div>
                          <span>Tenants</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-4">
                      <div className="text-xs text-muted-foreground uppercase">Properties</div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50">
                          <div className="h-3 w-3 rounded-full bg-muted-foreground/60"></div>
                          <span>Residential</span>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50">
                          <div className="h-3 w-3 rounded-full bg-muted-foreground/50"></div>
                          <span>Commercial</span>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50">
                          <div className="h-3 w-3 rounded-full bg-muted-foreground/40"></div>
                          <span>Mixed Use</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 p-4 bg-background overflow-hidden">
                    {/* Board Header */}
                    <div className="flex items-center justify-between mb-6 min-w-0">
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <h3 className="font-medium text-foreground">Maintenance Requests</h3>
                        <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">14</span>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center text-muted-foreground">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <path d="M12 9L12 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </div>
                        <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center text-muted-foreground">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17 9L17 17H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M17 17L7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="h-8 px-3 rounded-md bg-foreground text-background flex items-center justify-center text-sm font-medium whitespace-nowrap">
                          New Request
                        </div>
                      </div>
                    </div>

                    {/* Kanban Board */}
                    <div className="overflow-hidden">
                      <TaskBoard />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>
      )}
    </div>
  );
};

export default DashboardSection;