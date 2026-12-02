import {
  BookOpen,
  Database,
  FlaskConical,
  HeartPulse,
  Landmark,
  LayoutDashboard,
  Presentation,
  Recycle,
  Scale,
  Settings,
  SlidersHorizontal,
} from 'lucide-react';

export const NAV_ITEMS = [
  { to: '/', label: 'Overview', short: 'Overview', icon: LayoutDashboard },
  { to: '/chemicals', label: 'Chemicals', short: 'Chemicals', icon: FlaskConical },
  { to: '/health', label: 'Health Impact', short: 'Health', icon: HeartPulse },
  { to: '/waste', label: 'Waste and E-waste', short: 'Waste', icon: Recycle },
  { to: '/scenario', label: 'Scenario Lab', short: 'Scenario', icon: SlidersHorizontal },
  { to: '/cases', label: 'Case Library', short: 'Cases', icon: BookOpen },
  { to: '/governance', label: 'Governance Tracker', short: 'Govern', icon: Landmark },
  { to: '/ethics', label: 'Ethics Toolkit', short: 'Ethics', icon: Scale },
  { to: '/register', label: 'Evidence Register', short: 'Register', icon: Database },
  { to: '/presentation', label: 'Presentation Planner', short: 'Slides', icon: Presentation },
  { to: '/settings', label: 'Settings', short: 'Settings', icon: Settings },
];
