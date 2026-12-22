import Image from "next/image"
import { profile } from "@/data/profile"
import { AvailabilityCard } from "./AvailabilityCard"
import { Entrance } from "./Entrance"

export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <Entrance className="hero-copy">
      <h1 id="hero-title">Build Intelligent <span>AI Solutions.</span></h1>
      <p className="hero-lead">{profile.description}</p>
      <div className="actions">
        <a className="button button-primary" href="#projects">View projects</a>
        <a className="button" href="#contact">Get in touch</a>
      </div>
      <dl className="highlights">
        {profile.highlights.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}
      </dl>
    </Entrance>
    <div className="hero-image">
      <Image src={profile.portrait} fill sizes="(max-width: 767px) 90vw, (max-width: 1200px) 43vw, 520px"
        preload unoptimized alt={"Portrait of " + profile.name} />
      <AvailabilityCard />
    </div>
  </section>
}
