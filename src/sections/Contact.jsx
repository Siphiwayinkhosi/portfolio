import { ArrowUpRightIcon } from "../components/Icons";
import { profile } from "../data/portfolio";

const footerLinks = [
  { href: "#work", title: "Work" },
  { href: "#story", title: "Story" },
  { href: "#services", title: "Services" },
  { href: "#skills", title: "Skills" },
  { href: "#experience", title: "Experience" },
];

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-orbits" aria-hidden="true"><i /><i /><i /></div>
      <div className="shell">
        <div className="contact-content">
          <div>
            <h2 id="contact-title">Let’s build<br /><em>something useful.</em></h2>
            <p className="contact-intro">I’m open to software roles, web projects, and automation work.</p>
          </div>
          <div className="contact-info">
            <a href={`mailto:${profile.email}`} aria-label={`Email me at ${profile.email}`}>
              <span>Email</span><strong>{profile.email}</strong><ArrowUpRightIcon size={17} />
            </a>
            {profile.phoneNumbers.map(({ href, display, label }) => (
              <a href={href} key={href}><span>{label}</span><strong>{display}</strong><ArrowUpRightIcon size={17} /></a>
            ))}
            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon size={15} /></a>
              <a href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon size={15} /></a>
            </div>
          </div>
        </div>
        <footer className="site-footer">
          <div className="footer-identity">
            <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
            <span>{profile.role}</span>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {footerLinks.map(({ href, title }) => <a href={href} key={href}>{title}</a>)}
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
          </nav>
        </footer>
      </div>
    </section>
  );
}
