import {
  Sparkles,
  Droplets,
  ShieldCheck,
  Gem,
  CarFront,
  CalendarClock,
} from 'lucide-react'

export const services = [
  {
    id: 'exterior-detail',
    icon: Droplets,
    name: 'Exterior Detail',
    description:
      'A meticulous hand wash, clay bar treatment, and machine polish that lifts contaminants and restores depth and clarity to your paintwork.',
    features: ['Hand wash & decontamination', 'Clay bar treatment', 'Wheels, tyres & arches', 'Glass & trim finishing'],
  },
  {
    id: 'interior-detail',
    icon: Sparkles,
    name: 'Interior Detail',
    description:
      'Deep cleaning for every surface — seats, carpets, dash and door cards — leaving your cabin feeling, and smelling, brand new.',
    features: ['Steam & vacuum clean', 'Upholstery & carpet shampoo', 'Dash, console & vents', 'Leather conditioning'],
  },
  {
    id: 'paint-protection',
    icon: ShieldCheck,
    name: 'Paint Protection',
    description:
      'A durable synthetic sealant applied over freshly corrected paint, shielding your vehicle from UV, road grime and the elements.',
    features: ['6–12 month durability', 'Enhanced gloss & slickness', 'UV & oxidation resistance', 'Easier ongoing maintenance'],
  },
  {
    id: 'ceramic-coating',
    icon: Gem,
    name: 'Ceramic Coating',
    description:
      'Professional-grade ceramic protection for owners who want the longest-lasting shine, hydrophobic finish and maximum resale value.',
    features: ['Multi-year protection', 'Hydrophobic, self-cleaning finish', 'Chemical & scratch resistance', 'Showroom-deep gloss'],
  },
  {
    id: 'full-vehicle-detail',
    icon: CarFront,
    name: 'Full Vehicle Detail',
    description:
      'The complete transformation — interior and exterior detailing combined into one comprehensive service for a true end-to-end refresh.',
    features: ['Full interior & exterior', 'Engine bay tidy-up', 'Headlight restoration', 'Final inspection walkthrough'],
  },
  {
    id: 'maintenance-detail',
    icon: CalendarClock,
    name: 'Maintenance Detail',
    description:
      'Regular top-up details on a schedule that suits you — keeping a previously protected vehicle looking its best year-round.',
    features: ['Recommended every 4–8 weeks', 'Quick interior refresh', 'Wash & protectant top-up', 'Priority booking slots'],
  },
]
