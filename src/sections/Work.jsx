import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import CrmPreview from "../components/CrmPreview";
import { ArrowUpRightIcon, MenuIcon } from "../components/Icons";
import { asset, featuredProject, projectGroups } from "../data/portfolio";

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
  const Title = featured ? "h3" : "h4";
  return (
    <article className={`project-card tone-${project.tone}${featured ? " project-featured" : " project-row"}`}>
      <div className="project-copy">
        <p className="eyebrow project-category">{project.category}</p>
        <Title>{project.name}</Title>
        <p className="project-summary">{project.summary}</p>
        {featured && <p className="project-preview-note">Dashboard preview with sample data</p>}
        <div className="project-actions">
          <button className={featured ? "button button-primary" : "text-link"} type="button" aria-haspopup="dialog" onClick={() => onOpen(project)}>
            Case study <span className="sr-only">for {project.name}</span><ArrowUpRightIcon size={17} />
          </button>
          {project.live && (
            <a className="text-link" href={project.live} target="_blank" rel="noreferrer">
              Live site <span className="sr-only">for {project.name}</span><ArrowUpRightIcon size={17} />
            </a>
          )}
        </div>
      </div>
      <button
        className="project-artwork"
        type="button"
        aria-label={`View ${project.name} case study`}
        aria-haspopup="dialog"
        onClick={() => onOpen(project)}
      >
        <div className="project-motion-frame"><ProjectVisual project={project} /></div>
      </button>
    </article>
  );
}

function ProjectDetails({ project }) {
  return (
    <>
      <p className="eyebrow">{project.status}</p>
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
        <nav className="work-nav" aria-label="Browse selected work">
          <a href="#featured-work">Featured</a>
          {projectGroups.map(({ id, title }) => <a href={`#${id}`} key={id}>{title}</a>)}
        </nav>
      </div>

      <div id="featured-work"><ProjectCard project={featuredProject} onOpen={openProject} /></div>
      {projectGroups.map(({ id, title, projects }) => (
        <section className="work-group" id={id} key={id} aria-labelledby={`${id}-title`}>
          <h3 className="work-group-title" id={`${id}-title`}>{title}</h3>
          <div className="work-group-list">
            {projects.map((item) => <ProjectCard key={item.name} project={item} onOpen={openProject} />)}
          </div>
        </section>
      ))}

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
