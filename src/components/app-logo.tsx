import type { SVGProps } from 'react';
import { Briefcase } from 'lucide-react';

export default function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2">
      <Briefcase className="h-8 w-8 text-primary" />
      <span className="font-bold text-xl text-foreground">JBS Platform</span>
    </div>
  );
}
