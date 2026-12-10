import { ArrowDownIcon, ArrowUpRightIcon } from "../components/Icons";
import { asset, profile } from "../data/portfolio";

const portrait = asset("images/siphiwayinkhosi-mahlalela.jpg");
const workflow = asset("images/digital-product-workflow-v2.webp");
const steps = ["Idea", "Plan", "Build", "Test", "Ship"];

function Portrait() {
  return (
    <figure className="hero-figure">
      <div className="hero-photo">
        <svg className="portrait-clip-defs" aria-hidden="true">
          <clipPath id="portrait-subject" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.001234568 .000925926)"
              d="M261 179 C261 111 275 63 319 33 C359 9 414 16 457 43 C491 66 508 126 508 184 C517 176 524 185 520 211 C517 248 502 280 485 287 L478 358 C488 367 513 373 542 385 C590 400 652 424 671 468 L740 823 L746 1080 H7 L14 833 L71 515 C76 467 87 444 127 428 C176 404 233 388 292 367 L294 326 C270 299 256 269 258 231 Z"
            />
          </clipPath>
        </svg>
        <div className="portrait-layers">
          <img alt={profile.name} fetchPriority="high" height="1080" src={portrait} width="810" />
          <span className="portrait-type" aria-hidden="true">SIPHIWO</span>
          <img className="portrait-foreground" alt="" height="1080" src={portrait} width="810" />
        </div>
      </div>
      <figcaption className="hero-caption">
        <span className="availability-dot" /> Open to projects and roles
      </figcaption>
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
            <p className="eyebrow hero-role"><span /> Software engineer based in Eswatini</p>
            <h1 className="hero-title" id="hero-title">
              <span className="hero-line"><span>Siphiwayinkhosi</span></span>
              <em className="hero-line"><span>Mahlalela.</span></em>
            </h1>
            <p className="hero-intro">
              I build websites, internal tools, and AI automations
              that make everyday work easier.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowDownIcon size={19} />
              </a>
              <a className="text-link" href="#contact">Get in touch <ArrowUpRightIcon size={16} /></a>
            </div>
            <div className="hero-links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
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
