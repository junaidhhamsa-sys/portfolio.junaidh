export const nav = [
  ["Home", "#home"], ["About", "#about"], ["Projects", "#projects"],
  ["Skills", "#skills"], ["Contact", "#contact"],
] as const

export type Entry = { title: string; organization?: string; dates?: string; description?: string }

export const profile = {
  name: "Junaidh Hamsa",
  wordmark: "Junaidh",
  initials: "JH",
  title: "Software Engineer | Python & AI",
  description: "Software Engineer working with Python and AI, building intelligent systems, AI agents and data-driven solutions for real-world challenges.",
  bio: [
    "I am a Software Engineer working with Python and AI, with a B.Tech in Artificial Intelligence and Data Science. I am passionate about building intelligent applications, developing AI-powered automation systems and solving real-world problems through technology.",
    "My interests include Generative AI, AI Agents, Machine Learning, Natural Language Processing and software development. I continuously explore emerging technologies and focus on building practical, reliable and scalable solutions.",
  ],
  highlights: [["AI/ML", "Engineering"], ["GenAI", "AI Agents"], ["Python", "Development"]],
  education: [{
    title: "B.Tech in Artificial Intelligence and Data Science",
    organization: "MES College of Engineering, Kuttippuram, Kerala",
    dates: "Oct 2022 – May 2026",
  }] as Entry[],
  experience: [
    {
      title: "AI and Data Science Developer",
      organization: "Ociuz Infotech Pvt Ltd",
      dates: "Sep 2026 – Dec 2026",
      description: "Integrated AI models into production applications through REST APIs and Streamlit interfaces, and built multimodal AI pipelines and content processing workflows for educational platforms.",
    },
    {
      title: "Data Science Developer",
      organization: "Iqraamark Pvt Ltd",
      dates: "Jun 2026 – Sep 2026",
      description: "Defined KPIs, analysed requirements for a community development framework, and designed data management and reporting workflows.",
    },
  ] as Entry[],
  certifications: [
    { title: "Python for Data Science", organization: "NPTEL, IIT Madras", dates: "Aug 2025" },
    { title: "Complete Python Bootcamp", organization: "Udemy", dates: "May 2025" },
  ] as Entry[],
  resume: "/resume.pdf",
  portrait: "/images/profile.webp",
}

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "junaidh0032@gmail.com"

export const socials = [
  { label: "LinkedIn", url: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/junaidh-hamsa-694126371" },
  { label: "GitHub", url: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/junaidhhamsa-sys" },
  { label: "Email", text: contactEmail, url: "mailto:" + contactEmail },
]
