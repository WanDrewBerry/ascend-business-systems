import {
  UsersRound,
  Workflow,
  MonitorSmartphone,
  Clapperboard,
  Megaphone,
  ChartNoAxesCombined,
} from "lucide-react";

// Core business capabilities
export const services = [
  {
    id: "crm-business-systems",
    number: "01",
    icon: UsersRound,
    category: "CRM & Business Systems",
    title: "Build stronger, more connected businesses.",
    description:
      "Explore business systems that help organize information, manage customer relationships, improve internal processes, and support everyday operations.",
    offerings: [
      "CRM Setup & Configuration",
      "Lead & Sales Pipelines",
      "Appointment & Booking Systems",
      "Customer Support Workflows",
      "Business Management Systems",
      "Custom Business Processes",
    ],
  },
  {
    id: "automation-ai",
    number: "02",
    icon: Workflow,
    category: "Automation & AI",
    title: "Create smarter ways of working.",
    description:
      "Explore automation, artificial intelligence, and connected technologies that simplify processes, reduce manual work, and support evolving business requirements.",
    offerings: [
      "Business Workflow Automation",
      "AI-Assisted Workflows",
      "Application Integrations",
      "Email & Notification Automation",
      "AI-Powered Business Solutions",
      "Custom Automation Solutions",
    ],
  },
  {
    id: "web-ecommerce",
    number: "03",
    icon: MonitorSmartphone,
    category: "Web & E-commerce",
    title: "Bring digital ideas to life.",
    description:
      "Explore websites, applications, online stores, and digital experiences designed around your business objectives, customer needs, and unique requirements.",
    offerings: [
      "Business Website Development",
      "Landing Pages & Funnels",
      "E-commerce Websites",
      "Custom Web Applications",
      "UI/UX Design",
      "Digital Product Development",
    ],
  },
  {
    id: "creative-video-production",
    number: "04",
    icon: Clapperboard,
    category: "Creative & Video Production",
    title: "Transform ideas into meaningful content.",
    description:
      "Bring creative concepts to life through visual communication, branded content, and digital media tailored to your audience and business objectives.",
    offerings: [
      "Video Editing & Production",
      "Short-Form Social Videos",
      "Motion Graphics",
      "Promotional Content",
      "Graphic Design",
      "Creative Content Development",
    ],
  },
  {
    id: "social-media-marketing",
    number: "05",
    icon: Megaphone,
    category: "Social Media & Marketing",
    title: "Strengthen your brand and digital presence.",
    description:
      "Explore marketing and communication solutions that help businesses connect with audiences, build awareness, and support growth opportunities.",
    offerings: [
      "Social Media Management",
      "Content Planning & Scheduling",
      "Campaign Coordination",
      "Marketing Automation",
      "Digital Marketing Support",
      "Brand & Content Strategy",
    ],
  },
  {
    id: "analytics-optimization",
    number: "06",
    icon: ChartNoAxesCombined,
    category: "Analytics & Optimization",
    title: "Turn information into meaningful improvements.",
    description:
      "Explore reporting, analytics, and optimization solutions that help businesses understand performance, identify opportunities, and make better-informed decisions.",
    offerings: [
      "Business Dashboards",
      "Automated Reporting",
      "Performance Monitoring",
      "Website & SEO Optimization",
      "Business Data Analysis",
      "Process & System Optimization",
    ],
  },
];

// Additional inquiry options for the contact form
export const additionalServiceOptions = [
  {
    id: "technical-ongoing-support",
    category: "Technical & Ongoing Support",
    offerings: [
      "System Maintenance",
      "Technical Troubleshooting",
      "Website & System Updates",
      "Workflow Improvements",
      "Integration Support",
      "Continuous System Optimization",
    ],
  },
  {
    id: "multiple-services",
    category: "Multiple Services",
    offerings: [],
  },
  {
    id: "business-consultation",
    category: "Business Consultation & Discovery",
    offerings: [
      "Business Requirements Discovery",
      "Business Process Assessment",
      "Digital Solution Planning",
      "Project Scope Definition",
      "Technology & Solution Consultation",
      "Exploring New Business Ideas",
    ],
  },
  {
    id: "other",
    category: "Custom Solution / Unique Requirement",
    offerings: [],
  },
  {
    id: "not-sure-yet",
    category: "Not Sure Yet",
    offerings: [],
  },
];

// Combined service options for the contact form
export const contactServices = [
  ...services,
  ...additionalServiceOptions,
];

// Engagement type options
export const engagementTypes = [
  {
    id: "project",
    label: "Project Services",
  },
  {
    id: "ongoing-support",
    label: "Ongoing Support",
  },
  {
    id: "consultation",
    label: "Consultation & Discovery",
  },
  {
    id: "combined",
    label: "Combined / Flexible Engagement",
  },
  {
    id: "not-sure-yet",
    label: "Not Sure Yet",
  },
];

// Find a service using its ID
export function getServiceById(id) {
  return contactServices.find(
    (service) => service.id === id
  );
}