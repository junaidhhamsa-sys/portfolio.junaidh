import { Bot, FileText, ListChecks, Play, Users } from "lucide-react"
import Link from "next/link"
import { projects, type Project } from "@/data/projects"

export function ProjectThumbnail({ project }: { project: Project }) {
  const Icon = { career: Bot, video: Play, community: Users }[project.thumbnail]
  const labels = {
    career: ["Discover roles", "Tailor documents", "Human review"],
    video: ["Video input", "Extract key points", "Concise summary"],
    community: ["Members", "Volunteers", "Services"],
  }[project.thumbnail]
  if (project.image) {
    return <div className="project-art project-shot">
      <img src={project.image} alt={project.title + " front page"} width={1600} height={935} />
    </div>
  }
  return <div className={"project-art " + project.thumbnail} aria-hidden="true">
    <div className="project-mock">
      <div className="project-mock-label"><Icon size={18} /> {project.category}</div>
      {labels.map(label => <div key={label} className="project-mock-row"><ListChecks size={14} />{label}</div>)}
    </div>
  </div>
}

export function ProjectTags({ tags }: { tags: string[] }) {
  return <ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
}

export function ProjectLinks({ project }: { project: Project }) {
  return <>
    {project.github && <a className="button" href={project.github}>GitHub</a>}
    {project.demo && <a className="button" href={project.demo}>Live demo</a>}
    {project.video && <a className="button" href={project.video}>Watch demo</a>}
  </>
}

export function Projects() {
  return <section className="section" id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Featured Projects</h2>
    <div className="project-grid">
      {projects.map(project => <article className="project-card" key={project.slug}>
        <ProjectThumbnail project={project} />
        <div className="project-content">
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <ProjectTags tags={project.tags} />
          <div className="actions">
            <Link className="button" href={"/projects/" + project.slug} aria-label={"View project: " + project.title}>
              <FileText size={16} aria-hidden="true" /> View project
            </Link>
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>)}
    </div>
  </section>
}
