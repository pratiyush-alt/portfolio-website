export const profile = {
  name: 'Pratiyush Verma',
  role: 'Data Analyst',
  company: 'Labcorp, Bangalore',
  tagline:
    "Building the pipelines, dashboards, and AI agents that turn raw BioPharma data into decisions — with a front-end habit that keeps sneaking into the stack.",
  email: 'pratiyushverma6@gmail.com',
  github: 'https://github.com/pratiyush-alt',
  linkedin: 'https://linkedin.com/in/pratiyush-verma-alt',
  phone: '+91-9555243799',
}

export const queryFields = [
  'name',
  'role',
  'skills',
  'projects',
  'experience',
  'education',
]

export const experience = [
  {
    role: 'Data Analyst',
    org: 'Labcorp',
    place: 'Bangalore, India',
    when: 'Sep 2025 — Present',
    current: true,
    bullets: [
      ['Data pipelines', 'support scalable BioPharma data pipelines and transformation workflows.'],
      ['Analytics engineering', 'prepare analytical datasets and dashboards for business intelligence reporting.'],
      ['Automation', 'contribute to automation initiatives and proof-of-concepts for modern data technologies.'],
    ],
  },
  {
    role: 'Data Engineer Associate Intern',
    org: 'Labcorp',
    place: 'Bangalore, India',
    when: 'Feb 2025 — Aug 2025',
    current: false,
    bullets: [
      ['ETL pipelines', 'implemented ETL and data integration workflows for scalable analytics architecture.'],
      ['Big data', 'worked with Snowflake, Databricks, and Power BI for large-scale processing and reporting.'],
      ['Collaboration', 'partnered across teams to deliver analytics-driven business solutions.'],
    ],
  },
]

export const projects = [
  {
    file: 'chatbot.sql',
    year: '2026',
    title: 'AI-Powered Conversational Analytics Chatbot',
    desc: 'Built with Snowflake Cortex Analyst, AI Agents, and Snowflake Intelligence — turns plain-language business questions into analytical queries, no SQL required.',
    tags: ['Snowflake', 'SQL', 'Python'],
  },
  {
    file: 'diff_tool.py',
    year: '2026',
    title: 'Text Comparison & Difference Detection Tool',
    desc: 'Compares document versions and flags added, removed, and modified lines — replacing manual review with automated change tracking.',
    tags: ['Python'],
  },
  {
    file: 'attendance.py',
    year: '2025',
    title: 'Face Detection for Attendance',
    desc: 'Real-time attendance system using OpenCV and TensorFlow, tuned for accuracy across lighting conditions and multiple faces at once.',
    tags: ['Python'],
  },
  {
    file: 'cropconnect.js',
    year: '2025',
    title: 'CropConnect — Agriculture AI Platform',
    desc: 'Full-stack platform for crop disease detection, crop suggestions, and fertilizer recommendations powered by ML models.',
    tags: ['ReactJS', 'JavaScript', 'Python'],
  },
]

export const skills = [
  { col: 'languages', vals: ['Python', 'Java', 'C', 'SQL'] },
  { col: 'data engineering', vals: ['Snowflake', 'PySpark', 'Databricks', 'ETL Pipelines'] },
  { col: 'visualization', vals: ['Power BI', 'Tableau'] },
  { col: 'web', vals: ['ReactJS', 'JavaScript', 'HTML', 'CSS'] },
  { col: 'databases', vals: ['Snowflake', 'MongoDB'] },
  { col: 'tools', vals: ['Git', 'VS Code', 'Jupyter', 'PyCharm'] },
]

export const education = {
  degree: 'B.Tech, Computer Science & Engineering',
  school: 'Dayananda Sagar University · Bangalore, India',
  when: 'Nov 2021 — Jul 2025',
  cgpa: '9.11',
}

export const interests = {
  interests: ['Data Analysis', 'Cloud Computing', 'Front-End Development'],
  hobbies: ['Football', 'Music', 'Trekking'],
}

export const sections = [
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'skills' },
  { id: 'education', label: 'education' },
]
