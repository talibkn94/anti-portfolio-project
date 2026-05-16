export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Senior Backend Engineer",
    company: "Enterprise SaaS Platform",
    period: "2023 — Present",
    type: "Fintech & SaaS",
    description: "Architecting scalable backend systems for fintech and SaaS platforms with multi-gateway payment infrastructure and real-time analytics.",
    achievements: [
      "Built production-grade microservices handling 20K+ daily events",
      "Reduced API latency from 400ms to 80ms (80% improvement)",
      "Integrated Stripe, Paystack, Paddle & 2C2P payment gateways",
      "Designed subscription billing with proration & retry mechanisms",
      "Built wallet management system with real-time balance tracking",
    ],
    techStack: ["java", "springboot", "docker", "kubernetes", "aws", "kafka", "redis", "mysql", "stripe"],
    metrics: [
      { label: "Daily Events", value: "20K+" },
      { label: "Latency Reduction", value: "80%" },
      { label: "Microservices", value: "6+" },
      { label: "Uptime", value: "99.9%" },
    ],
  },
  {
    id: 2,
    role: "Backend Engineer — OTT & Streaming",
    company: "Streaming Infrastructure",
    period: "2022 — 2023",
    type: "Streaming & Media",
    description: "Built OTT streaming platforms with live and VOD capabilities, supporting thousands of concurrent viewers with real-time analytics.",
    achievements: [
      "Built OTT streaming systems supporting 10K+ concurrent viewers",
      "Integrated WOWZA, MUX & Brightcove streaming APIs",
      "Implemented live-to-VOD workflows with CDN optimization",
      "Built real-time streaming analytics dashboard",
      "Engineered concurrent viewer scaling architecture",
    ],
    techStack: ["java", "springboot", "aws", "redis", "mongodb", "elasticsearch", "docker"],
    metrics: [
      { label: "Concurrent Viewers", value: "10K+" },
      { label: "Stream Uptime", value: "99.95%" },
      { label: "CDN Latency", value: "<50ms" },
      { label: "VOD Library", value: "5K+" },
    ],
  },
  {
    id: 3,
    role: "Backend Developer",
    company: "Cloud-Native Startup",
    period: "2021 — 2022",
    type: "Cloud & Microservices",
    description: "Developed cloud-native microservices and distributed systems with event-driven architecture on AWS.",
    achievements: [
      "Developed 6+ Dockerized microservices on AWS",
      "Implemented event-driven architecture with Kafka & RabbitMQ",
      "Built CI/CD pipelines with Jenkins for automated deployments",
      "Designed scalable SaaS CMS backend platform",
      "Implemented OAuth2/JWT authentication systems",
    ],
    techStack: ["java", "springboot", "docker", "jenkins", "aws", "rabbitmq", "mysql", "grafana"],
    metrics: [
      { label: "Services Built", value: "6+" },
      { label: "Deploy Frequency", value: "Daily" },
      { label: "Test Coverage", value: "85%" },
      { label: "Build Time", value: "<3min" },
    ],
  },
];
