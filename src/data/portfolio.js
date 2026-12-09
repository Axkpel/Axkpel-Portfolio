import adminImage from '@/assets/digiport/digiport-admin-dashboard.png'
import teacherOverview from '@/assets/digiport/digiport-teacher-submissions-overview.png'
import teacherDetail from '@/assets/digiport/digiport-teacher-submission-details.png'
import studentScore from '@/assets/digiport/digiport-student-score-breakdown.png'
import studentWork from '@/assets/digiport/digiport-student-submitted-work.png'
import studentFeed from '@/assets/digiport/digiport-student-sketch-newsfeed.png'

export const profile = Object.freeze({
  name: 'Kent John L. Montebon',
  shortName: 'Kent John',
  handle: '@axkpel',
  title: 'Full-Stack Developer',
  specialty: 'Database Systems',
  location: 'Iligan City, Philippines',
  email: 'kentjohn.montebon23@gmail.com',
  intro: 'I build practical, database-driven web systems that make real workflows easier to manage.',
  socials: Object.freeze([
    Object.freeze({ label: 'GitHub', icon: 'github', href: 'https://github.com/Axkpel' }),
    Object.freeze({ label: 'Facebook', icon: 'facebook', href: 'https://facebook.com/axkpel16' }),
    Object.freeze({ label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/itsaxkpel/' }),
  ]),
})

export const tools = Object.freeze([
  Object.freeze({ label: 'ChatGPT', iconSrc: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/openai.svg' }),
  Object.freeze({ label: 'Cursor', iconSrc: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/cursor.svg' }),
  Object.freeze({ label: 'Claude', iconSrc: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/claude.svg' }),
  Object.freeze({ label: 'Codex', iconSrc: 'https://unpkg.com/@lobehub/icons-static-svg@latest/icons/codex.svg' }),
  Object.freeze({ label: 'Google Workspace', icon: 'google-workspace' }),
  Object.freeze({ label: 'Slack', icon: 'slack' }),
  Object.freeze({ label: 'VS Code', icon: 'vscode' }),
  Object.freeze({ label: 'Vue 3', icon: 'vue' }),
  Object.freeze({ label: 'Python', icon: 'python' }),
  Object.freeze({ label: 'PostgreSQL', icon: 'database' }),
])

export const services = Object.freeze([
  Object.freeze({
    number: '01',
    title: 'Web Applications',
    eyebrow: 'Frontend + backend',
    description: 'Responsive, database-driven web applications built around a clear workflow.',
    bullets: Object.freeze(['Vue interfaces', 'Authentication & CRUD', 'Responsive UI']),
  }),
  Object.freeze({
    number: '02',
    title: 'Backend & APIs',
    eyebrow: 'Application logic',
    description: 'REST APIs and backend features that connect the interface to reliable application logic.',
    bullets: Object.freeze(['Python / Django', 'FastAPI', 'Laravel']),
  }),
  Object.freeze({
    number: '03',
    title: 'Database Systems',
    eyebrow: 'Data first',
    description: 'Relational database structures designed for integrity, clarity, and maintainability.',
    bullets: Object.freeze(['PostgreSQL', 'Schema design', 'Normalization']),
  }),
  Object.freeze({
    number: '04',
    title: 'Frontend Development',
    eyebrow: 'Usable interfaces',
    description: 'Clean, responsive interfaces with practical interactions and reusable components.',
    bullets: Object.freeze(['Vue 3', 'Tailwind CSS', 'Vite']),
  }),
  Object.freeze({
    number: '05',
    title: 'Technical Support',
    eyebrow: 'Fix + improve',
    description: 'Debugging, deployment preparation, system troubleshooting, and practical technical support.',
    bullets: Object.freeze(['Git workflow', 'Deployment', 'Troubleshooting']),
  }),
])

// Add future projects here. The Projects page and project counters update automatically.
export const projects = Object.freeze([
  Object.freeze({
    slug: 'digiport',
    title: 'DigiPort',
    type: 'Digital Portfolio System',
    category: 'Full-Stack Web App',
    client: 'Naawan Central School',
    year: '2025–2026',
    status: 'Completed capstone',
    summary: 'A role-based digital portfolio platform for student outputs, teacher grading and feedback, progress monitoring, and organized portfolio records.',
    stack: Object.freeze(['Vue 3', 'Django', 'PostgreSQL', 'Tailwind CSS']),
    liveUrl: 'https://digiport-eta.vercel.app/',
    cover: adminImage,
    gallery: Object.freeze([adminImage, teacherOverview, teacherDetail, studentScore, studentWork, studentFeed]),
    galleryMeta: Object.freeze([
      Object.freeze({ role: 'Admin', title: 'Admin dashboard' }),
      Object.freeze({ role: 'Teacher', title: 'Submissions overview' }),
      Object.freeze({ role: 'Teacher', title: 'Submission details' }),
      Object.freeze({ role: 'Student', title: 'Score breakdown' }),
      Object.freeze({ role: 'Student', title: 'Submitted work' }),
      Object.freeze({ role: 'Student', title: 'Sketch newsfeed' }),
    ]),
    metrics: Object.freeze([
      Object.freeze({ value: '3', label: 'Core roles' }),
      Object.freeze({ value: '30', label: 'SUS participants' }),
      Object.freeze({ value: '1', label: 'Unified workflow' }),
    ]),
  }),
])

export const experience = Object.freeze([
  Object.freeze({
    title: 'IT Intern',
    org: 'MOPH – Manticao',
    period: '2026',
    detail: 'Supported PhilHealth data workflows, records, YAKAP registration, admin tasks, and basic technical troubleshooting.',
  }),
  Object.freeze({
    title: 'Internal System Project',
    org: 'Social Worker Section',
    period: '2026',
    detail: 'Built a small survey and reporting system requested during internship.',
  }),
])

export const faqs = Object.freeze([
  Object.freeze({
    q: 'What kind of systems can you build?',
    a: 'I focus on database-driven web applications, REST APIs, responsive interfaces, CRUD and authentication workflows, and internal systems that replace manual processes.',
  }),
  Object.freeze({
    q: 'What technologies do you work with?',
    a: 'My main stack includes Vue, JavaScript, Python, Django or FastAPI, Laravel, PostgreSQL, Tailwind CSS, Git, and Vite.',
  }),
  Object.freeze({
    q: 'Can I see your projects before contacting you?',
    a: 'Yes. Open the Projects page from the sidebar. Every project is stored in one reusable project system with screenshots, stack, description, and live links when available.',
  }),
  Object.freeze({
    q: 'Are you open to work or project inquiries?',
    a: 'Yes. You can send an email from the Contact page or use the assistant to jump directly to the most relevant information first.',
  }),
  Object.freeze({
    q: 'How do I contact you?',
    a: 'Email is the clearest option: kentjohn.montebon23@gmail.com. My GitHub, Facebook, and Instagram links are also available in the sidebar.',
  }),
])
