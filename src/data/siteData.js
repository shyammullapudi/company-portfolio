import {
  BarChart3,
  BriefcaseBusiness,
  Globe2,
  Headset,
  Layers3,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
]

export const metrics = [
  { value: '120+', label: 'brands launched across digital channels' },
  { value: '92%', label: 'clients returning for long-term partnerships' },
  { value: '14', label: 'countries reached through design and growth work' },
]

export const serviceCards = [
  {
    title: 'Brand Strategy',
    description:
      'Positioning, messaging, and identity systems that make teams look sharper and move faster.',
    icon: Sparkles,
  },
  {
    title: 'Product Design',
    description:
      'Responsive experiences designed for clarity, conversion, and memorable interactions.',
    icon: Layers3,
  },
  {
    title: 'Growth Marketing',
    description:
      'Campaign planning, funnel optimization, and creative testing rooted in real data.',
    icon: BarChart3,
  },
  {
    title: 'Web Development',
    description:
      'Modern websites and landing pages built with performance, accessibility, and scale in mind.',
    icon: Globe2,
  },
]

export const processSteps = [
  {
    title: 'Discover',
    text: 'We map your goals, audience, and market opportunities before pixels or code.',
  },
  {
    title: 'Design',
    text: 'Our team translates strategy into structured content, visuals, and interaction patterns.',
  },
  {
    title: 'Deliver',
    text: 'We ship polished assets, reusable systems, and a roadmap your team can sustain.',
  },
]

export const valuePoints = [
  {
    title: 'Cross-functional team',
    description: 'Strategists, designers, and developers collaborating from day one.',
    icon: Workflow,
  },
  {
    title: 'Transparent delivery',
    description: 'Clear milestones, concise communication, and thoughtful documentation.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Long-term support',
    description: 'Launch is the starting line, not the finish line.',
    icon: Headset,
  },
  {
    title: 'Built for trust',
    description: 'Accessibility, consistency, and QA are part of every release.',
    icon: ShieldCheck,
  },
]

export const faqs = [
  {
    question: 'How long does a typical website project take?',
    answer:
      'Most portfolio and company sites are delivered within 3 to 6 weeks depending on scope, feedback cycles, and content readiness.',
  },
  {
    question: 'Can you work with an existing brand system?',
    answer:
      'Yes. We can extend your current design language or help refresh it where the experience needs more clarity or polish.',
  },
  {
    question: 'Do you offer ongoing support after launch?',
    answer:
      'Absolutely. We support content updates, landing page additions, analytics reviews, and iterative UX improvements.',
  },
]

export const testimonials = [
  {
    quote:
      'Their team gave our company a site that feels premium, focused, and much easier to manage.',
    name: 'Anika Rao',
    role: 'Marketing Director, NovaEdge',
  },
  {
    quote:
      'Fast execution, thoughtful design decisions, and a process our stakeholders actually enjoyed.',
    name: 'Daniel Lee',
    role: 'Founder, Signal Harbor',
  },
]
