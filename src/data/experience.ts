import type { PortfolioImage } from './media'

export const work = [
  {
    title: 'Online Mathematics Tutor',
    organisation: 'Third Space Global',
    period: '2024–2025',
    description: 'Delivered personalised mathematics lessons to UK-based students, tracked progress, and maintained lesson records and regular communication.',
  },
  {
    title: 'Business & Finance Support',
    organisation: 'Eagle Horizon',
    period: '2020–2026',
    description: 'Supported operations, financial coordination, and communication across hardware and rental activities.',
  },
]

interface Certification {
  title: string
  issuer: string
  year?: number
  url?: string
  image?: PortfolioImage
}

export const certifications: Certification[] = [
  { title: 'AWS Academy Cloud Foundations', issuer: 'Amazon Web Services' },
  { title: 'DevOps Monitoring with Prometheus & Grafana', issuer: 'Simplilearn', year: 2026 },
  { title: 'Getting Started with Apache Kafka', issuer: 'Simplilearn', year: 2026 },
  { title: 'Project Management (CAPM Track)', issuer: 'SLIIT', year: 2026 },
]

export const leadership = [
  {
    organisation: 'AIESEC in SLIIT',
    role: 'Vice President & Team Leader',
    description: 'Worked on corporate partnerships, communicated with stakeholders, and led teams.',
  },
  {
    organisation: 'Women in FOSS, SLIIT',
    role: 'Project Coordinator',
    description: 'Coordinated technical bootcamps and workshops.',
  },
]
