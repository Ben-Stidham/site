export type TimelineCategory = 'Work Experience' | 'Project Experience'

export interface TimelineEntry {
  id: string
  label: string
  shortDate: string
  category: TimelineCategory
  title: string
  location: string
  date: string
  duringUtd: boolean
  bullets: string[]
}

export interface CourseworkGroup {
  name: string
  subtitle: string
  courses: string[]
}

export interface EducationEntry {
  id: string
  label: string
  shortDate: string
  category: string
  title: string
  location: string
  date: string
  degree: string
  minor: string
  gpa: string
  coursework: CourseworkGroup[]
}

export const utdEducation: EducationEntry = {
  id: 'ut-dallas',
  label: 'UT Dallas',
  shortDate: '2023 – 2026',
  category: 'Education & Relevant Coursework',
  title: 'University of Texas at Dallas',
  location: 'B.S. Computer Science • Minor: Mathematics',
  date: '2023 – 2026',
  degree: 'B.S. Computer Science',
  minor: 'Minor: Mathematics',
  gpa: 'GPA: 3.47/4.00',
  coursework: [
    {
      name: 'Computer Science',
      subtitle: 'B.S. Computer Science',
      courses: [
        'Computer Architecture',
        'Database Systems',
        'Systems Programming',
        'Automata Theory',
        'Intro. to Computer Vision',
        'Advanced Algorithm Design & Analysis',
        'Fundamentals of Machine Learning',
        'Artificial Intelligence',
      ],
    },
    {
      name: 'Mathematics',
      subtitle: 'Minor: Mathematics',
      courses: [
        'Multivariable Calculus',
        'Linear Algebra',
        'Advanced Calculus',
        'Theoretical Concepts of Calculus',
        'Numerical Analysis',
        'Data Analysis',
        'Probability and Statistics',
        'Mathematical Analysis I',
      ],
    },
  ],
}

export const resumeTimeline: TimelineEntry[] = [
  {
    id: 'gm-financial',
    label: 'GM Financial',
    shortDate: 'May – Aug 2026',
    category: 'Work Experience',
    title: 'Software Development Engineering Intern',
    location: 'GM Financial',
    date: 'May 2026 – August 2026',
    duringUtd: true,
    bullets: [
      'Designed and implemented agentic and conventional algorithms for loan application analysis',
      'Developed **Javascript** tooling to obtain and test system checks to locate discrepancies and near misses',
      'Instituted agent to analyze and iterate on results for accurate root cause analysis of discrepancies',
      'Updated logging frameworks and fixed malfunctioning integration and functional tests in multiple microservices',
    ],
  },
  {
    id: 'road-report',
    label: 'Road Report',
    shortDate: 'Jan – May 2026',
    category: 'Project Experience',
    title: 'Road Report',
    location: 'UTD Capstone',
    date: 'January 2026 – May 2026',
    duringUtd: true,
    bullets: [
      'UTD Capstone project for ML-powered crash risk detection using historical and live data',
      'Analyzed mass car crash data and weather reports for statistical modeling',
      'Created custom lightweight ML models in **Python** to predict crash probabilities and risk for mass road analysis',
    ],
  },
  {
    id: 'mahan-adventures',
    label: 'Mahan Adventures',
    shortDate: 'Jun – Aug 2025',
    category: 'Work Experience',
    title: 'Software Engineer, Contract',
    location: 'Mahan Adventures',
    date: 'June 2025 – August 2025',
    duringUtd: true,
    bullets: [
      'Created a full-stack web app and Solana smart contract for minting, distribution, and currency reclamation',
      'Designed and implemented a NFT-based collectible card game with significant operational simplicity and security',
      'Implemented automated multi-part validation for authorized transactions across multiple wallet providers',
      'Developed a **Vue.js** front end and a **TypeScript** back end interfacing with a **Rust** program on the blockchain',
    ],
  },
  {
    id: 'bixtech-llc',
    label: 'BixTech, LLC',
    shortDate: 'May – Aug 2024',
    category: 'Work Experience',
    title: 'Software Engineer, Contract',
    location: 'BixTech, LLC',
    date: 'May 2024 – August 2024',
    duringUtd: true,
    bullets: [
      'Personally created a **multithreaded web parser** in Rust in a headless browser environment for attaining site data',
      'Designed **Rust** tooling to create dynamic UIs from markup specifications for easily updated design',
    ],
  },
  {
    id: 'lockheed-martin',
    label: 'Lockheed Martin',
    shortDate: 'Sep 2022 – May 2023',
    category: 'Work Experience',
    title: 'Software Engineering Intern',
    location: 'Lockheed Martin',
    date: 'September 2022 – May 2023',
    duringUtd: false,
    bullets: [
      'Developed robust automation pipeline components for critical F-35 OS code',
      'Created **VB.NET** scripts for efficiently storing software update data in a readable format',
      'Updated **Python** linter for C++ formatting validation and correction',
    ],
  },
  {
    id: 'roboboat',
    label: 'Roboboat',
    shortDate: 'Jan 2022 – May 2023',
    category: 'Project Experience',
    title: 'Roboboat',
    location: 'Autonomous Boat Team',
    date: 'January 2022 – May 2023',
    duringUtd: false,
    bullets: [
      'Lead software developer for team that built and competed with a fully autonomous boat',
      'Designed computer vision algorithms using clustered depth and color data for efficient buoy detection in **Rust**',
      'Optimized onboard software to run in a compute-limited environment',
      'Multithreaded and optimized vision algorithms, increasing onboard detection framerate from 5 to 30 fps',
      'Led creation of object detection models in **Python** for improved buoy recognition',
    ],
  },
]
