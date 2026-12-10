import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Navigation from "./components/Navigation";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Story from "./sections/Story";
import Work from "./sections/Work";

gsap.registerPlugin(useGSAP);

export default function App() {
  const site = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (window.location.hash && window.location.hash !== "#home") return;

      const intro = gsap.timeline({
        defaults: { duration: 0.8, ease: "power3.out", clearProps: "transform,clipPath" },
      });

      intro
        .from(".hero-line > span", { yPercent: 105, stagger: 0.12 })
        .from(".hero-photo", { clipPath: "inset(6% 0 6% 0 round 16px)" }, 0.04);
    });

    return () => media.revert();
  }, { scope: site });

  return (
    <div ref={site}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Story />
        <Contact />
      </main>
    </div>
  );
}
