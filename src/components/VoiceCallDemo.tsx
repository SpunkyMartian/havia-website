import React, { useState, useEffect } from 'react';
import { Phone, Clock, CheckCircle, AlertTriangle, XCircle, User, MapPin } from 'lucide-react';

interface CallData {
  id: string;
  caller: string;
  location: string;
  type: 'Billing' | 'Maintenance' | 'Enquiry' | 'Sales' | 'Leasing';
  status: 'In Progress' | 'Resolved' | 'Unresolved' | 'Escalated';
  duration: string;
  timeAgo: string;
  callerType: 'Tenant' | 'Prospect' | 'Owner' | 'Guest' | 'Vendor';
}

const callsData: CallData[] = [
  {
    id: '1',
    caller: 'Tenant in New York',
    location: 'New York, NY',
    type: 'Billing',
    status: 'In Progress',
    duration: '1538 sec',
    timeAgo: '2 min ago',
    callerType: 'Tenant'
  },
  {
    id: '2',
    caller: 'Prospect in Los Angeles',
    location: 'Los Angeles, CA',
    type: 'Maintenance',
    status: 'Unresolved',
    duration: '1501 sec',
    timeAgo: '16 min ago',
    callerType: 'Prospect'
  },
  {
    id: '3',
    caller: 'Guest in Chicago',
    location: 'Chicago, IL',
    type: 'Leasing',
    status: 'Unresolved',
    duration: '3216 sec',
    timeAgo: '19 min ago',
    callerType: 'Guest'
  },
  {
    id: '4',
    caller: 'Tenant in Houston',
    location: 'Houston, TX',
    type: 'Maintenance',
    status: 'In Progress',
    duration: '172 sec',
    timeAgo: '1 min ago',
    callerType: 'Tenant'
  },
  {
    id: '5',
    caller: 'Owner in Phoenix',
    location: 'Phoenix, AZ',
    type: 'Billing',
    status: 'In Progress',
    duration: '762 sec',
    timeAgo: '0 min ago',
    callerType: 'Owner'
  },
  {
    id: '6',
    caller: 'Vendor in Philadelphia',
    location: 'Philadelphia, PA',
    type: 'Sales',
    status: 'Resolved',
    duration: '1693 sec',
    timeAgo: '24 min ago',
    callerType: 'Vendor'
  },
  {
    id: '7',
    caller: 'Guest in San Antonio',
    location: 'San Antonio, TX',
    type: 'Enquiry',
    status: 'Unresolved',
    duration: '2162 sec',
    timeAgo: '2 min ago',
    callerType: 'Guest'
  },
  {
    id: '8',
    caller: 'Prospect in San Diego',
    location: 'San Diego, CA',
    type: 'Leasing',
    status: 'In Progress',
    duration: '892 sec',
    timeAgo: '5 min ago',
    callerType: 'Prospect'
  },
  {
    id: '9',
    caller: 'Tenant in Dallas',
    location: 'Dallas, TX',
    type: 'Maintenance',
    status: 'Unresolved',
    duration: '1807 sec',
    timeAgo: '23 min ago',
    callerType: 'Tenant'
  },
  {
    id: '10',
    caller: 'Owner in San Jose',
    location: 'San Jose, CA',
    type: 'Enquiry',
    status: 'In Progress',
    duration: '2810 sec',
    timeAgo: '0 min ago',
    callerType: 'Owner'
  },
  {
    id: '11',
    caller: 'Vendor in Austin',
    location: 'Austin, TX',
    type: 'Maintenance',
    status: 'In Progress',
    duration: '2341 sec',
    timeAgo: '14 min ago',
    callerType: 'Vendor'
  },
  {
    id: '12',
    caller: 'Prospect in Jacksonville',
    location: 'Jacksonville, FL',
    type: 'Sales',
    status: 'Resolved',
    duration: '1243 sec',
    timeAgo: '8 min ago',
    callerType: 'Prospect'
  }
];

const getStatusColor = (status: string) => {
  // All tiles have the same consistent tone - darker grey
  return 'bg-muted/15 text-foreground border-muted/30';
};

const getTypeColor = (type: string) => {
  // All type badges have the same consistent tone - darker grey
  return 'bg-muted/30 text-muted-foreground';
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'In Progress':
      return <Clock size={12} />;
    case 'Resolved':
      return <CheckCircle size={12} />;
    case 'Unresolved':
      return <XCircle size={12} />;
    case 'Escalated':
      return <AlertTriangle size={12} />;
    default:
      return <Phone size={12} />;
  }
};

const VoiceCallDemo = () => {
  // Static data for consistent display
  const currentCalls = callsData;

  // Create 3 evenly distributed rows
  const createRows = () => {
    const rowSize = Math.ceil(currentCalls.length / 3);
    return [
      currentCalls.slice(0, rowSize),
      currentCalls.slice(rowSize, rowSize * 2),
      currentCalls.slice(rowSize * 2)
    ];
  };
  
  const rows = createRows();

  const CallTile = ({ call, index }: { call: CallData; index: number }) => (
    <div 
      className={`flex-shrink-0 w-80 p-4 rounded-xl border backdrop-blur-sm ${getStatusColor(call.status)} bg-card/50 pointer-events-none`}
    >
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-muted/40 flex items-center justify-center">
          <Phone size={14} className="text-foreground/70" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <User size={12} className="text-muted-foreground flex-shrink-0" />
            <span className="text-sm font-medium text-foreground truncate">{call.caller}</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-muted-foreground">Called about</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(call.type)}`}>
              {call.type}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{call.timeAgo}</span>
            <span>{call.duration}</span>
          </div>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(call.status)}`}>
          {getStatusIcon(call.status)}
          <span className="hidden sm:inline">{call.status}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section className="w-full py-20 px-6 md:px-12 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Phone size={16} />
            24/7 Voice AI Assistance
          </div>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-foreground">
            See how our AI handles every call
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our AI handles all calls 24/7, automatically categorizing and routing them based on urgency and type
          </p>
        </div>

        {/* Moving call tiles - 3 rows */}
        <div className="space-y-6">
          {rows.map((rowCalls, rowIndex) => {
            if (rowCalls.length === 0) return null;
            
            return (
              <div key={rowIndex} className="relative">
                <div className="overflow-hidden">
                  <div 
                    className="flex gap-4 animate-scroll-right"
                    style={{
                      animationDuration: `${25 + rowIndex * 3}s`,
                      animationDirection: rowIndex % 2 === 0 ? 'normal' : 'reverse'
                    }}
                  >
                    {/* Duplicate tiles for seamless loop */}
                    {[...rowCalls, ...rowCalls, ...rowCalls].map((call, index) => (
                      <CallTile key={`${call.id}-${index}-row-${rowIndex}`} call={call} index={index} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
};

export default VoiceCallDemo;