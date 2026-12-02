import { VaastuArea } from '../types';

export const VAASTU_AREAS: VaastuArea[] = [
  // OFFICE AREAS (PDF Pages 1–2)
  {
    name: 'Office Entrance',
    category: 'office',
    ranges: [
      { min: 0, max: 21, result: 'Favourable' },
      { min: 22, max: 66, result: 'Not Favourable' },
      { min: 67, max: 112, result: 'Favourable' },
      { min: 113, max: 202, result: 'Neutral' },
      { min: 203, max: 246, result: 'Not Favourable' },
      { min: 247, max: 337, result: 'Neutral' },
      { min: 338, max: 360, result: 'Favourable' },
    ],
  },
  {
    name: 'Office Reception',
    category: 'office',
    ranges: [
      { min: 0, max: 111, result: 'Favourable' },
      { min: 112, max: 201, result: 'Neutral' },
      { min: 202, max: 246, result: 'Not Favourable' },
      { min: 247, max: 337, result: 'Neutral' },
      { min: 338, max: 360, result: 'Favourable' },
    ],
  },
  {
    name: 'Pooja Room',
    category: 'office',
    ranges: [
      { min: 0, max: 21, result: 'Neutral' },
      { min: 22, max: 66, result: 'Favourable' },
      { min: 67, max: 201, result: 'Neutral' },
      { min: 202, max: 247, result: 'Not Favourable' },
      { min: 248, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Chief Executive Cabin',
    category: 'office',
    ranges: [
      { min: 0, max: 21, result: 'Neutral' },
      { min: 22, max: 66, result: 'Not Favourable' },
      { min: 67, max: 201, result: 'Neutral' },
      { min: 202, max: 246, result: 'Favourable' },
      { min: 247, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Staircase',
    category: 'office',
    ranges: [
      { min: 0, max: 22, result: 'Neutral' },
      { min: 23, max: 66, result: 'Not Favourable' },
      { min: 67, max: 157, result: 'Neutral' },
      { min: 158, max: 202, result: 'Favourable' },
      { min: 203, max: 246, result: 'Neutral' },
      { min: 247, max: 292, result: 'Favourable' },
      { min: 293, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Pantry',
    category: 'office',
    ranges: [
      { min: 0, max: 112, result: 'Neutral' },
      { min: 113, max: 156, result: 'Favourable' },
      { min: 157, max: 291, result: 'Neutral' },
      { min: 292, max: 337, result: 'Not Favourable' },
      { min: 338, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Basement',
    category: 'office',
    ranges: [
      { min: 0, max: 22, result: 'Favourable' },
      { min: 23, max: 67, result: 'Not Favourable' },
      { min: 68, max: 112, result: 'Favourable' },
      { min: 113, max: 201, result: 'Neutral' },
      { min: 202, max: 246, result: 'Not Favourable' },
      { min: 247, max: 336, result: 'Neutral' },
      { min: 337, max: 360, result: 'Favourable' },
    ],
  },
  {
    name: 'Marketing and Accounts Team',
    category: 'office',
    ranges: [
      { min: 0, max: 111, result: 'Neutral' },
      { min: 112, max: 157, result: 'Not Favourable' },
      { min: 158, max: 292, result: 'Neutral' },
      { min: 293, max: 336, result: 'Favourable' },
      { min: 337, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Office IT and Server Room',
    category: 'office',
    ranges: [
      { min: 0, max: 112, result: 'Neutral' },
      { min: 113, max: 157, result: 'Favourable' },
      { min: 158, max: 292, result: 'Neutral' },
      { min: 293, max: 337, result: 'Not Favourable' },
      { min: 338, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Gate',
    category: 'office',
    ranges: [
      { min: 0, max: 111, result: 'Neutral' },
      { min: 112, max: 157, result: 'Not Favourable' },
      { min: 158, max: 291, result: 'Neutral' },
      { min: 292, max: 337, result: 'Favourable' },
      { min: 338, max: 360, result: 'Neutral' },
    ],
  },

  // HOME ROOMS (PDF Pages 3–4)
  {
    name: 'Bedroom',
    category: 'home',
    ranges: [
      { min: 0, max: 111, result: 'Neutral' },
      { min: 112, max: 157, result: 'Not Favourable' },
      { min: 158, max: 201, result: 'Neutral' },
      { min: 202, max: 246, result: 'Favourable' },
      { min: 247, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Pooja Room',
    category: 'home',
    ranges: [
      { min: 0, max: 21, result: 'Neutral' },
      { min: 22, max: 66, result: 'Favourable' },
      { min: 67, max: 111, result: 'Neutral' },
      { min: 112, max: 157, result: 'Not Favourable' },
      { min: 158, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Bathroom',
    category: 'home',
    ranges: [
      { min: 0, max: 111, result: 'Neutral' },
      { min: 112, max: 157, result: 'Favourable' },
      { min: 158, max: 201, result: 'Neutral' },
      { min: 202, max: 247, result: 'Not Favourable' },
      { min: 248, max: 291, result: 'Neutral' },
      { min: 292, max: 337, result: 'Favourable' },
      { min: 338, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Drawing Room',
    category: 'home',
    ranges: [
      { min: 0, max: 21, result: 'Favourable' },
      { min: 22, max: 66, result: 'Neutral' },
      { min: 67, max: 112, result: 'Favourable' },
      { min: 113, max: 156, result: 'Not Favourable' },
      { min: 157, max: 337, result: 'Neutral' },
      { min: 338, max: 360, result: 'Favourable' },
    ],
  },
  {
    name: 'Guest Room',
    category: 'home',
    ranges: [
      { min: 0, max: 200, result: 'Neutral' },
      { min: 201, max: 246, result: 'Not Favourable' },
      { min: 247, max: 292, result: 'Neutral' },
      { min: 293, max: 336, result: 'Favourable' },
      { min: 337, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Children Room',
    category: 'home',
    ranges: [
      { min: 0, max: 202, result: 'Neutral' },
      { min: 203, max: 246, result: 'Not Favourable' },
      { min: 247, max: 336, result: 'Favourable' },
      { min: 337, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Kitchen',
    category: 'home',
    ranges: [
      { min: 0, max: 111, result: 'Neutral' },
      { min: 112, max: 156, result: 'Favourable' },
      { min: 157, max: 202, result: 'Neutral' },
      { min: 203, max: 246, result: 'Not Favourable' },
      { min: 247, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Balcony',
    category: 'home',
    ranges: [
      { min: 0, max: 21, result: 'Neutral' },
      { min: 22, max: 112, result: 'Favourable' },
      { min: 113, max: 157, result: 'Not Favourable' },
      { min: 158, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Staircase',
    category: 'home',
    ranges: [
      { min: 0, max: 157, result: 'Neutral' },
      { min: 158, max: 247, result: 'Favourable' },
      { min: 248, max: 292, result: 'Neutral' },
      { min: 293, max: 336, result: 'Not Favourable' },
      { min: 337, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Dining Room',
    category: 'home',
    ranges: [
      { min: 0, max: 111, result: 'Neutral' },
      { min: 112, max: 157, result: 'Not Favourable' },
      { min: 158, max: 246, result: 'Neutral' },
      { min: 247, max: 291, result: 'Favourable' },
      { min: 292, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Study Room',
    category: 'home',
    ranges: [
      { min: 0, max: 21, result: 'Neutral' },
      { min: 22, max: 112, result: 'Favourable' },
      { min: 113, max: 156, result: 'Not Favourable' },
      { min: 157, max: 360, result: 'Neutral' },
    ],
  },
  {
    name: 'Servant Room',
    category: 'home',
    ranges: [
      { min: 0, max: 112, result: 'Neutral' },
      { min: 113, max: 157, result: 'Favourable' },
      { min: 158, max: 202, result: 'Neutral' },
      { min: 203, max: 291, result: 'Not Favourable' },
      { min: 292, max: 360, result: 'Neutral' },
    ],
  },
];

export function getDirectionLabel(deg: number): string {
  const d = ((deg % 360) + 360) % 360;
  if (d >= 337.5 || d < 22.5) return 'North (N)';
  if (d < 67.5) return 'North-East (NE / Ishanya)';
  if (d < 112.5) return 'East (E / Purva)';
  if (d < 157.5) return 'South-East (SE / Agneya)';
  if (d < 202.5) return 'South (S / Dakshina)';
  if (d < 247.5) return 'South-West (SW / Nairutya)';
  if (d < 292.5) return 'West (W / Paschima)';
  return 'North-West (NW / Vayavya)';
}

export function evaluateVaastuDegree(area: VaastuArea, degree: number) {
  const d = Math.round(((degree % 360) + 360) % 360);
  const match = area.ranges.find((r) => d >= r.min && d <= r.max);
  return match?.result ?? 'Neutral';
}
