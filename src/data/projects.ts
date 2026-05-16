export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  features: string[];
  color: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Multi-Gateway Payment Infrastructure",
    category: "Fintech",
    description: "Enterprise-grade payment processing system integrating Stripe, Paystack, Paddle & 2C2P with automatic failover, retry mechanisms, and reconciliation.",
    techStack: ["java", "springboot", "stripe", "redis", "kafka", "mysql", "docker"],
    metrics: [
      { label: "Transactions/Day", value: "50K+" },
      { label: "Success Rate", value: "99.7%" },
      { label: "Avg Latency", value: "120ms" },
      { label: "Gateways", value: "4" },
    ],
    features: ["Multi-gateway routing", "Automatic failover", "Payment reconciliation", "Webhook processing", "Retry mechanisms"],
    color: "#00d4ff",
  },
  {
    id: 2,
    title: "OTT Streaming Platform",
    category: "Streaming",
    description: "Full-scale OTT platform with live streaming, VOD, real-time analytics, and concurrent viewer scaling using WOWZA, MUX & Brightcove.",
    techStack: ["java", "springboot", "aws", "redis", "mongodb", "elasticsearch"],
    metrics: [
      { label: "Concurrent Users", value: "10K+" },
      { label: "Stream Uptime", value: "99.95%" },
      { label: "VOD Content", value: "5K+" },
      { label: "CDN Latency", value: "<50ms" },
    ],
    features: ["Live streaming", "VOD management", "Real-time analytics", "CDN optimization", "Adaptive bitrate"],
    color: "#a855f7",
  },
  {
    id: 3,
    title: "Subscription Billing Platform",
    category: "Fintech",
    description: "Comprehensive subscription management with proration logic, usage-based billing, trial management, and automated invoicing.",
    techStack: ["java", "springboot", "stripe", "mysql", "redis", "kafka"],
    metrics: [
      { label: "Active Subs", value: "25K+" },
      { label: "Billing Accuracy", value: "99.99%" },
      { label: "Churn Reduction", value: "15%" },
      { label: "Plans Managed", value: "50+" },
    ],
    features: ["Proration logic", "Usage-based billing", "Trial management", "Auto-invoicing", "Plan migrations"],
    color: "#10b981",
  },
  {
    id: 4,
    title: "Wallet Management System",
    category: "Fintech",
    description: "Real-time digital wallet with balance tracking, P2P transfers, top-ups, and transaction history with audit logging.",
    techStack: ["java", "springboot", "redis", "mysql", "kafka", "docker"],
    metrics: [
      { label: "Daily Txns", value: "30K+" },
      { label: "Balance Accuracy", value: "100%" },
      { label: "P2P Speed", value: "<200ms" },
      { label: "Users", value: "15K+" },
    ],
    features: ["Real-time balance", "P2P transfers", "Top-up system", "Audit logging", "Fraud detection"],
    color: "#ec4899",
  },
  {
    id: 5,
    title: "Real-time Analytics Dashboard",
    category: "Analytics",
    description: "Real-time data analytics platform with streaming data pipelines, live dashboards, and customizable metric tracking.",
    techStack: ["java", "springboot", "kafka", "elasticsearch", "redis", "grafana"],
    metrics: [
      { label: "Events/Sec", value: "5K+" },
      { label: "Dashboard Latency", value: "<100ms" },
      { label: "Data Points/Day", value: "20M+" },
      { label: "Queries/Min", value: "1K+" },
    ],
    features: ["Real-time streaming", "Custom dashboards", "Alerting system", "Data aggregation", "Export APIs"],
    color: "#f59e0b",
  },
  {
    id: 6,
    title: "SaaS CMS Platform",
    category: "SaaS",
    description: "Multi-tenant CMS platform with content versioning, role-based access, API-first architecture, and plugin system.",
    techStack: ["java", "springboot", "mysql", "mongodb", "redis", "docker", "aws"],
    metrics: [
      { label: "Tenants", value: "100+" },
      { label: "API Response", value: "<80ms" },
      { label: "Content Items", value: "500K+" },
      { label: "Uptime", value: "99.9%" },
    ],
    features: ["Multi-tenancy", "Content versioning", "RBAC", "Plugin system", "API-first"],
    color: "#06b6d4",
  },
  {
    id: 7,
    title: "Live Sports Streaming Backend",
    category: "Streaming",
    description: "High-performance backend for live sports streaming with real-time score updates, concurrent viewer management, and adaptive streaming.",
    techStack: ["java", "springboot", "aws", "redis", "kafka", "elasticsearch"],
    metrics: [
      { label: "Peak Viewers", value: "10K+" },
      { label: "Score Latency", value: "<1s" },
      { label: "Stream Quality", value: "4K" },
      { label: "Events Processed", value: "20K+/day" },
    ],
    features: ["Live streaming", "Real-time scores", "Viewer scaling", "Adaptive bitrate", "DVR capability"],
    color: "#8b5cf6",
  },
];
