import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { ProjectLinks, ProjectTags, ProjectThumbnail } from "@/components/Projects"
import { projects } from "@/data/projects"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  return project ? {
    title: project.title,
    description: project.summary,
    ...(process.env.SITE_URL ? { alternates: { canonical: "/projects/" + slug } } : {}),
  } : {}
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()

  return <><Navbar /><main className="shell" id="main">
    <article className="section detail-page">
      <Link className="button" href="/#projects">All projects</Link>
      <h1>{project.title}</h1>
      <p>{project.details}</p>
      <ProjectTags tags={project.tags} />
      <ProjectThumbnail project={project} />
      {(project.github || project.demo || project.video) && <div className="actions"><ProjectLinks project={project} /></div>}
    </article>
  </main><Footer /></>
}
