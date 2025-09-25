
import React from 'react';
import { Building2 } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
        <Building2 size={16} className="text-primary-foreground" />
      </div>
      <span className="text-xl font-semibold tracking-tight text-foreground">
        The Havia
      </span>
    </div>
  );
};

export default Logo;
