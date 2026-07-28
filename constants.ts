import { 
  Home, 
  PaintBucket, 
  Hammer, 
  Wrench, 
  LayoutDashboard, 
  BrickWall, 
  Ruler, 
  Construction, 
  Building2 
} from 'lucide-react';
import { Service, Review, FAQItem, NavLink } from './types';

export const BUSINESS_INFO = {
  name: "Atlas Construction",
  address: "123 Example Avenue, New York, NY 10001",
  phone: "(555) 010-2026",
  phoneClean: "5550102026",
  hours: "Monday–Friday, 9 AM–5 PM",
  email: "hello@example.com",
  description: "Atlas Construction is a fictional portfolio client used to demonstrate a polished construction and renovation website.",
  attributes: ["Portfolio demonstration"],
  ctaPrimary: "Call for a Free Estimate",
  ctaSecondary: "Request a Quote Online"
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'renovations',
    title: 'Home Renovations',
    description: 'Complete home makeovers tailored to your vision and budget.',
    icon: Home
  },
  {
    id: 'interior',
    title: 'Interior Remodeling',
    description: 'Transform your living spaces with modern designs and expert craftsmanship.',
    icon: LayoutDashboard
  },
  {
    id: 'exterior',
    title: 'Exterior Construction',
    description: 'Siding, roofing, and structural improvements to boost curb appeal.',
    icon: Building2
  },
  {
    id: 'kitchen-bath',
    title: 'Kitchen & Bathroom',
    description: 'Luxurious upgrades for the most important rooms in your house.',
    icon: Wrench
  },
  {
    id: 'drywall-paint',
    title: 'Drywall & Painting',
    description: 'Flawless walls and professional painting for a fresh look.',
    icon: PaintBucket
  },
  {
    id: 'flooring',
    title: 'Flooring Installation',
    description: 'Hardwood, tile, laminate, and vinyl flooring installation services.',
    icon: Ruler
  },
  {
    id: 'masonry',
    title: 'Masonry & Concrete',
    description: 'Durable driveways, walkways, patios, and foundation work.',
    icon: BrickWall
  },
  {
    id: 'repairs',
    title: 'General Repairs',
    description: 'Reliable maintenance and quick fixes for property upkeep.',
    icon: Hammer
  },
  {
    id: 'custom',
    title: 'Custom Projects',
    description: 'Unique construction solutions tailored to your specific needs.',
    icon: Construction
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarkar Ads',
    text: 'Their service is outstanding — timely, reliable, and always professional. Highly recommended!',
    rating: 5
  },
  {
    id: '2',
    author: 'Ripon Sarkar',
    text: 'They are highly professional and deliver excellent work. I highly recommend them.',
    rating: 5
  },
  {
    id: '3',
    author: 'Mj',
    text: 'They did a very good job and were reasonable. I recommend them always.',
    rating: 5
  },
  {
    id: '4',
    author: 'Md Sagar',
    text: 'Thank you very much, your service is very good for us. I hope everyone will come.',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'Do you offer free estimates?',
    answer: 'Yes, we provide free estimates for all construction and renovation projects.'
  },
  {
    id: 'f2',
    question: 'Which areas do you serve?',
    answer: 'We serve Jamaica, Queens, and surrounding NYC neighborhoods.'
  },
  {
    id: 'f3',
    question: 'Do you handle both residential and commercial construction?',
    answer: 'Yes, we work on residential homes, small businesses, and commercial projects.'
  },
  {
    id: 'f4',
    question: 'Are you licensed and insured?',
    answer: 'Yes, we are fully licensed and insured for all construction services.'
  },
  {
    id: 'f5',
    question: 'Do you take on small jobs or repairs?',
    answer: 'Yes, we handle everything from small repairs to major renovations and full projects.'
  }
];
