export type TimelineCategory = 'Work Experience' | 'Project Experience'
export type TimelineKind = 'Work' | 'Project'

export interface TimelineBullet {
  text: string
  description?: string
}

export interface TimelineEntry {
  id: string
  label: string
  shortDate: string
  kind: TimelineKind
  category: TimelineCategory
  title: string
  location: string
  date: string
  duringUtd: boolean
  bullets: TimelineBullet[]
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
    kind: 'Work',
    category: 'Work Experience',
    title: 'Software Development Engineering Intern',
    location: 'GM Financial',
    date: 'May 2026 – August 2026',
    duringUtd: true,
    bullets: [
      {
        text: 'Designed and implemented agentic and conventional algorithms for loan application analysis',
        description: '',
      },
      {
        text: 'Developed **Javascript** tooling to obtain and test system checks to locate discrepancies and near misses',
        description: '',
      },
      {
        text: 'Instituted agent to analyze and iterate on results for accurate root cause analysis of discrepancies',
        description: '',
      },
      {
        text: 'Updated logging frameworks and fixed malfunctioning integration and functional tests in multiple microservices',
        description: '',
      },
    ],
  },
  {
    id: 'road-report',
    label: 'Road Report',
    shortDate: 'Jan – May 2026',
    kind: 'Project',
    category: 'Project Experience',
    title: 'Road Report',
    location: 'UTD Capstone',
    date: 'January 2026 – May 2026',
    duringUtd: true,
    bullets: [
      {
        text: 'UTD Capstone project for ML-powered crash risk detection using historical and live data',
        description: '',
      },
      {
        text: 'Analyzed mass car crash data and weather reports for statistical modeling',
        description: '',
      },
      {
        text: 'Created custom lightweight ML models in **Python** to predict crash probabilities and risk for mass road analysis',
        description: '',
      },
    ],
  },
  {
    id: 'mahan-adventures',
    label: 'Mahan Adventures',
    shortDate: 'Jun – Aug 2025',
    kind: 'Work',
    category: 'Work Experience',
    title: 'Software Engineer, Contract',
    location: 'Mahan Adventures',
    date: 'June 2025 – August 2025',
    duringUtd: true,
    bullets: [
      {
        text: 'Created a full-stack web app and Solana smart contract for minting, distribution, and currency reclamation',
        description: '',
      },
      {
        text: 'Designed and implemented a NFT-based collectible card game with significant operational simplicity and security',
        description: '',
      },
      {
        text: 'Implemented automated multi-part validation for authorized transactions across multiple wallet providers',
        description: '',
      },
      {
        text: 'Developed a **Vue.js** front end and a **TypeScript** back end interfacing with a **Rust** program on the blockchain',
        description: '',
      },
    ],
  },
  {
    id: 'bixtech-llc',
    label: 'BixTech, LLC',
    shortDate: 'May – Aug 2024',
    kind: 'Work',
    category: 'Work Experience',
    title: 'Software Engineer, Contract',
    location: 'BixTech, LLC',
    date: 'May 2024 – August 2024',
    duringUtd: true,
    bullets: [
      {
        text: 'Personally created a **multithreaded web parser** in Rust in a headless browser environment for attaining site data',
        description: '',
      },
      {
        text: 'Designed **Rust** tooling to create dynamic UIs from markup specifications for easily updated design',
        description: '',
      },
    ],
  },
  {
    id: 'lockheed-martin',
    label: 'Lockheed Martin',
    shortDate: 'Sep 2022 – May 2023',
    kind: 'Work',
    category: 'Work Experience',
    title: 'Software Engineering Intern',
    location: 'Lockheed Martin',
    date: 'September 2022 – May 2023',
    duringUtd: false,
    bullets: [
      {
        text: 'Developed robust automation pipeline components for critical F-35 OS code',
        description: '',
      },
      {
        text: 'Created **VB.NET** scripts for efficiently storing software update data in a readable format',
        description: '',
      },
      {
        text: 'Updated **Python** linter for C++ formatting validation and correction',
        description: '',
      },
    ],
  },
  {
    id: 'roboboat',
    label: 'Roboboat',
    shortDate: 'Jan 2022 – May 2023',
    kind: 'Project',
    category: 'Project Experience',
    title: 'Roboboat',
    location: 'Autonomous Boat Team',
    date: 'January 2022 – May 2023',
    duringUtd: false,
    bullets: [
      {
        text: 'Lead software developer for team that built and competed with a fully autonomous boat',
        description: '',
      },
      {
        text: 'Designed computer vision algorithms using clustered depth and color data for efficient buoy detection in **Rust**',
        description: '',
      },
      {
        text: 'Optimized onboard software to run in a compute-limited environment',
        description: '',
      },
      {
        text: 'Multithreaded and optimized vision algorithms, increasing onboard detection framerate from 5 to 30 fps',
        description: '',
      },
      {
        text: 'Led creation of object detection models in **Python** for improved buoy recognition',
        description: '',
      },
    ],
  },
]
