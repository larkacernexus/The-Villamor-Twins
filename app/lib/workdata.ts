// lib/workdata.ts

export interface Project {
  slug: string;
  category: string;
  title: string;
  client: string;
  description: string;
  challenge: string;
  solution: string;
  results: { metric: string; value: string }[];
  technologies: string[];
  duration: string;
  complexity: string;
  color: string;
  fullStory: string;
}

export const projects: Project[] = [
  {
    slug: "retail-revolution",
    category: "E-commerce Platform",
    title: "Retail Revolution",
    client: "Confidential Fashion Group",
    description: "A complete architectural overhaul of a legacy retail system into a high-conversion omnichannel powerhouse.",
    challenge: "The client was struggling with a decade-old monolithic architecture that couldn't handle peak traffic during seasonal sales. Mobile conversion was below 1.5%, and data synchronization between physical stores and the web was delayed by up to 4 hours.",
    solution: "Larkacer Nexus engineered a headless commerce ecosystem. By decoupling the frontend from the backend and implementing a real-time event bus, we ensured sub-second synchronization and a lightning-fast user experience across all devices.",
    results: [
      { metric: "Revenue Growth", value: "40%" },
      { metric: "Mobile Conversion", value: "65%" },
      { metric: "Latency Reduction", value: "-60%" },
      { metric: "Sync Speed", value: "Real-time" }
    ],
    technologies: ["React", "Node.js", "AWS", "Redis", "GraphQL"],
    duration: "Q1 2025",
    complexity: "High-Scale",
    color: "from-slate-800 to-slate-900",
    fullStory: "Our engagement began with a deep audit of the existing infrastructure. We identified that the primary bottleneck wasn't the server capacity, but the database locking mechanisms during high-concurrency checkout events. The transition to a distributed micro-services architecture allowed the client to scale specific parts of the app during sales without over-provisioning resources."
  },
  {
    slug: "operational-excellence",
    category: "Enterprise Portal",
    title: "Operational Excellence",
    client: "Industrial Systems Inc.",
    description: "Internal business intelligence nexus that unified fragmented manufacturing workflows.",
    challenge: "Manual data entry across three different factories led to a 12% error rate in reporting. Management had no real-time view of production status, leading to inventory bottlenecks.",
    solution: "We deployed a custom Enterprise Portal that integrated directly with factory-floor IoT sensors. This created a 'Single Pane of Glass' for the executive team to monitor production, logistics, and quality control in real-time.",
    results: [
      { metric: "Efficiency Gain", value: "60%" },
      { metric: "Error Reduction", value: "75%" },
      { metric: "Cost Recovery", value: "$120K/yr" }
    ],
    technologies: ["Next.js", "Python", "PostgreSQL", "Docker"],
    duration: "Q2 2025",
    complexity: "Enterprise",
    color: "from-blue-900 to-indigo-950",
    fullStory: "The solution involved building custom API wrappers for legacy industrial hardware. By normalizing the data stream, we allowed the client to apply predictive analytics to their maintenance schedule, preventing costly downtime before it happened."
  }
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}