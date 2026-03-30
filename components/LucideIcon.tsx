
import React from 'react';
import { 
  Handshake, 
  Link, 
  TrendingUp, 
  Sprout, 
  Coins, 
  Settings,
  Zap,
  Laptop,
  Hospital,
  GraduationCap,
  Truck,
  Globe,
  HelpCircle
} from 'lucide-react';

interface LucideIconProps {
  name: string;
  size?: number;
  className?: string;
  color?: string;
}

const LucideIcon: React.FC<LucideIconProps> = ({ name, size = 24, className, color }) => {
  switch (name) {
    case 'TRADE':
      return <Handshake size={size} className={className} color={color} />;
    case 'PARTNERSHIP':
      return <Link size={size} className={className} color={color} />;
    case 'GROWTH':
      return <TrendingUp size={size} className={className} color={color} />;
    case 'AGRICULTURE':
      return <Sprout size={size} className={className} color={color} />;
    case 'INVESTMENT':
      return <Coins size={size} className={className} color={color} />;
    case 'STRATEGY':
      return <Settings size={size} className={className} color={color} />;
    case 'ENERGY':
      return <Zap size={size} className={className} color={color} />;
    case 'TECH':
      return <Laptop size={size} className={className} color={color} />;
    case 'HEALTH':
      return <Hospital size={size} className={className} color={color} />;
    case 'EDUCATION':
      return <GraduationCap size={size} className={className} color={color} />;
    case 'TRANSPORT':
      return <Truck size={size} className={className} color={color} />;
    case 'ENVIRONMENT':
      return <Globe size={size} className={className} color={color} />;
    default:
      return <HelpCircle size={size} className={className} color={color} />;
  }
};

export default LucideIcon;
