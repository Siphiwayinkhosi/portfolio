import { ArrowUpRightIcon } from "../components/Icons";
import { profile, storyChapters } from "../data/portfolio";

const process = [
  { title: "Listen", description: "Find where the work slows down." },
  { title: "Map", description: "Make the steps and handoffs clear." },
  { title: "Build", description: "Connect the interface and the logic." },
  { title: "Refine", description: "Test it against the real workflow." },
];

function ProcessMap() {
  return (
    <div className="story-process">
      <h3>How I work</h3>
      <div className="process-visual" aria-hidden="true">
        <div className="process-grid" />
        <div className="process-orbit">
          <i className="process-ring process-ring-outer" />
          <i className="process-ring process-ring-middle" />
          <i className="process-ring process-ring-inner" />
          <span>sm.</span>
        </div>
        <div className="process-axis">
          <div className="process-signal" />
          <i className="process-pulse" />
        </div>
      </div>
      <ol className="process-steps">
        {process.map(({ title, description }) => (
          <li className="process-step" key={title}><strong>{title}</strong><span>{description}</span></li>
        ))}
      </ol>
    </div>
  );
}

export default function Story() {
  return (
    <section className="story" id="story" aria-labelledby="story-title">
      <div className="shell">
        <div className="story-intro">
          <div>
            <p className="eyebrow">My story</p>
            <h2 id="story-title">I start with <em>how people work.</em></h2>
          </div>
          <div className="story-copy">
            <p>
              I’m a software engineer based in Eswatini. Working on websites and
              internal tools taught me to look at the whole workflow, from how
              someone finds a service to what the team does after an enquiry comes in.
            </p>
            <p>
              I like building across that handoff. That might mean speeding up a
              landing page, giving a team one place to handle messages, or automating
              a report they build by hand every week.
            </p>
            <a className="text-link" href={profile.cv} download>Download my CV <ArrowUpRightIcon size={17} /></a>
          </div>
        </div>

        <div className="story-chapters">
          {storyChapters.map(({ label, title, text }) => (
            <article key={label}>
              <p className="eyebrow">{label}</p>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <ProcessMap />
      </div>
    </section>
  );
}
