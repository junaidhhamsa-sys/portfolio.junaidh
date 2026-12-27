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
    summary: "An AI-powered job application automation system with human approval built into the workflow.",
    details: "An AI agent that finds jobs, matches them to a candidate profile and writes tailored résumés and cover letters using local LLMs through Ollama, with human approval in the workflow. Built with Python and the Gmail API.",
    tags: ["Python", "AI Agents", "Ollama", "Gmail API", "Human Approval"],
    thumbnail: "career",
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
    summary: "A community management platform project for members, volunteers, and community services.",
    details: "A full-stack community platform for administrators, committee leaders, volunteers and members. It has secure login with 5 user roles and modules for 7 committees, volunteer hours with badges, service requests, welfare cases, events and fundraising, plus an AI assistant for analytics. Built with FastAPI, React, TypeScript, PostgreSQL and Docker.",
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Docker"],
    thumbnail: "community",
    github: "https://github.com/junaidhhamsa-sys/project_my_parish",
    demo: "https://project-my-parish.vercel.app",
  },
]
