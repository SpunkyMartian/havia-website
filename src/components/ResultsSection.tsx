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
          const nextChart = (currentChart + 1) % 3;
          setCurrentChart(nextChart);
          setTimeout(() => {
            setIsTransitioning(false);
            // Start tick-by-tick animation with smooth transitions
            let progress = 0;
            const maxProgress = chartData[nextChart]?.data.length || 9;
            const tickInterval = setInterval(() => {
              progress += 1;
              setAnimationProgress(progress);
              if (progress >= maxProgress) {
                clearInterval(tickInterval);
              }
            }, 80); // Faster animation for more data points
          }, 50);
        }, 250);
      }, 6000); // Increased to 6 seconds to allow for longer animation
      return () => clearInterval(interval);
    }
  }, [isVisible, currentChart]);

  const chartData = [
    {
      title: "Response Time",
      type: "bar",
      data: [120, 115, 123, 119, 118, 117, 121, 125, 123, 120, 100, 88, 90, 70, 55, 40, 33, 25, 18, 12, 10, 9, 11, 12, 8]
    },
    {
      title: "Cost Efficiency",
      type: "bar",
      data: [100, 98, 99, 101, 95, 98, 102, 101, 99, 100, 95, 90, 75, 50, 40, 35, 22, 18, 15, 12, 10, 9, 11, 10]
    },
    {
      title: "Satisfaction",
      type: "line",
      data: [4.00, 4.11, 4.12, 3.97, 4.06, 3.85, 3.89, 3.94, 4.05, 4.12, 4.18, 4.34, 4.56, 4.78, 4.84, 4.89, 4.92, 4.94, 4.95, 4.95, 4.90, 4.95, 4.90, 4.91, 4.97]
    }
  ];

  const metrics = [
    {
      value: "60%",
      label: "Faster & More Efficient Operations",
      description: "Automated vendor follow-ups and real-time status updates eliminate bottlenecks, so managers resolve issues faster, tenants feel reassured, and nothing slips through the cracks.",
      icon: <Zap size={32} className="text-primary" />
    },
    {
      value: <>1/10<sup>th</sup></>,
      label: "Cost & Higher Productivity",
      description: "Without compromising on quality, we are able to do it at a fraction of cost with AI and do it 24/7 as machines never sleep. Pure productivity without the payroll burden.",
      icon: <DollarSign size={32} className="text-primary" />
    },
    {
      value: "2x",
      label: "Happier Tenants & Stronger Vendor Relations",
      description: "Our data-driven decision making matches the best vendor to each property and problem, leaving everyone happier and relationships stronger.",
      icon: <Heart size={32} className="text-primary" />
    }
  ];

  return (
    <section id="results" ref={sectionRef} className="w-full py-16 md:py-24 px-6 md:px-12 bg-gradient-to-br from-primary/5 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            Results that Matter to Property Managers
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left half - Charts */}
          <div className="space-y-6">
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
                    <svg viewBox={`0 0 ${chartData[currentChart].title === "Satisfaction" ? 800 : 440} 290`} className="w-full h-full">
                      {/* Grid lines */}
                      {[0, 1, 2, 3, 4].map((i) => (
                        <line
                          key={i}
                          x1="20"
                          y1={30 + (i * 60)}
                          x2={chartData[currentChart].title === "Satisfaction" ? 780 : 410}
                          y2={30 + (i * 60)}
                          stroke="currentColor"
                          strokeWidth="0.5"
                          className="text-muted"
                          opacity="0.3"
                        />
                      ))}

                      {/* X axis */}
                      <line x1="20" y1="270" x2={chartData[currentChart].title === "Satisfaction" ? 780 : 410} y2="270" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />

                      {/* Y axis */}
                      <line x1="20" y1="30" x2="20" y2="270" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />

                      {/* Y-axis labels */}
                      {(() => {
                        const isSatisfaction = chartData[currentChart].title === "Satisfaction";
                        if (isSatisfaction) {
                          // For satisfaction chart (3.5-5.0 scale) extended vertically
                          return [4.0, 5.0].map((value, i) => {
                            const y = 270 - (((value - 3.5) / (5.0 - 3.5)) * 240);
                            return (
                              <text key={i} x="15" y={y + 3} className="text-xs fill-muted-foreground" textAnchor="end">
                                {value}
                              </text>
                            );
                          });
                        } else {
                          // For other charts (0-100 scale) - extended vertically
                          return [0, 25, 50, 75, 100].map((value, i) => {
                            const y = 270 - ((value / 100) * 240); // Extended to 240px and positioned at bottom
                            return (
                              <text key={i} x="15" y={y + 3} className="text-xs fill-muted-foreground" textAnchor="end">
                                {value}
                              </text>
                            );
                          });
                        }
                      })()}

                      {/* Data line - only show up to current progress */}
                      {animationProgress > 1 && (
                        <polyline
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          className="text-primary"
                          points={chartData[currentChart].data.slice(0, animationProgress).map((value, index) => {
                            const isSatisfaction = chartData[currentChart].title === "Satisfaction";
                            const x = isSatisfaction ? 50 + (index * 30) : 50 + (index * 40);
                            let y;
                            if (isSatisfaction) {
                              // Scale satisfaction data (3.5-5.0 range) but extend vertically to fill chart
                              const minVal = 3.5;
                              const maxVal = 5.0;
                              // Use 240px height and position at bottom
                              y = 270 - (((value - minVal) / (maxVal - minVal)) * 240);
                            } else {
                              y = 270 - ((value / 100) * 240); // Extended to 240px and positioned at bottom
                            }
                            return `${x},${y}`;
                          }).join(' ')}
                        />
                      )}

                      {/* Data points - only show up to current progress */}
                      {chartData[currentChart].data.slice(0, animationProgress).map((value, index) => {
                        const isSatisfaction = chartData[currentChart].title === "Satisfaction";
                        const x = isSatisfaction ? 50 + (index * 30) : 50 + (index * 40);
                        let y;
                        if (isSatisfaction) {
                          // Scale satisfaction data (3.5-5.0 range) but extend vertically to fill chart
                          const minVal = 3.5;
                          const maxVal = 5.0;
                          // Use 240px height and position at bottom
                          y = 270 - (((value - minVal) / (maxVal - minVal)) * 240);
                        } else {
                          y = 270 - ((value / 100) * 240); // Extended to 240px and positioned at bottom
                        }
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
                      <text x={chartData[currentChart].title === "Satisfaction" ? 400 : 220} y="285" className="text-xs fill-muted-foreground" textAnchor="middle">Time</text>
                    </svg>
                  </div>
                ) : (
                  /* Bar Chart */
                  <div className="h-48 relative">
                    <svg viewBox={`0 0 ${(chartData[currentChart].title === "Response Time" || chartData[currentChart].title === "Cost Efficiency") ? 800 : 440} 290`} className="w-full h-full">
                      {/* Grid lines */}
                      {[0, 1, 2, 3, 4].map((i) => (
                        <line
                          key={i}
                          x1="20"
                          y1={30 + (i * 60)}
                          x2={(chartData[currentChart].title === "Response Time" || chartData[currentChart].title === "Cost Efficiency") ? 780 : 410}
                          y2={30 + (i * 60)}
                          stroke="currentColor"
                          strokeWidth="0.5"
                          className="text-muted"
                          opacity="0.3"
                        />
                      ))}

                      {/* X axis */}
                      <line x1="20" y1="270" x2={(chartData[currentChart].title === "Response Time" || chartData[currentChart].title === "Cost Efficiency") ? 780 : 410} y2="270" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />

                      {/* Y axis */}
                      <line x1="20" y1="30" x2="20" y2="270" stroke="currentColor" strokeWidth="1" className="text-muted-foreground" />

                      {/* Y-axis labels for bar chart */}
                      {(() => {
                        const isResponseTime = chartData[currentChart].title === "Response Time";
                        if (isResponseTime) {
                          return [10, 50, 90].map((value, i) => {
                            const y = 270 - ((value / 130) * 240); // Extended to 240px and positioned at bottom
                            return (
                              <text key={i} x="15" y={y + 3} className="text-xs fill-muted-foreground" textAnchor="end">
                                {value}
                              </text>
                            );
                          });
                        } else {
                          // For Cost Efficiency chart (0-110 scale)
                          const isCostEfficiency = chartData[currentChart].title === "Cost Efficiency";
                          if (isCostEfficiency) {
                            return [10, 50, 90].map((value, i) => {
                              const y = 270 - ((value / 110) * 240); // Extended to 240px and positioned at bottom
                              return (
                                <text key={i} x="15" y={y + 3} className="text-xs fill-muted-foreground" textAnchor="end">
                                  {value}
                                </text>
                              );
                            });
                          } else {
                            return [0, 25, 50, 75, 100].map((value, i) => {
                              const y = 270 - ((value / 100) * 240); // Extended to 240px and positioned at bottom
                              return (
                                <text key={i} x="15" y={y + 3} className="text-xs fill-muted-foreground" textAnchor="end">
                                  {value}
                                </text>
                              );
                            });
                          }
                        }
                      })()}

                      {/* Bars - only show up to current progress */}
                      {chartData[currentChart].data.slice(0, animationProgress).map((value, index) => {
                        const isResponseTime = chartData[currentChart].title === "Response Time";
                        const isCostEfficiency = chartData[currentChart].title === "Cost Efficiency";
                        const x = (isResponseTime || isCostEfficiency) ? 50 + (index * 30) - 12 : 50 + (index * 40) - 12;
                        const maxValue = isResponseTime ? 130 : isCostEfficiency ? 110 : 100;
                        const height = isResponseTime ? (value / maxValue) * 240 : isCostEfficiency ? (value / maxValue) * 240 : (value / maxValue) * 240;
                        const y = 270 - height;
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
                      <text x={(chartData[currentChart].title === "Response Time" || chartData[currentChart].title === "Cost Efficiency") ? 400 : 220} y="285" className="text-xs fill-muted-foreground" textAnchor="middle">Time</text>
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
            {metrics.map((metric, index) => {
              // Map chart to corresponding KPI: Response Time(0)->Operations(0), Cost Efficiency(1)->Cost(1), Satisfaction(2)->Satisfaction(2)
              const isHighlighted = (currentChart === 0 && index === 0) ||
                                   (currentChart === 1 && index === 1) ||
                                   (currentChart === 2 && index === 2);

              return (
                <div
                  key={index}
                  className={`flex items-center gap-6 p-6 rounded-2xl shadow-sm transition-all duration-700 group ${
                    isVisible
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-12'
                  } ${
                    isHighlighted
                      ? 'bg-primary/5 border-2 border-primary/30 shadow-lg scale-105'
                      : 'bg-background border border-border hover:shadow-lg hover:border-primary/20'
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;