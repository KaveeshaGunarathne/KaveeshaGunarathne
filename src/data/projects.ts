export interface Project {
  id: string
  title: string
  subtitle?: string
  overview: string
  contributions: string[]
  technologies: string[]
  images?: { src: string; alt: string; width: number; height: number }[]
  repository?: string
  demo?: string
  documentation?: string
}

export const projects: Project[] = [
  {
    id: 'eventpulse',
    title: 'EventPulse',
    subtitle: 'Distributed Event-Driven Platform',
    overview: 'A distributed event-driven platform with automated development pipelines, asynchronous messaging and application observability.',
    contributions: [
      'Prepared the Software Requirements Specification and documented system requirements.',
      'Organised the product backlog for Agile sprint planning.',
      'Configured GitHub Actions for automated testing, container builds and Azure deployment.',
      'Set up Prometheus metrics scraping and Grafana dashboards for health, latency and throughput.',
      'Implemented Kafka workflows using the Transactional Outbox pattern and idempotent consumers.',
    ],
    technologies: ['.NET 10', 'Docker', 'Apache Kafka', 'Azure', 'PostgreSQL', 'GitHub Actions', 'Prometheus', 'Grafana'],
  },
  {
    id: 'learnlink',
    title: 'LearnLink',
    subtitle: 'Resilient Web Platform & Data Infrastructure',
    overview: 'A web platform exploring backend resilience, caching, automated testing and development environment automation.',
    contributions: [
      'Implemented Redis caching with PostgreSQL fallback during cache outages.',
      'Built automated test suites and configured Spring Boot Actuator health checks.',
      'Automated builds and environment setup on Linux and Windows with Bash and PowerShell.',
      'Supported requirements clarification and team coordination during the final sprint.',
    ],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'React', 'Bash', 'PowerShell'],
  },
  {
    id: 'payment-consensus',
    title: 'Distributed Payment Consensus System',
    overview: 'A distributed payment project exploring fault tolerance, state replication and event-driven communication.',
    contributions: [
      'Implemented a payment consensus engine using Raft.',
      'Worked with state replication and network partition scenarios.',
      'Containerised multi-node services with Docker.',
      'Implemented event-driven processing with Apache Kafka.',
    ],
    technologies: ['Java', 'Apache Kafka', 'Docker', 'Raft Consensus'],
  },
]
