import { ArrowUpRightIcon } from "../components/Icons";
import { profile } from "../data/portfolio";

export default function Contact() {
  const email = `mailto:${profile.email}`;

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact-content">
          <div>
            <h2 id="contact-title">Let’s build<br /><em>something useful.</em></h2>
          </div>
          <div className="contact-info">
            <a className="button contact-button" href={email}>Email me <ArrowUpRightIcon size={19} /></a>
            {profile.phoneNumbers.map(({ href, display }) => <a href={href} key={href}>{display}</a>)}
          </div>
        </div>
        <footer className="site-footer">
          <span>{profile.name} · {profile.location}</span>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon size={15} /></a>
            <a href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon size={15} /></a>
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </footer>
      </div>
    </section>
  );
}
