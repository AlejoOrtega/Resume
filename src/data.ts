export const profile = {
  name: 'Alejandro Ortega',
  tagline: 'Ready to build. Ready to ship.',
  title: 'Full Stack Developer | Project Manager',
  tags: [
    { label: 'US Citizen', color: 'blue' },
    { label: 'Open to relocate', color: 'green' },
  ],
  linkedin: 'https://www.linkedin.com/in/xrevollo',
  github: 'https://github.com/AlejoOrtega',
  about:
    'Full stack developer with an eye for design and strong project management skills. I build React and TypeScript front ends backed by Node, Rails and Python, and I work directly with customers in Agile sprints to turn requests into shipped features. Bilingual in English and Spanish.',
}

// Technologies listed on a project that aren't already in `baseSkills` are added to Skills automatically,
// in the category given here (default: 'Other'). Add an entry when you list a new technology on a project.
export const techCategory: Record<string, string> = {
  Flutter: 'Frontend',
  Dart: 'Frontend',
  Firebase: 'Backend',
  'GitHub Actions': 'Tools & Practices',
  'Next.js': 'Frontend',
  TipTap: 'Frontend',
  'PDF.js': 'Frontend',
  Yjs: 'Backend',
  Hocuspocus: 'Backend',
  Gotenberg: 'Backend',
  Docker: 'Tools & Practices',
}

export const baseSkills: Record<string, string[]> = {
  Frontend: ['React', 'TypeScript', 'JavaScript (ES6)', 'Redux', 'React Native', 'HTML', 'CSS', 'Material UI'],
  Backend: ['Node.js', 'Ruby on Rails', 'Python', 'Groovy', 'REST APIs', 'PostgreSQL'],
  'Tools & Practices': ['Git', 'Jest', 'Figma', 'Jira', 'Confluence', 'Agile'],
  Certifications: ['AWS Cloud Practitioner'],
}

export type Job = {
  role: string
  company: string
  place: string
  dates: string
  bullets: string[]
  short?: string // when set, the card starts collapsed and shows this one line
}

export const jobs: Job[] = [
  {
    role: 'Project Manager', company: 'Eidosmedia', place: 'New York, NY', dates: '01/2026 – Present',
    bullets: [
      'Delivered weekly project status reports to stakeholders, turning complex metrics and milestones into actionable insights and keeping delivery timelines aligned.',
      'Worked with the customer in Agile sprints tracked in Jira and Confluence, prioritizing requests against business objectives.',
      'Identified bottlenecks and resource gaps early and escalated blockers to senior leadership to keep momentum.',
      'Owned the enhancement pipeline from initial intake to deployment, with transparent visibility for all stakeholders.',
    ],
  },
  {
    role: 'Application Specialist', company: 'Eidosmedia', place: 'New York, NY', dates: '10/2022 – 12/2025',
    bullets: [
      'Built and deployed React + TypeScript micro frontends to improve usability across projects.',
      'Integrated CMS REST APIs and built REST API endpoints on a Groovy server.',
      'Automated backend tasks with Groovy and Python, cutting manual work by 30%.',
      'Wrote unit tests with Jest and Spock, reaching 80%+ code coverage, and performed code reviews.',
      'Upgraded a legacy React 16 codebase to React 19, improving performance and maintainability.',
      'Used Redux to build scalable front-end architectures and streamline complex data flows.',
    ],
  },
  {
    role: 'Full Stack Developer', company: 'Cipher Investments', place: 'Remote', dates: '01/2022 – 04/2024',
    bullets: [
      'Built an investor-education website with a React front end and a Rails REST API backed by PostgreSQL.',
      'Used Material UI components for an intuitive interface, working with a designer on UX/UI.',
      'Deployed a Node.js Discord bot on Heroku that sends real-time, formatted trading signals.',
    ],
  },
  {
    role: 'Registrar', company: 'Allen Medical Staffing (NewYork-Presbyterian)', place: 'New York, NY', dates: '09/2021 – 03/2022',
    short: 'Audited patient admission paperwork for compliance and helped improve registration procedures.',
    bullets: [],
  },
  {
    role: 'Full Stack Developer', company: 'Diabetrics', place: 'Barranquilla, Colombia', dates: '12/2019 – 09/2020',
    short: 'Built React Native features, including photo data capture with Microsoft Computer Vision and Bluetooth medical device integration.',
    bullets: [
      'Captured data from photos using the Microsoft Computer Vision API within React Native.',
      'Worked with a team of 8 engineers to connect a medical device to the app over Bluetooth.',
      'Debugged and improved app speed and functionality by 20%.',
      'Designed UI in Figma and Adobe XD consistent with the platform.',
    ],
  },
  {
    role: 'Systems Engineer Intern', company: 'Diabetrics', place: 'Barranquilla, Colombia', dates: '06/2019 – 12/2019',
    short: 'Automated budget reporting with VBA (60% shorter) and built a Power BI dashboard on SQL Server.',
    bullets: [
      'Automated budget reporting with VBA, cutting the process duration by 60%.',
      'Built a Power BI dashboard on SQL Server for diabetes statistics.',
    ],
  },
]

export const education = [
  { school: 'Flatiron School', url: 'https://flatironschool.com/', detail: 'Software Engineering (Ruby on Rails and JavaScript)', dates: '04/2022 – 07/2022' },
  { school: 'Universidad del Norte', url: 'https://www.uninorte.edu.co/', detail: 'B.S., Systems Engineering / Computer Science', dates: '01/2015 – 03/2020' },
]

export type Project = {
  name: string
  subtitle?: string
  role?: string
  dates?: string
  description?: string
  bullets?: string[]
  tech: string[]
  links?: { label: string; url: string }[]
  image?: string // path under /public, e.g. 'projects/my-app.jpg'
}

// Add projects here, newest first. The Projects section only appears once this list has entries.
export const projects: Project[] = [
  {
    name: 'Fly',
    subtitle: 'Real-Time Collaborative Document Editor',
    role: 'In development',
    dates: 'Dec 2026 – Present',
    tech: ['Next.js', 'TipTap', 'Yjs', 'Hocuspocus', 'PostgreSQL', 'Gotenberg', 'PDF.js', 'Docker'],
    bullets: [
      'Built a real-time collaborative document editor (Next.js, TipTap, Yjs, Hocuspocus, PostgreSQL) with conflict-free concurrent editing.',
      'Designed server-enforced section locking with automatic release on disconnect or 5 minutes of inactivity, covered by automated tests.',
      'Built an HTML-to-PDF export pipeline (Gotenberg, headless Chromium) with a PDF.js preview, and containerized the stack with Docker Compose.',
    ],
  },
  {
    name: 'Neru',
    subtitle: 'Personal Finance App',
    role: 'Creator & Developer',
    dates: 'Nov 2026 – Present',
    tech: ['Flutter', 'Dart', 'Firebase', 'Python', 'GitHub Actions'],
    links: [{ label: 'useneru.com', url: 'https://useneru.com' }],
    bullets: [
      "Built and launched a cross-platform personal finance app that runs on Windows, web and mobile from a single Flutter codebase, with live sync across devices through Firestore.",
      "Designed a multi-user data model with shared dashboards, email invites and edit or view-only roles. Firestore and Storage security rules enforce the roles, and 31 emulator test cases cover them.",
      "Wrote a Python ETL pipeline that migrated about 2,600 transactions from a legacy app's Excel export. The import writes in batches, shows its progress, and can be re-run safely without creating duplicates.",
      "Added multi-currency accounts with automatic daily exchange rates from an external API, plus recurring bills, two-level category budgets and a customizable dashboard of widgets.",
      "Kept the app fast by syncing only changed records and keeping account balances as running totals instead of stored fields.",
      "Set up CI/CD with GitHub Actions: automatic deploys to Firebase Hosting on merge and a preview link for every pull request, covered by about 100 automated tests.",
    ],
  },
]
