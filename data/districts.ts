import type React from 'react';
import {
  FinancialIcon,
  HealthcareIcon,
  UrbanPlanningIcon,
  LogisticsIcon,
  SocialMetricsIcon,
  EnvironmentalIcon,
} from '../components/Icons';

/** A building inside a 4 x 4 tile plot. x and y are tiles from the plot corner, h and z are px. */
export interface Building {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  z?: number;          // extra elevation, for parts stacked on top of another building
  landmark?: boolean;  // glows in the district accent colour and carries the map label
  accent?: boolean;    // body tinted with the accent colour, no glow
  windows?: boolean;   // default true
}

export interface District {
  id: string;
  order: number;       // recommended play order, matches docs/learning/README.md
  name: string;
  shortName: string;   // used on the map label
  description: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  accent: string;      // hex, see docs/art-direction.md
  plot: { x: number; y: number }; // plot corner on the platform, in tiles
  labelOnTop?: boolean; // name sits above the landmark tower, not at the plot corner (the corner is mid city)
  buildings: Building[];
}

/** Districts a player can enter today. The others show an "Under construction" sign on the map and wait for player feedback. */
export const BUILT_IDS: string[] = ['financial'];
export const isBuilt = (d: District): boolean => BUILT_IDS.includes(d.id);

export const DISTRICTS: District[] = [
  {
    id: 'financial',
    order: 1,
    name: 'Financial District',
    shortName: 'Financial',
    description: 'Analyze market trends and economic data.',
    icon: FinancialIcon,
    accent: '#60A5FA',
    plot: { x: 1, y: 1 },
    labelOnTop: true,
    buildings: [
      { x: 1, y: 1, w: 2, d: 2, h: 120, landmark: true },
      { x: 0, y: 0.2, w: 0.8, d: 0.8, h: 70 },
      { x: 3.1, y: 0.2, w: 0.8, d: 0.8, h: 55 },
      { x: 0.1, y: 3.05, w: 1.5, d: 0.9, h: 26 },
      { x: 2.5, y: 3.05, w: 1.3, d: 0.85, h: 20 },
    ],
  },
  {
    id: 'healthcare',
    order: 2,
    name: 'Healthcare Hub',
    shortName: 'Healthcare',
    description: 'Interpret patient data and public health statistics.',
    icon: HealthcareIcon,
    accent: '#FB7185',
    plot: { x: 6, y: 1 },
    buildings: [
      { x: 0.3, y: 0.8, w: 3.4, d: 2, h: 34 },
      { x: 1.2, y: 1.6, w: 1.6, d: 0.4, h: 6, z: 34, landmark: true, windows: false },
      { x: 1.8, y: 0.9, w: 0.4, d: 1.6, h: 6, z: 34, landmark: true, windows: false },
      { x: 2.6, y: 2.9, w: 1.1, d: 1, h: 80 },
      { x: 0.3, y: 3, w: 1.2, d: 0.9, h: 22 },
    ],
  },
  {
    id: 'urban',
    order: 3,
    name: 'Urban Planning Dept.',
    shortName: 'Urban Planning',
    description: 'Use geospatial data to design a better city.',
    icon: UrbanPlanningIcon,
    accent: '#FBBF24',
    plot: { x: 11, y: 1 },
    buildings: [
      { x: 0.2, y: 0.2, w: 1.5, d: 1.5, h: 40 },
      { x: 2.3, y: 0.2, w: 1.5, d: 1.5, h: 52 },
      { x: 0.2, y: 2.3, w: 1.5, d: 1.5, h: 30 },
      { x: 2.3, y: 2.3, w: 1.5, d: 1.5, h: 86, landmark: true },
    ],
  },
  {
    id: 'logistics',
    order: 4,
    name: 'Logistics Center',
    shortName: 'Logistics',
    description: 'Optimize supply chains and delivery routes.',
    icon: LogisticsIcon,
    accent: '#FB923C',
    plot: { x: 1, y: 6 },
    buildings: [
      { x: 0.1, y: 0.2, w: 3.8, d: 1, h: 26 },
      { x: 0.1, y: 1.5, w: 3.8, d: 1, h: 26 },
      { x: 0.2, y: 3, w: 0.9, d: 0.9, h: 14, accent: true, windows: false },
      { x: 1.3, y: 3, w: 0.9, d: 0.9, h: 14, accent: true, windows: false },
      { x: 3.2, y: 2.9, w: 0.7, d: 0.7, h: 90, landmark: true, windows: false },
      { x: 1.0, y: 3.05, w: 2.9, d: 0.4, h: 5, z: 90, landmark: true, windows: false },
    ],
  },
  {
    id: 'social',
    order: 5,
    name: 'Social Metrics Bureau',
    shortName: 'Social Metrics',
    description: 'Gauge public opinion and social media sentiment.',
    icon: SocialMetricsIcon,
    accent: '#C084FC',
    plot: { x: 6, y: 6 },
    buildings: [
      { x: 1, y: 1, w: 2, d: 2, h: 50 },
      { x: 1.4, y: 1.4, w: 1.2, d: 1.2, h: 40, z: 50 },
      { x: 1.75, y: 1.75, w: 0.5, d: 0.5, h: 50, z: 90, landmark: true, windows: false },
      { x: 0.1, y: 0.1, w: 0.8, d: 0.8, h: 30 },
      { x: 3.1, y: 0.1, w: 0.8, d: 0.8, h: 36 },
      { x: 3, y: 3, w: 0.9, d: 0.9, h: 24 },
    ],
  },
  {
    id: 'environmental',
    order: 6,
    name: 'Environmental Watch',
    shortName: 'Environment',
    description: 'Monitor pollution levels and climate data.',
    icon: EnvironmentalIcon,
    accent: '#4ADE80',
    plot: { x: 11, y: 6 },
    buildings: [
      { x: 0.2, y: 0.3, w: 1.6, d: 1.2, h: 24 },
      { x: 3.2, y: 0.4, w: 0.3, d: 0.3, h: 84, landmark: true, windows: false },
      { x: 2.5, y: 0.45, w: 1.7, d: 0.2, h: 4, z: 84, landmark: true, windows: false },
      { x: 0.3, y: 2.6, w: 1, d: 1, h: 6, accent: true, windows: false },
      { x: 1.6, y: 2.6, w: 1, d: 1, h: 6, accent: true, windows: false },
      { x: 2.9, y: 2.6, w: 1, d: 1, h: 6, accent: true, windows: false },
    ],
  },
];
