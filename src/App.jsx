import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Navigation from "./components/Navigation";
import Contact from "./sections/Contact";
import Capabilities from "./sections/Capabilities";
import Hero from "./sections/Hero";
import Story from "./sections/Story";
import Work from "./sections/Work";
import { animateHero, animatePortfolioSections, animateStory } from "./motion/scroll";

gsap.registerPlugin(useGSAP);

export default function App() {
  const site = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference) and (min-height: 540px)", () => (
      animateHero(site.current.querySelector(".hero-scroll"))
    ));

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const { hash } = window.location;
      if (!hash || hash === "#home" || hash === "#top") {
        const intro = gsap.timeline({
          defaults: { duration: 0.76, ease: "power3.out", clearProps: "transform,opacity,clipPath" },
        });

        intro
          .from(".hero-line > span", { yPercent: 105, stagger: 0.095 }, 0.03)
          .from(".hero-portrait-outline", { clipPath: "inset(0 0 22% 30%)", opacity: 0, clearProps: "clipPath,opacity" }, 0.04)
          .from(".hero-photo", { clipPath: "inset(0 16% 0 0)" }, 0.1)
          .from(".hero-role, .hero-intro, .hero-actions, .hero-links", {
            y: 11, opacity: 0, duration: 0.5, stagger: 0.06,
          }, 0.19);
      }

      animateStory(site.current.querySelector(".story-process"));
      return animatePortfolioSections(site.current);
    });

    // React renders fragment targets after the initial document navigation.
    const target = document.getElementById(window.location.hash.slice(1));
    const anchorFrame = target && requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "instant" });
    });

    return () => {
      if (anchorFrame) cancelAnimationFrame(anchorFrame);
      media.revert();
    };
  }, { scope: site });

  return (
    <div ref={site}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Story />
        <Capabilities />
        <Contact />
      </main>
    </div>
  );
}
