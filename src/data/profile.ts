import type { PortfolioImage } from './media'

interface Profile {
  name: string
  initials: string
  role: string
  introduction: string
  about: string
  degree: string
  university: string
  graduation: number
  location: string
  email: string
  phone: { label: string; href: string }
  github?: string
  linkedin?: string
  resume?: string
  photo?: PortfolioImage
  achievements: { label: string; value: string }[]
  exploring?: string[]
}

export const profile: Profile = {
  name: 'Kaveesha Gunarathne',
  initials: 'KG',
  role: 'Computer Science Undergraduate',
  introduction: 'I’m interested in building reliable software systems and exploring backend development, distributed systems and DevOps. I’m developing my technical skills through hands-on projects and preparing for internship opportunities.',
  about: 'I’m a third-year Computer Science undergraduate at SLIIT with an interest in software engineering, distributed systems and DevOps. Through academic and team projects, I’ve gained practical experience in backend development, application monitoring, CI/CD pipelines and software requirements analysis. I enjoy understanding how different components work together and exploring ways to make applications more reliable. I’m looking to build on that experience through internships and collaborative engineering projects.',
  degree: 'BSc (Hons) in Computer Science',
  university: 'Sri Lanka Institute of Information Technology',
  graduation: 2028,
  location: 'Sri Lanka',
  email: 'kaveeshagunarathne04@gmail.com',
  phone: { label: '+94 76 008 9860', href: 'tel:+94760089860' },
  github: 'https://github.com/KaveeshaGunarathne',
  linkedin: 'https://www.linkedin.com/in/kaveesha-gunarathne-oo4',
  achievements: [
    { label: 'Current CGPA', value: '3.32' },
    { label: "Dean’s List semester GPA", value: '3.83' },
    { label: "MiniAlgothon ’26", value: '4th Place' },
  ],
}
