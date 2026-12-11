import { profile } from "../data/portfolio";

export default function Navigation() {
  return (
    <header className="site-header" id="top">
      <div className="shell header-inner">
        <a className="wordmark" href="#top" aria-label={`${profile.name}, home`}>
          <span className="monogram" aria-hidden="true">sm<span>.</span></span>
          <span className="wordmark-name">Siphiwayinkhosi<br />Mahlalela</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#story">Story</a>
          <a className="nav-extra" href="#skills">Skills</a>
          <a className="nav-extra" href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
