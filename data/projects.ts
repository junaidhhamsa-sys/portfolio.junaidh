export type Project = {
  slug: string
  title: string
  category: string
  summary: string
  details: string
  tags: string[]
  thumbnail: "career" | "video" | "community"
  image?: string
  github?: string
  demo?: string
  video?: string
}

export const projects: Project[] = [
  {
    slug: "careerpilotai",
    title: "CareerPilotAI",
    category: "AI workflows",
    summary: "A local-first assistant that finds IT jobs in the UAE and drafts applications for your review.",
    details: "A local-first assistant for finding IT jobs in the UAE and preparing applications. It collects listings from job feeds and employer sites, removes duplicates, scores how well a CV fits using a local AI model, drafts résumés and cover letters for review, and tracks applications. CV data stays on your computer and nothing is submitted automatically. Built with Python, Streamlit, SQLite and Ollama.",
    tags: ["Python", "AI Agents", "Streamlit", "SQLite", "Ollama", "Gmail API"],
    thumbnail: "career",
    image: "/images/careerpilot.webp",
    github: "https://github.com/junaidhhamsa-sys/CareerPilotAI",
    demo: "https://careerpilotai-junaidh.streamlit.app",
  },
  {
    slug: "vidscribe",
    title: "VIDSCRIBE",
    category: "Video intelligence",
    summary: "An AI-powered tool that turns videos into PowerPoint presentations, PDFs and summaries.",
    details: "Turns uploaded videos and YouTube links into PowerPoint slides, PDF reports and summaries. It picks out key frames with OpenCV, transcribes speech with Whisper and writes the content with Gemini. Built with Python and Flask.",
    tags: ["Python", "Flask", "OpenCV", "Whisper", "Gemini"],
    thumbnail: "video",
    image: "/images/vidscribe.webp",
    github: "https://github.com/junaidhhamsa-sys/VidScribe",
    video: "https://youtu.be/z1cr8lS1L2c",
  },
  {
    slug: "my-parish-my-proud",
    title: "My Parish My Proud",
    category: "Community operations",
    summary: "A full-stack platform for managing parish members, volunteers and services.",
    details: "A full-stack community platform for administrators, committee leaders, volunteers and members. It has secure login with 5 user roles and modules for 7 committees, volunteer hours with badges, service requests, welfare cases, events and fundraising, plus an AI assistant for analytics. Built with FastAPI, React, TypeScript, PostgreSQL and Docker.",
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Docker"],
    thumbnail: "community",
    image: "/images/my-parish.webp",
    github: "https://github.com/junaidhhamsa-sys/project_my_parish",
    demo: "https://project-my-parish.vercel.app",
  },
]
