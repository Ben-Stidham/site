export interface PortfolioEntry {
  id: string
  name: string
  tldr: string
  description: string
  languages: string[]
  tools: string[]
  link_titles: string[]
  links: string[]
}

export const portfolioItems: PortfolioEntry[] = [
  {
    id: 'road-report',
    name: 'Road Report',
    tldr: 'ML-powered real-time crash risk analysis',
    description: 'LONGER DESCRIPTION PLACEHOLDER',
    languages: ['Python', 'JavaScript', 'HTML', 'CSS'],
    tools: ['React', 'PyTorch'],
    link_titles: ['Front End', 'Back End'],
    links: [
      'https://github.com/djkeithly/Road-Report-AI-Frontend',
      'https://github.com/djkeithly/Road-Report-AI-Backend',
    ],
  },
  {
    id: 'web-site',
    name: 'BenStidham.com',
    tldr: 'This website',
    description: 'LONGER DESCRIPTION PLACEHOLDER',
    languages: ['TypeScript', 'HTML', 'CSS'],
    tools: ['Vue.JS'],
    link_titles: ['GitHub'],
    links: ['https://github.com/Ben-Stidham/site'],
  },
  {
    id: 'buoy-detect',
    name: 'Buoy Detection',
    tldr: 'Depth camera powered buoy detection written in pure Rust',
    description: 'LONGER DESCRIPTION PLACEHOLDER',
    languages: ['Rust'],
    tools: ['Intel Realsense Camera'],
    link_titles: ['GitHub'],
    links: ['https://github.com/MHSeals/BuoyDetection'],
  },
]
