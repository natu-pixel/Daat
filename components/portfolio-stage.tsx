import Image from "next/image";
import Link from "next/link";
import { webProjects, type WebProject } from "@/lib/web-projects";
import { Reveal } from "./reveal";

function PortfolioPanel({ project, index }: { project: WebProject; index: number }) {
  const content = (
    <>
      <div className="portfolio-stack-copy">
        <span className="eyebrow">WEBSITE / {String(index + 1).padStart(2, "0")}</span>
        <h2>{project.name}</h2>
        <p>{project.status === "in-development" ? (project.name === "Shega Events" ? "A new event experience is on the way." : "A new digital experience is taking shape.") : project.domain}</p>
        {project.status === "in-development"
          ? <span className="web-tile-status"><i aria-hidden="true" /> In development</span>
          : <span className="portfolio-stack-link">Explore website <span aria-hidden="true">↗</span></span>}
      </div>
      <div className="portfolio-stack-preview">
        {project.image
          ? <Reveal className="portfolio-stage-image" kind="image" delay={index * .09}>
              <Image src={project.image.url} alt={project.image.alt} fill priority={index === 0} sizes="(max-width: 760px) 100vw, 60vw" />
            </Reveal>
          : <div className="web-tile-art"><strong>{project.name}</strong></div>}
      </div>
    </>
  );

  const className = `portfolio-stack-panel panel-${index + 1}`;
  return (
    project.url
      ? <a key={project.name} href={project.url} target="_blank" rel="noopener noreferrer" className={className} aria-label={`${project.name}, ${project.status === "in-development" ? "in development, preview" : project.domain} (opens in a new tab)`}>{content}</a>
      : <article key={project.name} className={className} aria-label={`${project.name}, currently in development`}>{content}</article>
  );
}

export function PortfolioStage() {
  return (
    <section className="portfolio-stage" aria-label="DAAT web development portfolio">
      <div className="portfolio-stage-heading"><span className="eyebrow">WEB DEVELOPMENT. LIVE AND IN PROGRESS.</span><Link href="/contact" className="eyebrow">START YOUR WEBSITE ↗</Link></div>
      <div className="portfolio-stack">
        {webProjects.map((project, index) => <PortfolioPanel key={project.name} project={project} index={index} />)}
      </div>
    </section>
  );
}
