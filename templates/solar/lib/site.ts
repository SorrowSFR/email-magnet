import {
  Sun,
  Wind,
  BatteryCharging,
  Plug,
  Building2,
  Wrench,
  ShieldCheck,
  Gauge,
  Clock,
  BadgeCheck,
  Leaf,
  HandCoins,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Renem",
  tagline: "Powering a Greener Future with Renewable Energy",
  description:
    "Solivara designs and installs solar, wind, and hybrid energy systems for homes, businesses, and communities — clean, reliable power with worry-free service.",
  url: "https://solivara.energy",
  email: "hello@solivara.energy",
  phone: "+1 (800) 555-0142",
  address: "118 Harbor Reach, Coastline District, CA 94020",
  hours: "Mon–Fri · 8am – 6pm",
  social: {
    instagram: "#",
    linkedin: "#",
    youtube: "#",
    x: "#",
  },
  // Per-page <head> metadata. Titles are combined with `site.name` via the
  // `%s · {name}` template in app/layout.tsx.
  pageMeta: {
    about: {
      title: "About",
      description:
        "Solivara designs and installs solar, wind, and hybrid energy systems with in-house crews, honest quotes, and decades-long care.",
    },
    services: {
      title: "Services",
      description:
        "Residential & commercial solar, wind energy, battery storage, EV charging, and monitoring — designed and installed by Solivara's in-house crews.",
    },
    contact: {
      title: "Contact",
      description:
        "Get a free, no-pressure consultation and a personalized savings estimate from Solivara within 24 hours.",
    },
  },
  about: {
    eyebrow: "About Solivara",
    story: [
      "Solivara started on a coastal rooftop with a simple frustration: going solar was far harder than it should be. Confusing quotes, pushy sales, and crews who vanished after install.",
      "So we built the opposite. In-house engineers and installers, transparent pricing, and a promise to monitor every system for decades. Today we power homes, businesses, and whole communities — and we still answer the phone.",
    ],
  },
  whyChooseUsEyebrow: "Why Solivara",
};

export const nav: { label: string; href: string }[] = [
  { label: "Work", href: "/services" },
  { label: "Our Mission", href: "/about#mission" },
  { label: "Contact", href: "/contact" },
  { label: "About us", href: "/about" },
];

export type Stat = { value: string; label: string };
export const stats: Stat[] = [
  { value: "50+", label: "Counties served" },
  { value: "2M", label: "kWh generated" },
  { value: "85%", label: "Avg. bill reduction" },
];

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  short: string;
  description: string;
  features: string[];
  image: string;
};

export const services: Service[] = [
  {
    id: "residential-solar",
    icon: Sun,
    title: "Residential Solar",
    short: "Rooftop solar tailored to your home and your bills.",
    description:
      "Custom rooftop photovoltaic systems engineered for your roof, your usage, and your savings goals — designed, permitted, and installed by in-house crews.",
    features: ["Custom system design", "Premium panels & inverters", "25-year performance warranty", "Net-metering setup"],
    image: "service-residential",
  },
  {
    id: "commercial-solar",
    icon: Building2,
    title: "Commercial Solar",
    short: "Cut operating costs across warehouses, offices, and sites.",
    description:
      "Scalable commercial arrays that lower operating costs and carbon footprint, with financial modeling and zero-down financing options for every business size.",
    features: ["Rooftop & ground-mount", "ROI & financing modeling", "Demand-charge reduction", "Portfolio rollouts"],
    image: "service-commercial",
  },
  {
    id: "wind-energy",
    icon: Wind,
    title: "Wind Energy",
    short: "Onshore turbines for properties with room to grow.",
    description:
      "Small and mid-scale wind turbines for rural and coastal properties, siting studies included, to capture clean power where the wind is strongest.",
    features: ["Wind resource assessment", "Turbine siting & install", "Grid-tie & off-grid", "Ongoing optimization"],
    image: "service-wind",
  },
  {
    id: "battery-storage",
    icon: BatteryCharging,
    title: "Battery Storage",
    short: "Store what you make. Keep the lights on through outages.",
    description:
      "Home and commercial battery systems that store daytime generation for night use and back you up through outages — smart, silent, and stackable.",
    features: ["Whole-home backup", "Time-of-use optimization", "Stackable capacity", "App monitoring"],
    image: "service-storage",
  },
  {
    id: "ev-charging",
    icon: Plug,
    title: "EV Charging",
    short: "Charge at home on your own clean energy.",
    description:
      "Level 2 home and workplace EV chargers that pair with your solar so you drive on sunshine — installed by certified electricians.",
    features: ["Level 2 home chargers", "Solar-synced charging", "Workplace stations", "Smart scheduling"],
    image: "service-ev",
  },
  {
    id: "monitoring-maintenance",
    icon: Wrench,
    title: "Monitoring & Maintenance",
    short: "Proactive care that keeps every system at peak output.",
    description:
      "Real-time monitoring and scheduled maintenance that catch issues before they cost you, keeping every system producing at its best for decades.",
    features: ["24/7 production monitoring", "Scheduled servicing", "Rapid response repairs", "Performance reporting"],
    image: "service-maintenance",
  },
];

export type WhyPoint = { icon: LucideIcon; title: string; text: string };
export const whyChooseUs: WhyPoint[] = [
  { icon: ShieldCheck, title: "Licensed & Insured", text: "Fully licensed, bonded, and insured crews on every job — no subcontractor surprises." },
  { icon: BadgeCheck, title: "Proven Experience", text: "Thousands of installs across homes, businesses, and community projects since day one." },
  { icon: Leaf, title: "Personalized Solutions", text: "Every system is engineered around your roof, your usage, and your savings goals." },
  { icon: Clock, title: "Fast Turnaround", text: "Streamlined permitting and in-house crews get you generating sooner." },
  { icon: Gauge, title: "Industry Warranty", text: "Best-in-class 25-year performance and workmanship coverage on every install." },
  { icon: HandCoins, title: "Flexible Financing", text: "Zero-down options and transparent quotes — savings from the very first month." },
];

export type Step = { n: string; title: string; text: string };
export const process: Step[] = [
  { n: "01", title: "Free Consultation", text: "We learn your goals and review your energy bills — no pressure, no cost." },
  { n: "02", title: "Custom Design", text: "Our engineers model your site and design a system tuned to your savings." },
  { n: "03", title: "Permitting & Install", text: "We handle every permit and our in-house crews install with care." },
  { n: "04", title: "Activation & Care", text: "We switch you on, monitor production, and keep it humming for decades." },
];

export type Testimonial = { quote: string; name: string; role: string; image: string };
export const testimonials: Testimonial[] = [
  {
    quote:
      "From consultation to switch-on, Solivara made the whole thing effortless. Our electric bill dropped 80% the first month.",
    name: "Marisol Vega",
    role: "Homeowner, Coastline",
    image: "home-testimonial-1",
  },
  {
    quote:
      "They modeled the ROI honestly and delivered exactly what they promised. Our warehouse now runs on its own roof.",
    name: "David Okoro",
    role: "Operations Director, Northgate Logistics",
    image: "home-testimonial-2",
  },
  {
    quote:
      "The team actually cared. Clean install, clear monitoring app, and real people answer the phone. Couldn't recommend more.",
    name: "Priya Nair",
    role: "Homeowner, Harbor Reach",
    image: "home-testimonial-3",
  },
];

export type FaqItem = { q: string; a: string };
export const faqs: FaqItem[] = [
  {
    q: "How much can I save with solar?",
    a: "Most of our residential customers see a 70–90% reduction in their electricity bills, and many systems pay for themselves within 6–9 years. Your free consultation includes a personalized savings estimate.",
  },
  {
    q: "Do you handle permits and paperwork?",
    a: "Yes — every permit, utility interconnection, and incentive application is handled in-house. You sign once and we take it from there.",
  },
  {
    q: "What happens during a power outage?",
    a: "With battery storage, your essential circuits keep running automatically. Without storage, grid-tied systems pause for safety, but adding a battery makes you outage-proof.",
  },
  {
    q: "How long does installation take?",
    a: "Most residential installs are completed in 1–3 days once permits clear. Commercial and hybrid projects vary, and we give you a firm timeline up front.",
  },
  {
    q: "What warranty do you offer?",
    a: "Our systems carry a 25-year performance warranty on panels plus workmanship coverage, and our monitoring catches issues before they affect output.",
  },
];

export const footerLinks: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Our Process", href: "/services#process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Residential Solar", href: "/services#residential-solar" },
      { label: "Commercial Solar", href: "/services#commercial-solar" },
      { label: "Wind Energy", href: "/services#wind-energy" },
      { label: "Battery Storage", href: "/services#battery-storage" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Get a Quote", href: "/contact" },
      { label: "FAQ", href: "/services#faq" },
      { label: "Monitoring", href: "/services#monitoring-maintenance" },
      { label: "Warranty", href: "/services" },
    ],
  },
];
