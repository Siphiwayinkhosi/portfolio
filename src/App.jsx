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

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const { hash } = window.location;
      if (!hash || hash === "#home" || hash === "#top") {
        const intro = gsap.timeline({
          defaults: { duration: 0.8, ease: "power3.out", clearProps: "transform,clipPath" },
        });

        intro
          .from(".hero-line > span", { yPercent: 105, stagger: 0.12 })
          .from(".hero-photo", { clipPath: "inset(6% 0 6% 0 round 16px)" }, 0.04)
          .from(".portrait-type", { marginLeft: "-18%", opacity: 0, clearProps: "marginLeft,opacity" }, 0.17);
      }

      animateStory(site.current.querySelector(".story-process"));
      return animatePortfolioSections(site.current);
    });

    media.add("(prefers-reduced-motion: no-preference) and (min-height: 540px)", () => (
      animateHero(site.current.querySelector(".hero-scroll"))
    ));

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
