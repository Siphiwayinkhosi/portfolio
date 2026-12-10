import { ArrowDownIcon } from "../components/Icons";
import { asset, profile } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-role"><span /> Software Engineer · Eswatini</p>
        <h1 className="hero-title" id="hero-title">
          <span className="hero-line"><span>I build for</span></span>
          <em className="hero-line"><span>the real world.</span></em>
        </h1>
        <p className="hero-intro">
          I’m <strong>{profile.name}</strong>. I build websites, internal tools,
          and automations that make everyday work easier.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <ArrowDownIcon size={19} />
          </a>
          <a className="text-link" href="#contact">Get in touch</a>
        </div>
      </div>

      <figure className="hero-figure">
        <div className="hero-photo">
          <img
            alt="Siphiwayinkhosi Mahlalela"
            fetchPriority="high"
            height="1080"
            src={asset("images/siphiwayinkhosi-mahlalela.jpg")}
            width="810"
          />
        </div>
        <figcaption className="hero-caption">
          <span className="availability-dot" /> Open to projects and roles
        </figcaption>
      </figure>
    </section>
  );
}
