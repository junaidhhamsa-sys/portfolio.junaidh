import { BrainCircuit, Code, Layers3, Network, Server } from "lucide-react"
import { skills } from "@/data/skills"

const icons = [Code, BrainCircuit, Network, Layers3, Server]

export function Skills() {
  return <section className="section" id="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">Technical Skills</h2>
    <div className="skill-grid">
      {skills.map(({ title, items }, index) => {
        const Icon = icons[index]
        return <article className="skill-card" key={title}>
          <Icon size={22} aria-hidden="true" />
          <h3>{title}</h3>
          <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
        </article>
      })}
    </div>
  </section>
}
