import { useRef } from "react";
import { ArrowDownIcon, ArrowUpRightIcon } from "../components/Icons";
import { asset, profile } from "../data/portfolio";

const portrait = asset("images/siphiwayinkhosi-mahlalela.jpg");
const workflow = asset("images/digital-product-workflow-v2.webp");
const steps = ["Idea", "Plan", "Build", "Test", "Ship"];

function Portrait() {
  const dialog = useRef(null);
  return (
    <>
      <button className="portrait-button" type="button" aria-label="View full portrait" aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}>
        <img alt="" fetchPriority="high" height="1080" src={portrait} width="810" />
        <span aria-hidden="true"><ArrowUpRightIcon size={13} /></span>
      </button>
      <dialog className="portrait-dialog" aria-label={profile.name} ref={dialog}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <img alt={profile.name} height="1080" src={portrait} width="810" />
        <button type="button" aria-label="Close portrait" onClick={() => dialog.current.close()}>×</button>
      </dialog>
    </>
  );
}

function Landscape() {
  return (
    <div className="landscape" aria-hidden="true">
      <div className="lake-fallback">
        <img src={asset("images/blue-hour.webp")} width="1672" height="941" fetchPriority="high" alt="" />
        <div className="lake-halo" />
      </div>
      <canvas className="lake" />
      <div className="landscape-shade" />
    </div>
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
      <div className="summit" />
      <div className="hero-film-full">
        <img alt="" decoding="async" fetchPriority="low" height="941" src={workflow} width="1672" />
      </div>
      <div className="hero-film-mask">
        <img alt="" decoding="async" fetchPriority="low" height="941" src={workflow} width="1672" />
      </div>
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
        <HeroFilm />
        <Landscape />
        <div className="hero shell">
          <div className="hero-copy">
            <div className="hero-identity">
              <Portrait />
              <div>
                <p>{profile.name}</p>
                <p className="hero-role">Software engineer</p>
              </div>
            </div>
            <h1 className="hero-title" id="hero-title">
              <span className="hero-line"><span>Ideas into</span></span>{" "}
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
            </div>
          </div>
          <div className="hero-foot">
            <div className="hero-scroll-note" aria-hidden="true">
              <span><ArrowDownIcon size={17} /></span> Scroll to explore
            </div>
            <div className="hero-links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon size={15} /></a>
              <a href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon size={15} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
