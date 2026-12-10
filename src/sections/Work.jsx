import CrmPreview from "../components/CrmPreview";
import { ArrowUpRightIcon } from "../components/Icons";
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

function ProjectReference({ project }) {
  const isCrm = project === featuredProject;

  return (
    <details
      className={`project-reference tone-${project.tone}`}
      id={isCrm ? "featured-work" : undefined}
      name="selected-work"
    >
      <summary className="project-summary">
        <span className="project-name">{project.name}</span>
        <span className="project-category">{project.category}</span>
        <span className="project-toggle" aria-hidden="true" />
      </summary>
      <div className="project-panel">
        <div className="project-details">
          <p className="eyebrow">{project.status}</p>
          <p className="project-intro">{project.summary}</p>
          <dl>
            <div><dt>The brief</dt><dd>{project.problem}</dd></div>
            <div><dt>What I built</dt><dd>{project.contribution}</dd></div>
            <div><dt>How it helps</dt><dd>{project.value}</dd></div>
          </dl>
          <ul className="project-stack detail-tags" aria-label="Technologies and disciplines">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          {project.live && (
            <a className="text-link" href={project.live} target="_blank" rel="noreferrer">
              Visit live site <span className="sr-only">for {project.name}</span><ArrowUpRightIcon size={17} />
            </a>
          )}
        </div>
        <div className="project-media">
          <div className="project-artwork"><ProjectVisual project={project} /></div>
          {isCrm && <p className="project-preview-note">Dashboard recreated with sample data.</p>}
          {project.preview?.gallery && (
            <div className="project-gallery">
              {project.preview.gallery.slice(1).map(({ src, alt }) => (
                <img key={src} src={asset(src)} alt={alt} loading="lazy" decoding="async" />
              ))}
            </div>
          )}
        </div>
      </div>
    </details>
  );
}

export default function Work() {
  return (
    <section className="work shell" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected <em>work</em></h2>
        <p>Open a project to see what I built.</p>
      </div>

      <div className="work-index">
        {projectGroups.map(({ id, title, projects }) => (
          <section className="work-group" id={id} key={id} aria-labelledby={`${id}-title`}>
            <h3 className="work-group-title" id={`${id}-title`}>{title}</h3>
            <div className="work-group-list">
              {projects.map((project) => <ProjectReference key={project.name} project={project} />)}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
