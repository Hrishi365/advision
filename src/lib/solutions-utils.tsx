import React from 'react';
import { Columns, Bus, ShoppingBag, Store, Signpost, MonitorPlay, Paintbrush } from "lucide-react";

/**
 * Shared custom icons for the advertising deliverables.
 */
export const BillboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="18" height="10" x="3" y="3" rx="1" />
    <path d="M7 13v5" />
    <path d="M17 13v5" />
    <path d="M12 13v5" />
    <path d="M5 18h14" />
  </svg>
);

export const BusShelterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 18h16" />
    <path d="M5 18v-8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8" />
    <path d="M8 12h8" />
    <path d="M2 18h2" />
    <path d="M20 18h2" />
  </svg>
);

/**
 * shared mapping logic to ensure consistency between Admin and Frontend.
 */
export const getIconForSolution = (title: string = '') => {
  const lower = title.toLowerCase();
  if (lower.includes('billboard')) return <BillboardIcon className="w-5 h-5" />;
  if (lower.includes('unipole') || lower.includes('monopole')) return <Columns className="w-5 h-5" />;
  if (lower.includes('bus shelter') || lower.includes('bus q shelter') || lower.includes('q shelter')) return <BusShelterIcon className="w-5 h-5" />;
  if (lower.includes('pole kiosk')) return <Signpost className="w-5 h-5" />;
  if (lower.includes('transit') || lower.includes('auto') || lower.includes('bus')) return <Bus className="w-5 h-5" />;
  if (lower.includes('mall')) return <ShoppingBag className="w-5 h-5" />;
  if (lower.includes('led')) return <MonitorPlay className="w-5 h-5" />;
  if (lower.includes('wall')) return <Paintbrush className="w-5 h-5" />;
  return <Store className="w-5 h-5" />;
};
