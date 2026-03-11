import { useState, useEffect, useRef, useCallback } from 'react';

const DEMO_LINK = 'https://cal.com/aashrith-v/havia-demo';
const EF_LINK = 'https://www.joinef.com/';
const CONTACT_EMAIL = 'anvith@thehavia.com';

/* ── Step Card UI Mockups ── */

const Step1Mockup = () => (
  <div className="flex flex-col w-full max-w-[380px] rounded-xl gap-4 bg-white shadow-[0_2px_16px_#0A0F2C0F] p-6">
    <div className="flex items-center justify-between">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Incoming Request</span>
      <div className="flex items-center rounded-full py-1 px-2.5 gap-1.5 bg-[#E8EEFF]">
        <div className="w-1.5 h-1.5 rounded-full bg-[#1845E3]" />
        <span className="text-[11px] font-medium text-[#1845E3]">Live</span>
      </div>
    </div>
    <div className="flex flex-col gap-3">
      <div className="flex flex-col rounded-lg py-3 px-4 gap-1 bg-[#F2F5FF]">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-semibold text-[#0A0F2C]">Sarah, Apt 204</span>
          <span className="text-[11px] text-[#5C6070]">SMS · 2:14 AM</span>
        </div>
        <span className="text-[13px] text-[#5C6070] leading-5">"There's water coming from under the bathroom sink and it's spreading to the hallway"</span>
      </div>
      <div className="flex flex-col rounded-lg py-3 px-4 gap-1 bg-[#E8EEFF]">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-semibold text-[#1845E3]">Havia AI</span>
          <span className="text-[11px] text-[#5C6070]">2:14 AM</span>
        </div>
        <span className="text-[13px] text-[#0A0F2C] leading-5">"I'm on it, Sarah. Can you turn off the water valve under the sink? I'm dispatching a plumber now."</span>
      </div>
    </div>
    <div className="flex items-center pt-1 gap-3">
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-[#1845E3]" />
        <span className="text-[12px] font-medium text-[#5C6070]">Classified: P1 Emergency</span>
      </div>
      <span className="text-[12px] text-[#B3C5FF]">·</span>
      <span className="text-[12px] font-medium text-[#5C6070]">Response: 0.3s</span>
    </div>
  </div>
);

const Step2Mockup = () => (
  <div className="flex flex-col w-full max-w-[380px] rounded-xl gap-4 bg-white shadow-[0_2px_16px_#0A0F2C0F] p-6">
    <div className="flex items-center justify-between">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Triage Analysis</span>
      <span className="text-[12px] text-[#5C6070]">9 criteria checked</span>
    </div>
    <div className="flex flex-col gap-2">
      {[
        { label: 'Safety hazard', value: 'Yes — water damage', active: true },
        { label: 'Active damage', value: 'Spreading to hallway', active: true },
        { label: 'Utility loss', value: 'Plumbing compromised', active: true },
        { label: 'Time sensitivity', value: 'Immediate', active: false },
      ].map((c) => (
        <div key={c.label} className={`flex items-center justify-between rounded-lg py-2.5 px-4 ${c.active ? 'bg-[#E8EEFF]' : 'bg-[#F2F5FF]'}`}>
          <span className="text-[13px] text-[#0A0F2C] font-medium">{c.label}</span>
          <span className={`text-[12px] ${c.active ? 'text-[#1845E3] font-semibold' : 'text-[#5C6070]'}`}>{c.value}</span>
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between rounded-lg py-3 px-4 bg-[#1845E3]">
      <span className="text-[13px] font-semibold text-white">Verdict: P1 Emergency</span>
      <span className="text-[12px] text-[#B3C5FF]">Confidence 98%</span>
    </div>
  </div>
);

const Step3Mockup = () => (
  <div className="flex flex-col w-full max-w-[400px] rounded-xl gap-3.5 bg-white shadow-[0_2px_16px_#0A0F2C0F] p-6">
    <div className="flex items-center justify-between">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Vendor Selection</span>
      <span className="text-[12px] text-[#5C6070]">WO-001247</span>
    </div>
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between rounded-lg py-3 px-4 bg-[#E8EEFF] border-[1.5px] border-[#1845E3]">
        <div className="flex flex-col gap-0.5">
          <span className="text-[13px] font-semibold text-[#0A0F2C]">Mike's Plumbing</span>
          <span className="text-[12px] text-[#5C6070]">Emergency certified · 4.9 rating · 12 min away</span>
        </div>
        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1845E3]">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6L5 8.5L9.5 3.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>
      {[
        { name: 'Ace Plumbing Co.', info: 'Emergency certified · 4.7 rating · 28 min away' },
        { name: 'QuickFix Services', info: 'General · 4.8 rating · 35 min away' },
      ].map((v) => (
        <div key={v.name} className="flex items-center justify-between rounded-lg py-3 px-4 bg-[#F2F5FF]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[13px] font-medium text-[#0A0F2C]">{v.name}</span>
            <span className="text-[12px] text-[#5C6070]">{v.info}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="flex items-center pt-0.5 gap-1.5">
      <div className="w-2 h-2 rounded-full bg-[#3B6AFF]" />
      <span className="text-[12px] font-medium text-[#5C6070]">Dispatched in 47 seconds · ETA confirmed</span>
    </div>
  </div>
);

const Step4Mockup = () => (
  <div className="flex flex-col w-full max-w-[380px] rounded-xl gap-4 bg-white shadow-[0_2px_16px_#0A0F2C0F] p-6">
    <div className="flex items-center justify-between">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Vendor Response</span>
      <div className="flex items-center rounded-full py-1 px-2.5 gap-1.5 bg-[#E8EEFF]">
        <div className="w-1.5 h-1.5 rounded-full bg-[#1845E3]" />
        <span className="text-[11px] font-medium text-[#1845E3]">Confirmed</span>
      </div>
    </div>
    <div className="flex flex-col rounded-lg py-3 px-4 gap-1 bg-[#F2F5FF]">
      <div className="flex items-center gap-2">
        <span className="text-[13px] font-semibold text-[#0A0F2C]">Mike's Plumbing</span>
        <span className="text-[11px] text-[#5C6070]">2:15 AM</span>
      </div>
      <span className="text-[13px] text-[#5C6070] leading-5">"Accepted. I can be there in 20 minutes with emergency tools and replacement parts."</span>
    </div>
    <div className="flex flex-col gap-2 pt-1">
      {[['Work Order', 'WO-001247'], ['Category', 'Plumbing — Emergency'], ['ETA', '2:35 AM (20 min)'], ['Estimate', '$180 + parts']].map(([l, v]) => (
        <div key={l} className="flex justify-between">
          <span className="text-[13px] text-[#5C6070]">{l}</span>
          <span className="text-[13px] font-semibold text-[#0A0F2C]">{v}</span>
        </div>
      ))}
    </div>
    <div className="flex items-center pt-1 gap-1.5">
      <div className="w-2 h-2 rounded-full bg-[#3B6AFF]" />
      <span className="text-[12px] font-medium text-[#5C6070]">Confirmed in 34 seconds</span>
    </div>
  </div>
);

const Step5Mockup = () => (
  <div className="flex flex-col w-full max-w-[400px] gap-4">
    <div className="flex flex-col rounded-xl gap-3 bg-white shadow-[0_2px_16px_#0A0F2C0F] p-5">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Coordinating Schedule</span>
      {[
        { name: 'Mike (Vendor)', tag: 'Live', msg: '"I can be there in 20 minutes with emergency tools"' },
        { name: 'Sarah (Resident)', tag: 'SMS', msg: '"Great! Water is turned off. Thank you!"' },
      ].map((m) => (
        <div key={m.name} className="flex flex-col rounded-lg py-3 px-4 gap-1 bg-[#F2F5FF]">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-[#0A0F2C]">{m.name}</span>
            <span className="rounded py-0.5 px-2 bg-[#E8EEFF] text-[11px] font-medium text-[#1845E3]">{m.tag}</span>
          </div>
          <span className="text-[13px] text-[#5C6070] leading-5">{m.msg}</span>
        </div>
      ))}
    </div>
    <div className="flex flex-col rounded-xl gap-3 bg-white shadow-[0_2px_16px_#0A0F2C0F] p-5">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Appointment Confirmed</span>
      <div className="flex flex-col gap-2">
        {[['Time:', 'Today, 2:35 AM'], ['Vendor:', "Mike's Plumbing"], ['Estimate:', '$180 + parts'], ['ETA:', '20 minutes']].map(([l, v]) => (
          <div key={l} className="flex justify-between">
            <span className="text-[13px] text-[#5C6070]">{l}</span>
            <span className="text-[13px] font-semibold text-[#0A0F2C]">{v}</span>
          </div>
        ))}
      </div>
      <span className="text-[12px] font-medium text-[#5C6070] pt-1">Scheduled in 2.1 minutes · All parties notified</span>
    </div>
  </div>
);

const Step6Mockup = () => (
  <div className="flex flex-col w-full max-w-[380px] rounded-xl gap-4 bg-white shadow-[0_2px_16px_#0A0F2C0F] p-6">
    <div className="flex items-center justify-between">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Live Updates</span>
      <span className="text-[12px] text-[#5C6070]">3 parties notified</span>
    </div>
    <div className="flex flex-col gap-2.5">
      {[
        { to: 'Sarah (Resident)', msg: '"Mike from Mike\'s Plumbing is on his way. ETA 2:35 AM."', time: '2:16 AM', channel: 'SMS' },
        { to: 'Property Manager', msg: '"P1 emergency dispatched — WO-001247. Vendor en route. No action needed."', time: '2:16 AM', channel: 'Email' },
        { to: 'Sarah (Resident)', msg: '"Mike has arrived at your building. He\'ll knock shortly."', time: '2:34 AM', channel: 'SMS' },
      ].map((n, i) => (
        <div key={i} className="flex flex-col rounded-lg py-3 px-4 gap-1 bg-[#F2F5FF]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-[#0A0F2C]">{n.to}</span>
              <span className="rounded py-0.5 px-2 bg-[#E8EEFF] text-[11px] font-medium text-[#1845E3]">{n.channel}</span>
            </div>
            <span className="text-[11px] text-[#5C6070]">{n.time}</span>
          </div>
          <span className="text-[13px] text-[#5C6070] leading-5">{n.msg}</span>
        </div>
      ))}
    </div>
  </div>
);

const Step7Mockup = () => (
  <div className="flex flex-col w-full max-w-[400px] rounded-xl bg-white shadow-[0_2px_16px_#0A0F2C0F] p-5 gap-3">
    <div className="flex items-center justify-between">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Event Timeline</span>
      <span className="text-[12px] text-[#5C6070]">WO-001247</span>
    </div>
    <div className="flex flex-col">
      {[
        { title: 'Resident call received', detail: 'SMS from Sarah, Apt 204 · 2:14 AM', last: false },
        { title: 'Classified P1 — Emergency', detail: 'Water leak, active damage · 2:14 AM', last: false },
        { title: 'Vendor dispatched', detail: "Mike's Plumbing · ETA 20 min · 2:15 AM", last: false },
        { title: 'Repair completed', detail: 'P-trap replaced, leak resolved · 4:05 AM', last: false },
        { title: 'Work order closed', detail: 'Invoice $235 processed · 4:29 AM', last: true },
      ].map((e) => (
        <div key={e.title} className="flex gap-3">
          <div className="flex flex-col items-center w-5 shrink-0">
            <div className={`${e.last ? 'w-2.5 h-2.5' : 'w-2 h-2'} rounded-full bg-[#1845E3] shrink-0 mt-1`} />
            {!e.last && <div className="w-[1.5px] flex-1 bg-[#B3C5FF]" />}
          </div>
          <div className="flex flex-col gap-0.5 pb-3.5">
            <span className="text-[13px] font-semibold text-[#0A0F2C]">{e.title}</span>
            <span className="text-[12px] text-[#5C6070]">{e.detail}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="flex items-center gap-1.5 pt-1">
      <div className="w-2 h-2 rounded-full bg-[#3B6AFF]" />
      <span className="text-[12px] font-medium text-[#5C6070]">5 events logged · 2h 15m total · Zero manual entry</span>
    </div>
  </div>
);

const Step8Mockup = () => (
  <div className="flex flex-col w-full max-w-[380px] rounded-xl gap-4 bg-white shadow-[0_2px_16px_#0A0F2C0F] p-6">
    <div className="flex items-center justify-between">
      <span className="text-[15px] font-semibold text-[#0A0F2C]">Resolution Summary</span>
      <div className="flex items-center rounded-full py-1 px-2.5 gap-1.5 bg-[#E8EEFF]">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5L4 7L8 3" stroke="#1845E3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span className="text-[11px] font-medium text-[#1845E3]">Closed</span>
      </div>
    </div>
    <div className="flex flex-col gap-2">
      {[['Issue', 'Bathroom pipe leak — Apt 204'], ['Resolution', 'P-trap replaced, tested OK'], ['Duration', '2h 15m (call to close)'], ['Cost', '$235.00 (labor + parts)'], ['Invoice', 'Auto-processed']].map(([l, v]) => (
        <div key={l} className="flex justify-between gap-4">
          <span className="text-[13px] text-[#5C6070] shrink-0">{l}</span>
          <span className="text-[13px] font-semibold text-[#0A0F2C] text-right">{v}</span>
        </div>
      ))}
    </div>
    <div className="flex flex-col gap-2 pt-2 border-t border-[#E8EEFF]">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-[#0A0F2C]">Resident Satisfaction</span>
        <div className="flex gap-0.5">
          {[1,2,3,4,5].map(s => (
            <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill="#1845E3"><path d="M7 1l1.76 3.57 3.94.57-2.85 2.78.67 3.93L7 10.27l-3.52 1.58.67-3.93L1.3 5.14l3.94-.57z"/></svg>
          ))}
        </div>
      </div>
      <span className="text-[12px] text-[#5C6070]">"Fixed super fast at 2 AM. Didn't even have to call anyone!" — Sarah</span>
    </div>
  </div>
);

const STEPS = [
  { num: 1, title: 'Instant Request Intake', desc: 'Havia answers every call and text instantly, day or night. The AI asks targeted questions, confirms the issue, and reassures the resident.', icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 5C3 3.895 3.895 3 5 3H15C16.105 3 17 3.895 17 5V12C17 13.105 16.105 14 15 14H7L3 17V5Z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>, mockup: <Step1Mockup /> },
  { num: 2, title: 'Smart Triage', desc: 'A 9-criteria decision framework analyzes every request: safety, damage risk, temperature, utility loss, and more. Emergency or routine — classified in under a second.', icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3L3 7V13L10 17L17 13V7L10 3Z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/><path d="M10 17V10" stroke="#fff" strokeWidth="1.5"/><path d="M17 7L10 10L3 7" stroke="#fff" strokeWidth="1.5"/></svg>, mockup: <Step2Mockup /> },
  { num: 3, title: 'Automatic Vendor Dispatch', desc: 'Havia selects the best available vendor from your list, sends the work order, and confirms their ETA. All within minutes of the initial call.', icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2L3 6V14L10 18L17 14V6L10 2Z" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/><path d="M10 18V10" stroke="#fff" strokeWidth="1.5"/><path d="M17 6L10 10L3 6" stroke="#fff" strokeWidth="1.5"/></svg>, mockup: <Step3Mockup /> },
  { num: 4, title: 'Vendor Confirmation', desc: 'The vendor receives a complete work order and confirms acceptance. ETA, scope, and estimate are locked in — no phone tag required.', icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M6 10L9 13L14 7" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="3" width="14" height="14" rx="2" stroke="#fff" strokeWidth="1.5"/></svg>, mockup: <Step4Mockup /> },
  { num: 5, title: 'Seamless Coordination', desc: 'AI coordinates between residents and vendors to schedule appointments with automatic confirmations and real-time updates to all parties.', icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="4" width="14" height="13" rx="2" stroke="#fff" strokeWidth="1.5"/><path d="M3 8H17" stroke="#fff" strokeWidth="1.5"/><path d="M7 2V5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/><path d="M13 2V5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></svg>, mockup: <Step5Mockup /> },
  { num: 6, title: 'Real-Time Updates', desc: 'Residents, vendors, and property managers all get proactive status updates via SMS and email. No one has to ask "what\'s happening?"', icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 7L10 11L16 7" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="5" width="14" height="10" rx="2" stroke="#fff" strokeWidth="1.5"/></svg>, mockup: <Step6Mockup /> },
  { num: 7, title: 'Complete Audit Trail', desc: 'Every action, decision, and communication is logged with timestamps. Your team gets full visibility without lifting a finger.', icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M6 2V4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/><path d="M14 2V4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/><rect x="3" y="4" width="14" height="14" rx="2" stroke="#fff" strokeWidth="1.5"/><path d="M7 9H13" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/><path d="M7 12H11" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/><path d="M7 15H9" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></svg>, mockup: <Step7Mockup /> },
  { num: 8, title: 'Work Order Closed', desc: 'Invoice processed, resident surveyed, work order archived. The loop is closed without a single human touching the workflow.', icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="#fff" strokeWidth="1.5"/><path d="M7 10L9.5 12.5L13.5 7.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>, mockup: <Step8Mockup /> },
];

const Index = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCarouselScroll = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / STEPS.length;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveStep(Math.min(idx, STEPS.length - 1));
  }, []);

  const scrollToStep = useCallback((idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / STEPS.length;
    el.scrollTo({ left: cardWidth * idx, behavior: 'smooth' });
  }, []);

  const scrollToDemo = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* Global gradient orbs */}
      <div className="pointer-events-none absolute top-[-200px] right-[-200px] w-[900px] h-[900px] rounded-full bg-[#E8EEFF59] blur-[150px]" />
      <div className="pointer-events-none absolute top-[1800px] left-[-300px] w-[800px] h-[800px] rounded-full bg-[#B3C5FF26] blur-[140px]" />
      <div className="pointer-events-none absolute top-[2600px] right-[-200px] w-[700px] h-[700px] rounded-full bg-[#E8EEFF40] blur-[120px]" />

      {/* Fixed Glass Nav — always on top */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.55)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(1.4)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(1.4)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(232,238,255,0.6)' : '1px solid transparent',
        }}
      >
        {/* EF Banner — collapses on scroll */}
        <div
          className="w-full bg-[#F2F5FF] flex items-center justify-center gap-2 transition-all duration-300 overflow-hidden"
          style={{
            height: scrolled ? 0 : 36,
            opacity: scrolled ? 0 : 1,
            backgroundColor: scrolled ? 'transparent' : '#F2F5FF',
          }}
        >
          <a
            href={EF_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <span className="text-[13px] text-[#5C6070]">Backed by</span>
            <span className="text-[13px] font-semibold text-[#0A0F2C] underline decoration-transparent hover:decoration-[#0A0F2C] underline-offset-2 transition-all duration-200">Entrepreneur First</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M4.5 2L8.5 6L4.5 10" stroke="#1845E3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="max-w-[1440px] mx-auto h-16 flex items-center justify-between px-6 md:px-20">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-[22px] font-semibold tracking-[-0.02em] text-[#1845E3] transition-colors duration-300 cursor-pointer">havia</a>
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

      {/* Spacer for fixed nav */}
      <div style={{ height: 100 }} />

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

      {/* How It Works — 8-step carousel */}
      <section id="how-it-works" className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute top-[-40px] right-[-40px] w-[480px] h-[480px] rounded-full bg-[#E8EEFF73] blur-[90px]" />
        <div className="max-w-[1440px] mx-auto flex flex-col items-center px-6 md:px-20 pt-20 md:pt-24 pb-6 gap-4">
          <span className="text-[12px] font-semibold text-[#1845E3] tracking-[0.08em] uppercase">How It Works</span>
          <h2 className="text-[28px] md:text-[36px] font-medium text-[#0A0F2C] tracking-[-0.02em] leading-[1.2] text-center max-w-[680px]">
            From a 2 AM call to a closed work order. Eight steps, fully autonomous.
          </h2>
          <p className="text-[16px] text-[#5C6070] leading-[26px] text-center max-w-[480px] pt-2">
            Watch a pipe burst go from resident text to resolved invoice — no humans needed.
          </p>
        </div>

        {/* Step Carousel */}
        <div className="relative max-w-[1440px] mx-auto px-6 md:px-20 pb-8">
          {/* Nav arrows */}
          <button
            onClick={() => scrollToStep(Math.max(0, activeStep - 1))}
            className={`absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-[0_2px_12px_#0A0F2C14] border border-[#E8EEFF] transition-opacity ${activeStep === 0 ? 'opacity-30 cursor-default' : 'hover:bg-[#F2F5FF] cursor-pointer'}`}
            disabled={activeStep === 0}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4L6 8L10 12" stroke="#0A0F2C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button
            onClick={() => scrollToStep(Math.min(STEPS.length - 1, activeStep + 1))}
            className={`absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-[0_2px_12px_#0A0F2C14] border border-[#E8EEFF] transition-opacity ${activeStep === STEPS.length - 1 ? 'opacity-30 cursor-default' : 'hover:bg-[#F2F5FF] cursor-pointer'}`}
            disabled={activeStep === STEPS.length - 1}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="#0A0F2C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>

          {/* Scrollable cards */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="flex shrink-0 w-[calc(100vw-48px)] md:w-full max-w-[1232px] min-h-[420px] md:min-h-[480px] rounded-2xl overflow-hidden bg-[#F2F5FF] snap-start"
              >
                <div className="flex flex-col justify-center w-full md:w-[480px] lg:w-[520px] shrink-0 gap-5 p-8 md:p-14">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#1845E3] shrink-0">{step.icon}</div>
                    <span className="text-[14px] font-medium text-[#5C6070]">Step {step.num} of 8</span>
                  </div>
                  <h3 className="text-[24px] md:text-[32px] font-medium text-[#0A0F2C] tracking-[-0.02em] leading-[1.25]">{step.title}</h3>
                  <p className="text-[15px] md:text-[16px] text-[#5C6070] leading-[26px]">{step.desc}</p>
                </div>
                <div className="hidden md:flex flex-col justify-center items-center flex-1 pr-14 py-8">
                  {step.mockup}
                </div>
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 pt-6">
            {STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToStep(i)}
                className={`transition-all duration-200 rounded-full ${i === activeStep ? 'w-8 h-2 bg-[#1845E3]' : 'w-2 h-2 bg-[#B3C5FF] hover:bg-[#6B8EFF]'}`}
              />
            ))}
          </div>
        </div>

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
