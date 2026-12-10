import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import CrmPreview from "../components/CrmPreview";
import { ArrowUpRightIcon, MenuIcon } from "../components/Icons";
import { asset, featuredProject, projects } from "../data/portfolio";

function ProjectVisual({ project }) {
  if (project === featuredProject) return <CrmPreview />;

  const { alt, src, gallery } = project.preview;
  return (
    <div className="project-image">
      <img src={asset(src ?? gallery[0].src)} alt={alt ?? gallery[0].alt} loading="lazy" decoding="async" />
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  const featured = project === featuredProject;
  return (
    <article className={`project-card tone-${project.tone}${featured ? " project-featured" : ""}`}>
      <button
        className="project-artwork"
        type="button"
        aria-label={`View ${project.name} case study`}
        aria-haspopup="dialog"
        onClick={() => onOpen(project)}
      >
        <div className="project-motion-frame"><ProjectVisual project={project} /></div>
      </button>
      <div className="project-copy">
        <p className="eyebrow project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <div className="project-actions">
          <button className="text-link" type="button" aria-haspopup="dialog" onClick={() => onOpen(project)}>
            Case study <span className="sr-only">for {project.name}</span><ArrowUpRightIcon size={17} />
          </button>
          {project.live && (
            <a className="text-link" href={project.live} target="_blank" rel="noreferrer">
              Live site <span className="sr-only">for {project.name}</span><ArrowUpRightIcon size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectDetails({ project }) {
  return (
    <>
      <p className="eyebrow">{project.category}</p>
      <h2 id="case-title">{project.name}</h2>
      <p className="case-intro">{project.summary}</p>
      <div className={`case-visual project-artwork tone-${project.tone}`}>
        <ProjectVisual project={project} />
      </div>
      {project === featuredProject && (
        <p className="case-caption">Dashboard recreated with synthetic data for this case study.</p>
      )}
      <dl className="case-details">
        <div><dt>The brief</dt><dd>{project.problem}</dd></div>
        <div><dt>What I built</dt><dd>{project.contribution}</dd></div>
        <div><dt>How it helps</dt><dd>{project.value}</dd></div>
      </dl>
      <ul className="project-stack" aria-label="Technologies and disciplines">
        {project.stack.map((item) => <li key={item}>{item}</li>)}
      </ul>
      {project.preview?.gallery && (
        <div className="case-gallery">
          {project.preview.gallery.slice(1).map(({ src, alt }) => (
            <img key={src} src={asset(src)} alt={alt} loading="lazy" decoding="async" />
          ))}
        </div>
      )}
      {project.live && (
        <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">
          Visit live site <ArrowUpRightIcon size={17} />
        </a>
      )}
    </>
  );
}

export default function Work() {
  const dialog = useRef(null);
  const [project, setProject] = useState(null);

  function openProject(nextProject) {
    flushSync(() => setProject(nextProject));
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) dialog.current.close();
  }

  return (
    <section className="work shell" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected <em>work</em></h2>
        <p>Client websites, internal software, and automations.</p>
      </div>

      <ProjectCard project={featuredProject} onOpen={openProject} />
      <div className="project-grid">
        {projects.map((item) => <ProjectCard key={item.name} project={item} onOpen={openProject} />)}
      </div>

      <dialog ref={dialog} className="case-dialog" aria-labelledby="case-title" onClick={closeOnBackdrop}>
        <div className="case-body">
          <button
            className="case-close"
            aria-label="Close case study"
            type="button"
            onClick={() => dialog.current.close()}
          >
            <MenuIcon open />
          </button>
          {project && <ProjectDetails project={project} />}
        </div>
      </dialog>
    </section>
  );
}
