import { Download } from "lucide-react"
import { profile } from "@/data/profile"

export function About() {
  return <section className="section about" id="about" aria-labelledby="about-title">
    <h2 id="about-title">About Me</h2>
    <div className="prose">
      {profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <a className="button" href={profile.resume} download><Download size={17} aria-hidden="true" /> Download résumé</a>
    </div>
  </section>
}
