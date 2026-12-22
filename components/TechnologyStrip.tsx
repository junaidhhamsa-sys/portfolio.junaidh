import { siPython, siTensorflow, siPytorch, siLangchain, siFastapi, siScikitlearn, siGithub } from "simple-icons"

const technologies = [siPython, siTensorflow, siPytorch, siLangchain, siFastapi, siScikitlearn, siGithub]

export function TechnologyStrip() {
  return <ul className="technology-strip" aria-label="Technology skills">
    {technologies.map(({ title, slug, path }) => <li key={slug}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={path} /></svg>
      <span>{title}</span>
    </li>)}
  </ul>
}
