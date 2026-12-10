import { ArrowDownIcon, ArrowUpRightIcon } from "../components/Icons";
import { asset, profile } from "../data/portfolio";

const portrait = asset("images/siphiwayinkhosi-mahlalela.jpg");
const workflow = asset("images/digital-product-workflow-v2.webp");
const steps = ["Idea", "Plan", "Build", "Test", "Ship"];

function Portrait() {
  return (
    <figure className="hero-figure">
      <div className="hero-portrait-set">
        <span className="hero-portrait-outline" aria-hidden="true" />
        <div className="hero-photo">
          <img alt={profile.name} fetchPriority="high" height="1080" src={portrait} width="810" />
        </div>
      </div>
      <figcaption className="hero-caption">{profile.name}</figcaption>
    </figure>
  );
}

function BuildLayers() {
  return (
    <div className="hero-build-visual">
      <div className="hero-build-bed" />
      <div className="hero-build-plane hero-build-plane-base">
        <i /><i /><i /><i />
      </div>
      <div className="hero-build-plane hero-build-plane-flow">
        <i /><i /><i />
      </div>
      <div className="hero-build-plane hero-build-plane-interface">
        <div className="hero-build-interface-bar"><i /><i /><i /></div>
        <div className="hero-build-interface-layout"><i /><i /><i /></div>
      </div>
      <div className="hero-build-bridges">
        <i /><i />
      </div>
      <div className="hero-build-scan" />
    </div>
  );
}

function HeroFilm() {
  return (
    <div className="hero-film" aria-hidden="true">
      <div className="hero-film-full">
        <img alt="" decoding="async" fetchPriority="low" height="941" src={workflow} width="1672" />
      </div>
      <div className="hero-film-mask">
        <img alt="" decoding="async" fetchPriority="low" height="941" src={workflow} width="1672" />
      </div>
      <div className="hero-film-edges" />
      <div className="hero-film-progress"><span /></div>
      <div className="hero-film-workflow shell">
        <strong>Behind the build.</strong>
        <div>{steps.map((step) => <span key={step}>{step}</span>)}</div>
      </div>
      <div className="hero-film-outro">
        <div className="shell hero-film-finale">
          <div className="hero-film-finale-copy">
            <span>Websites.</span>
            <span>Systems.</span>
            <em>Automations.</em>
          </div>
          <BuildLayers />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero-scroll" id="home" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero shell">
          <div className="hero-copy">
            <p className="hero-role">Software engineer <span aria-hidden="true" /> Eswatini</p>
            <h1 className="hero-title" id="hero-title">
              <span className="hero-line"><span>Ideas into</span></span>
              <em className="hero-line"><span>working software.</span></em>
            </h1>
            <p className="hero-intro">
              I build websites, internal tools, and AI automations
              that make everyday work easier.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View selected work <ArrowDownIcon size={19} />
              </a>
              <a className="text-link" href="#contact">Get in touch <ArrowUpRightIcon size={16} /></a>
            </div>
            <div className="hero-meta">
              <span className="hero-availability"><i /> Open to projects and roles</span>
              <div className="hero-links">
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
          </div>
          <Portrait />
        </div>
        <div className="hero-scroll-note shell" aria-hidden="true">
          <span /> Scroll to explore <ArrowDownIcon size={15} />
        </div>
        <HeroFilm />
      </div>
    </section>
  );
}
