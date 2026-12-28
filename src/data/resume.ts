export interface ResumeMarkdownContent {
  title: string
  location: string
  date: string
  summary?: string
  bullets: string[]
}

export interface ResumeFolderNode {
  id: string
  name: string
  type: 'folder'
  children: ResumeNode[]
}

export interface ResumeFileNode {
  id: string
  name: string
  type: 'file'
  icon?: 'home' | 'markdown'
  path: string
  content: ResumeMarkdownContent
}

export type ResumeNode = ResumeFolderNode | ResumeFileNode

export const resumeHomeNode: ResumeFileNode = {
  id: 'resume-home',
  name: 'Home',
  type: 'file',
  icon: 'home',
  path: 'Home',
  content: {
    title: 'Benjamin Stidham',
    location: 'University of Texas at Dallas',
    date: '2023 - 2026',
    summary: 'B.S. Computer Science • Minor: Mathematics • GPA: 3.47/4.00',
    bullets: [
      '**GitHub:** github.com/Ben-Stidham',
      '**Email:** ben.stidham1@gmail.com',
      '**Phone:** (817)-876-9756',
      'Expand **Work Experience**, **Project Experience**, or **Relevant Coursework** in the sidebar to view individual entries.',
    ],
  },
}

export const resumeTree: ResumeNode[] = [
  resumeHomeNode,
  {
    id: 'work-experience',
    name: 'Work Experience',
    type: 'folder',
    children: [
      {
        id: 'gm-financial',
        name: 'GM Financial',
        type: 'file',
        path: 'Work Experience / GM Financial',
        content: {
          title: 'Software Development Engineering Intern',
          location: 'GM Financial',
          date: 'May 2026 - August 2026',
          bullets: [
            'Designed and implemented agentic and conventional algorithms for loan application analysis',
            'Developed **Javascript** tooling to obtain and test system checks to locate discrepancies and near misses',
            'Instituted agent to analyze and iterate on results for accurate root cause analysis of discrepancies',
            'Updated logging frameworks and fixed malfunctioning integration and functional tests in multiple microservices',
          ],
        },
      },
      {
        id: 'mahan-adventures',
        name: 'Mahan Adventures',
        type: 'file',
        path: 'Work Experience / Mahan Adventures',
        content: {
          title: 'Software Engineer, Contract',
          location: 'Mahan Adventures',
          date: 'June 2025 - August 2025',
          bullets: [
            'Created a full-stack web app and Solana smart contract for minting, distribution, and currency reclamation',
            'Designed and implemented a NFT-based collectible card game with significant operational simplicity and security',
            'Implemented automated multi-part validation for authorized transactions across multiple wallet providers',
            'Developed a **Vue.js** front end and a **TypeScript** back end interfacing with a **Rust** program on the blockchain',
          ],
        },
      },
      {
        id: 'bixtech-llc',
        name: 'BixTech, LLC',
        type: 'file',
        path: 'Work Experience / BixTech, LLC',
        content: {
          title: 'Software Engineer, Contract',
          location: 'BixTech, LLC',
          date: 'May 2024 - August 2024',
          bullets: [
            'Personally created a **multithreaded web parser** in Rust in a headless browser environment for attaining site data',
            'Designed **Rust** tooling to create dynamic UIs from markup specifications for easily updated design',
          ],
        },
      },
      {
        id: 'lockheed-martin',
        name: 'Lockheed Martin',
        type: 'file',
        path: 'Work Experience / Lockheed Martin',
        content: {
          title: 'Software Engineering Intern',
          location: 'Lockheed Martin',
          date: 'September 2022 - May 2023',
          bullets: [
            'Developed robust automation pipeline components for critical F-35 OS code',
            'Created **VB.NET** scripts for efficiently storing software update data in a readable format',
            'Updated **Python** linter for C++ formatting validation and correction',
          ],
        },
      },
    ],
  },
  {
    id: 'project-experience',
    name: 'Project Experience',
    type: 'folder',
    children: [
      {
        id: 'roboboat',
        name: 'Roboboat',
        type: 'file',
        path: 'Project Experience / Roboboat',
        content: {
          title: 'Roboboat',
          location: 'Autonomous Boat Team',
          date: 'January 2022 - May 2023',
          bullets: [
            'Lead software developer for team that built and competed with a fully autonomous boat',
            'Designed computer vision algorithms using clustered depth and color data for efficient buoy detection in **Rust**',
            'Optimized onboard software to run in a compute-limited environment',
            'Multithreaded and optimized vision algorithms, increasing onboard detection framerate from 5 to 30 fps',
            'Led creation of object detection models in **Python** for improved buoy recognition',
          ],
        },
      },
      {
        id: 'road-report',
        name: 'Road Report',
        type: 'file',
        path: 'Project Experience / Road Report',
        content: {
          title: 'Road Report',
          location: 'UTD Capstone',
          date: 'January 2026 - May 2026',
          bullets: [
            'UTD Capstone project for ML-powered crash risk detection using historical and live data',
            'Analyzed mass car crash data and weather reports for statistical modeling',
            'Created custom lightweight ML models in **Python** to predict crash probabilities and risk for mass road analysis',
          ],
        },
      },
    ],
  },
  {
    id: 'relevant-coursework',
    name: 'Relevant Coursework',
    type: 'folder',
    children: [
      {
        id: 'computer-science',
        name: 'Computer Science',
        type: 'file',
        path: 'Relevant Coursework / Computer Science',
        content: {
          title: 'Computer Science',
          location: 'University of Texas at Dallas',
          date: '2023 - 2026',
          summary: 'B.S. Computer Science • GPA: 3.47/4.00',
          bullets: [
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
      },
      {
        id: 'mathematics',
        name: 'Mathematics',
        type: 'file',
        path: 'Relevant Coursework / Mathematics',
        content: {
          title: 'Mathematics',
          location: 'University of Texas at Dallas',
          date: '2023 - 2026',
          summary: 'Minor: Mathematics • GPA: 3.47/4.00',
          bullets: [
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
      },
    ],
  },
]
