import { profile, type Entry } from "@/data/profile"

function Timeline({ entries }: { entries: Entry[] }) {
  return <ul className="timeline">
    {entries.map(entry => <li key={[entry.title, entry.organization, entry.dates].join("|")}>
      <strong>{entry.title}</strong>
      {(entry.organization || entry.dates) && <p>{[entry.organization, entry.dates].filter(Boolean).join(" · ")}</p>}
      {entry.description && <p>{entry.description}</p>}
    </li>)}
  </ul>
}

export function Experience() {
  return <section className="section credentials" aria-label="Education and credentials">
    <div><h2>Education and Experience</h2>
      <Timeline entries={[...profile.education, ...profile.experience]} />
    </div>
    <div><h2>Certifications</h2>
      {profile.certifications.length ? <Timeline entries={profile.certifications} /> : <p>No certifications listed.</p>}
    </div>
  </section>
}
