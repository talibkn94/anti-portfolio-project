export interface Skill {
  name: string;
  icon: string;
  level: number;
  category: string;
}

export const skillCategories = [
  "Backend Engineering",
  "Fintech & Payments",
  "Streaming & OTT",
  "Cloud & DevOps",
  "Databases & Messaging",
  "Frontend & UI",
  "System Design",
];

export const skills: Skill[] = [
  { name: "Java", icon: "java", level: 95, category: "Backend Engineering" },
  { name: "Spring Boot", icon: "springboot", level: 95, category: "Backend Engineering" },
  { name: "Hibernate/JPA", icon: "hibernate", level: 90, category: "Backend Engineering" },
  { name: "REST APIs", icon: "api", level: 95, category: "Backend Engineering" },
  { name: "Microservices", icon: "microservices", level: 92, category: "Backend Engineering" },
  { name: "Spring Security", icon: "spring", level: 88, category: "Backend Engineering" },
  { name: "Gradle", icon: "gradle", level: 85, category: "Backend Engineering" },
  { name: "Maven", icon: "maven", level: 85, category: "Backend Engineering" },
  { name: "Stripe", icon: "stripe", level: 92, category: "Fintech & Payments" },
  { name: "Paystack", icon: "paystack", level: 88, category: "Fintech & Payments" },
  { name: "Paddle", icon: "paddle", level: 85, category: "Fintech & Payments" },
  { name: "2C2P", icon: "2c2p", level: 82, category: "Fintech & Payments" },
  { name: "WOWZA", icon: "wowza", level: 90, category: "Streaming & OTT" },
  { name: "MUX", icon: "mux", level: 88, category: "Streaming & OTT" },
  { name: "Brightcove", icon: "brightcove", level: 85, category: "Streaming & OTT" },
  { name: "AWS", icon: "aws", level: 90, category: "Cloud & DevOps" },
  { name: "Docker", icon: "docker", level: 92, category: "Cloud & DevOps" },
  { name: "Kubernetes", icon: "kubernetes", level: 85, category: "Cloud & DevOps" },
  { name: "Jenkins", icon: "jenkins", level: 88, category: "Cloud & DevOps" },
  { name: "Grafana", icon: "grafana", level: 82, category: "Cloud & DevOps" },
  { name: "MySQL", icon: "mysql", level: 92, category: "Databases & Messaging" },
  { name: "MongoDB", icon: "mongodb", level: 88, category: "Databases & Messaging" },
  { name: "Redis", icon: "redis", level: 90, category: "Databases & Messaging" },
  { name: "Kafka", icon: "kafka", level: 85, category: "Databases & Messaging" },
  { name: "RabbitMQ", icon: "rabbitmq", level: 82, category: "Databases & Messaging" },
  { name: "Elasticsearch", icon: "elasticsearch", level: 85, category: "Databases & Messaging" },
  { name: "React", icon: "react", level: 78, category: "Frontend & UI" },
  { name: "Next.js", icon: "nextjs", level: 75, category: "Frontend & UI" },
  { name: "Angular", icon: "angular", level: 72, category: "Frontend & UI" },
  { name: "Tailwind CSS", icon: "tailwind", level: 80, category: "Frontend & UI" },
  { name: "System Design", icon: "architecture", level: 90, category: "System Design" },
  { name: "Design Patterns", icon: "patterns", level: 92, category: "System Design" },
  { name: "Distributed Systems", icon: "distributed", level: 88, category: "System Design" },
];
