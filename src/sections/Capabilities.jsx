import { ArrowUpRightIcon } from "../components/Icons";
import { clientServices, experience, profile, recruiterPoints, services, skillGroups } from "../data/portfolio";

function Tags({ items }) {
  return (
    <ul className="detail-tags">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

const serviceVisuals = ["web", "systems", "automation", "search"];

function ServiceVisual({ variant }) {
  return (
    <div className={`service-visual service-visual-${variant}`} aria-hidden="true">
      <div className="service-glyph">
        <i /><i /><i /><i />
      </div>
    </div>
  );
}

export default function Capabilities() {
  return (
    <div className="shell capabilities">
      <section className="capability-section" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <h2 id="services-title">What I <em>build</em></h2>
          <p>From the first screen to the workflow behind it.</p>
        </div>
        <div className="service-grid">
          {services.map(({ title, description, tags }, index) => (
            <article className="service-card" key={title}>
              <ServiceVisual variant={serviceVisuals[index]} />
              <h3>{title}</h3>
              <p>{description}</p>
              <Tags items={tags} />
            </article>
          ))}
        </div>
      </section>

      <section className="capability-section" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <h2 id="skills-title">Technical <em>skills</em></h2>
          <p>Tools and practices I use across the product stack.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map(({ title, skills }) => (
            <article className="skill-group" key={title}>
              <h3>{title}</h3>
              <Tags items={skills} />
            </article>
          ))}
        </div>
      </section>

      <section className="capability-section" id="experience" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">Experience</h2>
          <a className="text-link" href={profile.cv} download>Download my CV <ArrowUpRightIcon size={17} /></a>
        </div>
        <div className="experience-list">
          <div className="experience-rail" aria-hidden="true"><span /></div>
          {experience.map(({ period, title, context, description }) => (
            <article className="experience-row" key={title}>
              <p className="eyebrow">{period}</p>
              <div><h3>{title}</h3><p>{context}</p></div>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="collaboration">
        <article>
          <h3>For recruiters and teams</h3>
          <ul>{recruiterPoints.map((point) => <li key={point}>{point}</li>)}</ul>
          <a className="text-link" href="#contact">Let’s connect <ArrowUpRightIcon size={17} /></a>
        </article>
        <article>
          <h3>For businesses and founders</h3>
          <p>I can help turn a rough idea, a slow process, or an underperforming website into something ready to use.</p>
          <Tags items={clientServices} />
          <a className="text-link" href="#contact">Start a conversation <ArrowUpRightIcon size={17} /></a>
        </article>
      </div>
    </div>
  );
}
