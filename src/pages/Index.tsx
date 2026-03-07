import { useState, useEffect } from 'react';

const DEMO_LINK = 'https://cal.com/aashrith-v/havia-demo';
const EF_LINK = 'https://www.joinef.com/';
const CONTACT_EMAIL = 'anvith@thehavia.com';

const Index = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden relative">
      {/* Global gradient orbs */}
      <div className="pointer-events-none absolute top-[-200px] right-[-200px] w-[900px] h-[900px] rounded-full bg-[#E8EEFF59] blur-[150px]" />
      <div className="pointer-events-none absolute top-[1800px] left-[-300px] w-[800px] h-[800px] rounded-full bg-[#B3C5FF26] blur-[140px]" />
      <div className="pointer-events-none absolute top-[2600px] right-[-200px] w-[700px] h-[700px] rounded-full bg-[#E8EEFF40] blur-[120px]" />

      {/* EF Banner */}
      <div className="w-full h-9 bg-[#F2F5FF] flex items-center justify-center gap-2">
        <a
          href={EF_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span className="text-[13px] text-[#5C6070]">Backed by</span>
          <span className="text-[13px] font-semibold text-[#0A0F2C]">Entrepreneur First</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4.5 2L8.5 6L4.5 10" stroke="#1845E3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      {/* Frosted Glass Nav */}
      <nav
        className="sticky top-0 z-50 w-full transition-all duration-300 ease-in-out"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid #E8EEFF' : '1px solid transparent',
        }}
      >
        <div className="max-w-[1440px] mx-auto h-16 flex items-center justify-between px-6 md:px-20">
          <span className="text-[22px] font-semibold tracking-[-0.02em] text-[#1845E3] transition-colors duration-300">havia</span>
          <div className="flex items-center gap-6 md:gap-9">
            <button
              onClick={scrollToDemo}
              className="text-[14px] font-medium text-[#0A0F2C] hover:text-[#1845E3] transition-colors hidden sm:block"
            >
              Product
            </button>
            <a
              href={DEMO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-6 py-2.5 bg-[#1845E3] rounded-[6px] text-[14px] font-medium text-white hover:bg-[#0D2FA8] transition-colors"
            >
              Book a Demo
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative w-full max-w-[1440px] mx-auto flex flex-col items-center justify-center px-6 md:px-20 py-20 md:py-28 overflow-hidden">
        <div className="pointer-events-none absolute top-[-120px] right-[-80px] w-[600px] h-[600px] rounded-full bg-[#B3C5FF40] blur-[100px]" />
        <div className="pointer-events-none absolute bottom-[-100px] left-[-60px] w-[500px] h-[500px] rounded-full bg-[#E8EEFF99] blur-[100px]" />
        <div className="pointer-events-none absolute top-[80px] left-1/2 w-[400px] h-[400px] rounded-full bg-[#1845E30A] blur-[80px]" />

        <h1 className="relative z-10 text-[36px] md:text-[52px] font-medium text-[#0A0F2C] tracking-[-0.03em] leading-[1.2] text-center max-w-[820px]">
          Your residents call at 2 AM. Now, someone answers.
        </h1>
        <p className="relative z-10 text-[16px] md:text-[18px] text-[#5C6070] leading-[28px] text-center max-w-[540px] pt-6">
          Havia triages maintenance requests, dispatches vendors, and keeps residents informed. Around the clock, without your team lifting a finger.
        </p>
        <div className="relative z-10 flex items-center gap-4 pt-10 flex-wrap justify-center">
          <a
            href={DEMO_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-8 py-3.5 bg-[#1845E3] rounded-[6px] text-[15px] font-medium text-white hover:bg-[#0D2FA8] transition-colors"
          >
            Book a Demo
          </a>
          <button
            onClick={scrollToDemo}
            className="flex items-center justify-center px-8 py-3.5 bg-white border-[1.5px] border-[#B3C5FF] rounded-[6px] text-[15px] font-medium text-[#1845E3] hover:bg-[#F2F5FF] transition-colors"
          >
            See How It Works
          </button>
        </div>
      </section>

      {/* Pain Strip */}
      <section className="w-full bg-[#F2F5FF]">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center px-6 md:px-20 py-10 gap-8 md:gap-20 flex-wrap">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[28px] md:text-[36px] font-medium text-[#1845E3] tracking-[-0.02em]">73%</span>
            <span className="text-[13px] text-[#5C6070] text-center max-w-[180px] leading-[18px]">of maintenance calls come outside business hours</span>
          </div>
          <div className="hidden md:block w-px h-12 bg-[#B3C5FF]" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-[28px] md:text-[36px] font-medium text-[#1845E3] tracking-[-0.02em]">4.2 hrs</span>
            <span className="text-[13px] text-[#5C6070] text-center max-w-[180px] leading-[18px]">average response time without automation</span>
          </div>
          <div className="hidden md:block w-px h-12 bg-[#B3C5FF]" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-[28px] md:text-[36px] font-medium text-[#1845E3] tracking-[-0.02em]">38%</span>
            <span className="text-[13px] text-[#5C6070] text-center max-w-[180px] leading-[18px]">of resident turnover cites poor maintenance</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute top-[-60px] left-[-100px] w-[450px] h-[450px] rounded-full bg-[#E8EEFF80] blur-[90px]" />
        <div className="max-w-[1440px] mx-auto flex flex-col items-center px-6 md:px-20 pt-20 md:pt-24 pb-6 gap-4">
          <span className="text-[12px] font-semibold text-[#1845E3] tracking-[0.08em] uppercase">How It Works</span>
          <h2 className="text-[28px] md:text-[36px] font-medium text-[#0A0F2C] tracking-[-0.02em] leading-[1.2] text-center max-w-[600px]">
            Three steps between a call and a resolution
          </h2>
        </div>
        <div className="relative max-w-[1440px] mx-auto flex items-stretch justify-center px-6 md:px-20 pb-20 md:pb-24 gap-6 md:gap-10 flex-wrap">
          <div className="pointer-events-none absolute top-[-40px] right-[-60px] w-[500px] h-[500px] rounded-full bg-[#B3C5FF33] blur-[100px]" />
          <div className="pointer-events-none absolute bottom-[-80px] left-[200px] w-[400px] h-[400px] rounded-full bg-[#3B6AFF0D] blur-[80px]" />
          {[
            { num: '01', title: 'Resident calls or texts', desc: 'Havia picks up instantly, day or night. Our AI asks the right questions, confirms the issue, and reassures the resident.' },
            { num: '02', title: 'AI triages and dispatches', desc: 'Emergency or routine? Havia classifies using a 9-criteria decision framework and dispatches the right vendor automatically.' },
            { num: '03', title: 'Your team stays in control', desc: 'Every action is logged, every decision is reviewable. Your maintenance manager sees everything, intervenes only when needed.' },
          ].map((step) => (
            <div key={step.num} className="relative z-10 flex flex-col gap-4 w-full md:w-[380px] p-8 md:p-10 bg-[#F2F5FF] rounded-lg">
              <span className="text-[48px] font-medium text-[#B3C5FF] tracking-[-0.03em] leading-[48px]">{step.num}</span>
              <span className="text-[20px] font-semibold text-[#0A0F2C] tracking-[-0.01em] leading-[28px]">{step.title}</span>
              <span className="text-[15px] text-[#5C6070] leading-[24px]">{step.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Demo Section Header */}
      <section id="demo" className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute top-[-40px] right-[-40px] w-[480px] h-[480px] rounded-full bg-[#E8EEFF73] blur-[90px]" />
        <div className="max-w-[1440px] mx-auto flex flex-col items-center px-6 md:px-20 pt-20 md:pt-24 pb-6 gap-4">
          <span className="text-[12px] font-semibold text-[#1845E3] tracking-[0.08em] uppercase">The Full Journey</span>
          <h2 className="text-[28px] md:text-[36px] font-medium text-[#0A0F2C] tracking-[-0.02em] leading-[1.2] text-center max-w-[680px]">
            Eight steps. One maintenance call. Zero humans needed.
          </h2>
          <p className="text-[16px] text-[#5C6070] leading-[26px] text-center max-w-[480px] pt-2">
            Watch a 2 AM pipe burst go from resident call to closed work order, fully autonomous.
          </p>
        </div>

        {/* Step cards will be added here later */}

        {/* Demo Footer Stats */}
        <div className="max-w-[1440px] mx-auto flex items-center justify-center px-6 md:px-20 py-10 gap-8 md:gap-16 flex-wrap">
          {[
            ['2h 15m', 'total resolution time'],
            ['$235', 'fully processed invoice'],
            ['0', 'humans involved'],
            ['5.0', 'resident satisfaction'],
          ].map(([value, label], i) => (
            <div key={label} className="flex items-center gap-8 md:gap-16">
              <div className="flex flex-col items-center gap-1">
                <span className="text-[24px] md:text-[28px] font-medium text-[#1845E3] tracking-[-0.02em]">{value}</span>
                <span className="text-[13px] text-[#5C6070]">{label}</span>
              </div>
              {i < 3 && <div className="hidden md:block w-px h-10 bg-[#E8EEFF]" />}
            </div>
          ))}
        </div>
      </section>

      {/* Results Section */}
      <section className="w-full bg-[#F2F5FF]">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center px-6 md:px-20 pt-20 md:pt-24 pb-6 gap-4">
          <span className="text-[12px] font-semibold text-[#1845E3] tracking-[0.08em] uppercase">Measured Results</span>
          <h2 className="text-[28px] md:text-[36px] font-medium text-[#0A0F2C] tracking-[-0.02em] leading-[1.2] text-center max-w-[600px]">
            The numbers your CFO will ask about
          </h2>
        </div>
        <div className="max-w-[1440px] mx-auto flex items-stretch justify-center px-6 md:px-20 pb-20 md:pb-24 gap-6 md:gap-8 flex-wrap">
          {[
            { value: '57%', label: 'faster response times', desc: 'Your team handles after-hours emergencies in under 90 minutes, start to finish. No more 4-hour response windows.' },
            { value: '1/10th', label: 'the cost of outsourcing', desc: 'Compared to BPO call centers with inconsistent quality and no domain knowledge of your properties.' },
            { value: '24/7', label: 'coverage, zero burnout', desc: 'No more rotating on-call schedules. Your team works days. Havia works nights, weekends, and holidays.' },
          ].map((metric) => (
            <div key={metric.value} className="flex flex-col gap-3 w-full md:w-[380px] p-8 md:p-10 bg-white rounded-lg">
              <span className="text-[40px] md:text-[48px] font-medium text-[#1845E3] tracking-[-0.03em] leading-[48px]">{metric.value}</span>
              <span className="text-[16px] font-semibold text-[#0A0F2C] tracking-[-0.01em] pt-1">{metric.label}</span>
              <span className="text-[14px] text-[#5C6070] leading-[22px]">{metric.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute top-5 left-1/2 w-[600px] h-[400px] rounded-full bg-[#B3C5FF2E] blur-[100px]" />
        <div className="max-w-[1440px] mx-auto flex flex-col items-center px-6 md:px-20 py-20 md:py-24 gap-8">
          <p className="relative z-10 text-[22px] md:text-[28px] italic text-[#0A0F2C] tracking-[-0.02em] leading-[1.5] text-center max-w-[720px]">
            "We went from 6 after-hours staff to 1 supervisor monitoring Havia. Our residents think we hired a 24/7 concierge team."
          </p>
          <div className="relative z-10 flex flex-col items-center gap-0.5">
            <span className="text-[15px] font-medium text-[#0A0F2C]">Sarah Chen</span>
            <span className="text-[14px] text-[#5C6070]">VP of Operations, Meridian Property Group · 3,200 units</span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full bg-[#0A0F2C]">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center justify-center px-6 md:px-20 py-24 md:py-32 gap-6">
          <h2 className="text-[32px] md:text-[44px] font-medium text-white tracking-[-0.03em] leading-[1.2] text-center max-w-[640px]">
            Your buildings run better while you sleep.
          </h2>
          <p className="text-[17px] text-[#B3C5FF] leading-[28px] text-center max-w-[440px]">
            See Havia handle a real triage in a 15-minute demo. No slides, just the product.
          </p>
          <a
            href={DEMO_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center px-9 py-4 bg-[#1845E3] rounded-[6px] text-[15px] font-medium text-white hover:bg-[#3B6AFF] transition-colors"
          >
            Book a Demo
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#0A0F2C] border-t border-[#B3C5FF26]">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-20 h-[72px]">
          <span className="text-[18px] font-semibold text-white tracking-[-0.02em]">havia</span>
          <div className="flex items-center gap-6 md:gap-8">
            <a href="#" className="text-[13px] text-[#B3C5FF] hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-[13px] text-[#B3C5FF] hover:text-white transition-colors">Terms</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[13px] text-[#B3C5FF] hover:text-white transition-colors">Contact</a>
          </div>
          <span className="text-[12px] text-[#6B8EFF] hidden md:block">© 2026 Havia, Inc.</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
