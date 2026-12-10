import { ArrowUpRightIcon } from "../components/Icons";
import { experience, profile, services, skillGroups } from "../data/portfolio";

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

        <div className="practice">
          <div className="experience" id="experience">
            <h3>What I do</h3>
            <dl>
              {services.map(({ title, description }) => (
                <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
              ))}
            </dl>
            <p className="practice-note">{experience[0].context}</p>
          </div>
          <div className="skills" id="skills">
            <h3>Tools I work with</h3>
            <dl>
              {skillGroups.map(({ title, tools }) => (
                <div key={title}><dt>{title}</dt><dd>{tools}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
