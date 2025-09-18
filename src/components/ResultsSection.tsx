import React, { useState, useEffect, useRef } from 'react';
import { Zap, DollarSign, Heart, TrendingUp } from 'lucide-react';

const ResultsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentChart, setCurrentChart] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.5
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setIsTransitioning(true);
        setAnimationProgress(0);
        setTimeout(() => {
          setCurrentChart((prev) => (prev + 1) % 3);
          setTimeout(() => {
            setIsTransitioning(false);
            // Start tick-by-tick animation with smooth transitions
            let progress = 0;
            const tickInterval = setInterval(() => {
              progress += 1;
              setAnimationProgress(progress);
              if (progress >= 9) {
                clearInterval(tickInterval);
              }
            }, 120);
          }, 50);
        }, 250);
      }, 4000); // Increased to 4 seconds to allow for animation
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const chartData = [
    {
      title: "Response Time",
      type: "line",
      data: [85, 82, 88, 84, 81, 35, 28, 25, 22]
    },
    {
      title: "Cost Efficiency",
      type: "bar",
      data: [70, 72, 68, 71, 69, 45, 35, 25, 20]
    },
    {
      title: "Satisfaction",
      type: "line",
      data: [42, 40, 38, 41, 39, 65, 75, 82, 88]
    }
  ];

  const metrics = [
    {
      value: "60%",
      label: "Faster & More Efficient Operations",
      description: "We shrink response times by over half through instant acknowledgment, intelligent triage, and 24/7 coverage. Automated vendor follow-ups and real-time status updates eliminate bottlenecks, so managers resolve issues faster, tenants feel reassured, and nothing slips through the cracks.",
      icon: <Zap size={32} className="text-primary" />
    },
    {
      value: <>1/10<sup>th</sup></>,
      label: "Cost & Higher Productivity",
      description: "By replacing manual maintenance coordinators with automation, we cut overhead dramatically. Our system handles intake, triage, and updates at a fraction of the cost, delivering ten times more productivity without the payroll burden.",
      icon: <DollarSign size={32} className="text-primary" />
    },
    {
      value: "2x",
      label: "Happier Tenants & Stronger Vendor Relations",
      description: "Twice the satisfaction: tenants enjoy transparent updates and faster fixes, while vendors benefit from smoother scheduling and clearer prep. Our data-driven decision making matches the best vendor to each property and problem, leaving everyone happier and relationships stronger.",
      icon: <Heart size={32} className="text-primary" />
    }
  ];

  return (
    <section id="results" ref={sectionRef} className="w-full py-16 md:py-24 px-6 md:px-12 bg-gradient-to-br from-primary/5 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            Results that matter to supervisors
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left half - Charts */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Proven metrics from property management teams using Havia's maintenance coordination system across residential and commercial properties.
            </p>

            {/* Chart Container */}
            <div className="bg-background border border-border rounded-2xl p-6 shadow-sm overflow-hidden">
              <style jsx>{`
                @keyframes fadeInScale {
                  0% {
                    opacity: 0;
                    transform: scale(0.5);
                  }
                  100% {
                    opacity: 1;
                    transform: scale(1);
                  }
                }
                @keyframes growUp {
                  0% {
                    transform: scaleY(0);
                  }
                  100% {
                    transform: scaleY(1);
                  }
                }
              `}</style>
              <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
                {chartData[currentChart].title}
              </h3>

              <div
                className="transition-all duration-500 ease-in-out"
                style={{
                  transform: isTransitioning ? `translateX(-100%)` : `translateX(0)`,
                  opacity: isTransitioning ? 0 : 1
                }}
              >
                {chartData[currentChart].type === "line" ? (
                  /* Line Chart */
                  <div className="h-48 relative">
                    <svg viewBox="0 0 440 150" className="w-full h-full">
                      {/* Grid lines */}
                      {[0, 1, 2, 3, 4].map((i) => (
                        <line
                          key={i}
                          x1="20"
                          y1={30 + (i * 24)}
                          x2="410"
                          y2={30 + (i * 24)}
                          stroke="currentColor"
                          strokeWidth="0.5"
                          className="text-muted"
                          opacity="0.3"
                        />
                      ))}

                      {/* X axis */}
                      <line x1="20" y1="130" x2="410" y2="130" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />

                      {/* Y axis */}
                      <line x1="20" y1="30" x2="20" y2="130" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />

                      {/* Data line - only show up to current progress */}
                      {animationProgress > 1 && (
                        <polyline
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          className="text-primary"
                          points={chartData[currentChart].data.slice(0, animationProgress).map((value, index) => {
                            const x = 50 + (index * 40);
                            const y = 130 - ((value / 100) * 100);
                            return `${x},${y}`;
                          }).join(' ')}
                        />
                      )}

                      {/* Data points - only show up to current progress */}
                      {chartData[currentChart].data.slice(0, animationProgress).map((value, index) => {
                        const x = 50 + (index * 40);
                        const y = 130 - ((value / 100) * 100);
                        return (
                          <circle
                            key={index}
                            cx={x}
                            cy={y}
                            r="4"
                            fill="currentColor"
                            className="text-primary transition-all duration-300 ease-out"
                            style={{
                              transform: 'scale(1)',
                              animation: 'fadeInScale 0.3s ease-out forwards'
                            }}
                          />
                        );
                      })}

                      {/* Axes labels */}
                      <text x="220" y="145" className="text-xs fill-muted-foreground" textAnchor="middle">Time</text>
                    </svg>
                  </div>
                ) : (
                  /* Bar Chart */
                  <div className="h-48 relative">
                    <svg viewBox="0 0 440 150" className="w-full h-full">
                      {/* Grid lines */}
                      {[0, 1, 2, 3, 4].map((i) => (
                        <line
                          key={i}
                          x1="20"
                          y1={30 + (i * 24)}
                          x2="410"
                          y2={30 + (i * 24)}
                          stroke="currentColor"
                          strokeWidth="0.5"
                          className="text-muted"
                          opacity="0.3"
                        />
                      ))}

                      {/* X axis */}
                      <line x1="20" y1="130" x2="410" y2="130" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />

                      {/* Y axis */}
                      <line x1="20" y1="30" x2="20" y2="130" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />

                      {/* Bars - only show up to current progress */}
                      {chartData[currentChart].data.slice(0, animationProgress).map((value, index) => {
                        const x = 50 + (index * 40) - 12;
                        const height = (value / 100) * 100;
                        const y = 130 - height;
                        return (
                          <rect
                            key={index}
                            x={x}
                            y={y}
                            width="24"
                            height={height}
                            fill="currentColor"
                            className="text-primary"
                            style={{
                              transformOrigin: 'bottom',
                              transform: 'scaleY(1)',
                              animation: 'growUp 0.3s ease-out forwards'
                            }}
                          />
                        );
                      })}

                      {/* Axes labels */}
                      <text x="220" y="145" className="text-xs fill-muted-foreground" textAnchor="middle">Time</text>
                    </svg>
                  </div>
                )}
              </div>

              {/* Chart indicators */}
              <div className="flex justify-center gap-2 mt-6">
                {chartData.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      currentChart === index ? 'bg-primary' : 'bg-muted'
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Right half - Vertical tiles */}
          <div className="space-y-6">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className={`flex items-center gap-6 p-6 rounded-2xl bg-background border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-700 group ${
                  isVisible
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-12'
                }`}
                style={{
                  transitionDelay: `${index * 200}ms`
                }}
              >
                <div className="flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {metric.icon}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="text-2xl font-bold text-primary">
                    {metric.value}
                  </div>
                  <div className="text-base font-semibold text-foreground">
                    {metric.label}
                  </div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    {metric.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;