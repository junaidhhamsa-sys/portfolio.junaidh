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
    details: "CareerPilotAI is designed to discover relevant jobs, analyze job descriptions, generate tailored résumés and cover letters, and support application workflows with human approval.",
    tags: ["AI Agents", "Generative AI", "Human Approval"],
    thumbnail: "career",
  },
  {
    slug: "vidscribe",
    title: "VIDSCRIBE",
    category: "Video intelligence",
    summary: "An AI-powered tool that turns videos into PowerPoint presentations, PDFs and summaries.",
    details: "VIDSCRIBE converts uploaded videos and YouTube links into PowerPoint presentations, PDFs and summaries, using Groq Whisper for transcription and Google Gemini for content generation.",
    tags: ["Artificial Intelligence", "Video Summarization"],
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
    details: "My Parish My Proud brings member management, volunteer operations, and community services together in one platform project.",
    tags: ["Member Management", "Volunteer Operations"],
    thumbnail: "community",
    github: "https://github.com/junaidhhamsa-sys/project_my_parish",
    demo: "https://project-my-parish.vercel.app",
  },
]
