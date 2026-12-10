import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateHero(root) {
  const stage = root.querySelector(".hero-stage");
  const select = gsap.utils.selector(root);
  const copy = select(".hero-copy");
  const portrait = select(".hero-figure");
  const scene = select(".hero-film");
  const mask = select(".hero-film-mask");
  const backdrop = select(".hero-film-full");
  const workflow = select(".hero-film-workflow");
  const outro = select(".hero-film-outro");

  root.classList.add("is-cinematic");

  const scroll = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      id: "hero-film",
      trigger: root,
      pin: stage,
      refreshPriority: 1,
      start: () => stage.offsetHeight > window.innerHeight + 2 ? "bottom bottom" : "top top",
      end: () => "+=" + Math.round(window.innerHeight * (window.innerWidth > 760 ? 2.28 : 1.66)),
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  scroll
    .set(scene, { visibility: "visible" }, 0)
    .fromTo(select(".hero-film-progress span"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
    .to(copy, { yPercent: -9, autoAlpha: 0, duration: 0.18 }, 0)
    .to(portrait, { xPercent: () => window.innerWidth > 760 ? -16 : 0, yPercent: -4, scale: 1.21, duration: 0.25 }, 0)
    .to(select(".hero-portrait-outline"), { x: 22, y: -15, duration: 0.21 }, 0)
    .to(portrait, { autoAlpha: 0, duration: 0.09 }, 0.16)
    .to(select(".hero-scroll-note"), { autoAlpha: 0, duration: 0.09 }, 0)
    .to(scene, { opacity: 1, duration: 0.15 }, 0.07)
    .to(mask, { "--mask-size": "235vmax", duration: 0.24, ease: "power1.in" }, 0.17)
    .to(mask, { "--mask-light": 0, duration: 0.27 }, 0.24)
    .to(mask, { "--mask-size": "570vmax", duration: 0.13, ease: "power1.in" }, 0.41)
    .fromTo(select(".hero-film img"), { scale: 1.16 }, { scale: 1.02, duration: 0.6 }, 0.08)
    .to(backdrop, { opacity: 1, duration: 0.14 }, 0.46)
    .to(mask, { opacity: 0, duration: 0.10 }, 0.51)
    .fromTo(workflow, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.09 }, 0.55)
    .fromTo(select(".hero-film-workflow span"), { y: 9, opacity: 0.4 }, {
      y: 0, opacity: 1, duration: 0.05, stagger: 0.012,
    }, 0.6)
    .to(workflow, { autoAlpha: 0, y: -15, duration: 0.08 }, 0.72)
    .fromTo(outro, { clipPath: "inset(100% 0 0 0)" }, {
      clipPath: "inset(0% 0 0 0)", duration: 0.18, ease: "power2.inOut",
    }, 0.69)
    .fromTo(select(".hero-film-finale-copy > *"), { yPercent: 42, opacity: 0 }, {
      yPercent: 0, opacity: 1, duration: 0.12, stagger: 0.025, ease: "power2.out",
    }, 0.76)
    .fromTo(select(".hero-build-bed"), { scale: 0.65, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18 }, 0.73)
    .fromTo(select(".hero-build-plane"), {
      xPercent: 26, yPercent: 46, rotationX: 67, rotationY: -26, rotationZ: -42, scale: 0.71, opacity: 0,
    }, {
      xPercent: 0, yPercent: (index) => 20 - index * 19, rotationX: 54, rotationY: 0, rotationZ: -29,
      scale: 1, opacity: 1, duration: 0.125, stagger: 0.025, ease: "power2.out",
    }, 0.72)
    .to(select(".hero-build-plane"), {
      xPercent: (index) => (1 - index) * 7, yPercent: (index) => (1 - index) * 36,
      rotationX: 48, rotationZ: -27, duration: 0.11, ease: "power2.inOut",
    }, 0.88)
    .fromTo(select(".hero-build-bridges"), { scaleY: 0.22, opacity: 0 }, {
      scaleY: 1, opacity: 0.72, duration: 0.11, ease: "power2.out",
    }, 0.87)
    .fromTo(select(".hero-build-scan"), { top: "24%", opacity: 0 }, {
      top: "77%", opacity: 0.78, duration: 0.105,
    }, 0.86)
    .to(select(".hero-build-scan"), { opacity: 0, duration: 0.035 }, 0.965);

  return () => root.classList.remove("is-cinematic");
}

export function animatePortfolioSections(root) {
  const select = gsap.utils.selector(root);
  const work = root.querySelector("#work");
  const experience = root.querySelector(".experience-list");
  const contact = root.querySelector(".contact");

  const workEntry = gsap.timeline({
    scrollTrigger: { trigger: ".work-index", start: "top 92%", end: "top 35%", scrub: 0.45 },
  });
  workEntry
    .fromTo(select(".work-index-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.52, ease: "power2.out" }, 0)
    .fromTo(select(".project-summary"), { y: 15, opacity: 0.76 }, {
      y: 0, opacity: 1, duration: 0.44, stagger: 0.075, ease: "power2.out",
    }, 0.08);

  gsap.utils.toArray(".story-chapters article, .collaboration article", root).forEach((element) => {
    gsap.from(element, {
      y: 20,
      opacity: 0.73,
      duration: 0.68,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: element, start: "top 90%", once: true },
    });
  });

  select(".service-visual").forEach((visual) => {
    const parts = visual.querySelectorAll(".service-glyph i");
    gsap.fromTo(parts, { y: 13, scale: 0.52, opacity: 0.2 }, {
      y: 0, scale: 1, opacity: 1, duration: 0.53, stagger: 0.11, ease: "power2.out",
      scrollTrigger: { trigger: visual, start: "top 94%", end: "center 58%", scrub: 0.45 },
    });
  });

  select(".skill-group").forEach((group) => {
    const stack = gsap.timeline({
      scrollTrigger: { trigger: group, start: "top 92%", end: "center 61%", scrub: 0.4 },
    });
    stack
      .fromTo(group, { "--skill-meter": "0%" }, { "--skill-meter": "100%", duration: 0.7 }, 0)
      .fromTo(group.querySelectorAll(".detail-tags li"), { y: 10, opacity: 0.64 }, {
        y: 0, opacity: 1, duration: 0.44, stagger: 0.035,
      }, 0.11);
  });

  const history = gsap.timeline({
    scrollTrigger: { trigger: experience, start: "top 88%", end: "bottom 58%", scrub: 0.45 },
  });
  history
    .fromTo(select(".experience-rail span"), { scaleY: 0 }, { scaleY: 1, duration: 1, ease: "none" }, 0)
    .fromTo(select(".experience-row > div"), { x: 22, opacity: 0.68 }, {
      x: 0, opacity: 1, duration: 0.34, stagger: 0.23, ease: "power2.out",
    }, 0.12);

  const closing = gsap.timeline({
    scrollTrigger: { trigger: contact, start: "top 95%", end: "bottom bottom", scrub: 0.55 },
  });
  closing
    .fromTo(contact, { "--contact-light": "10%" }, { "--contact-light": "85%", duration: 1, ease: "none" }, 0)
    .fromTo(select(".contact-orbits i"), { scale: 0.66, rotation: -34, opacity: 0.2 }, {
      scale: 1, rotation: (index) => 38 - index * 15, opacity: 1, duration: 0.66, stagger: 0.1,
      ease: "power2.out",
    }, 0)
    .fromTo(select(".contact h2 em, .contact-info > a"), { y: 18, opacity: 0.72 }, {
      y: 0, opacity: 1, duration: 0.52, stagger: 0.09, ease: "power2.out",
    }, 0.13);

  // An expanded project moves every section below the work index.
  const refresh = gsap.delayedCall(0.15, () => ScrollTrigger.refresh()).pause();
  const observer = new ResizeObserver(() => refresh.restart(true));
  observer.observe(work);

  return () => {
    observer.disconnect();
    refresh.kill();
  };
}

export function animateStory(root) {
  const select = gsap.utils.selector(root);
  const rings = select(".process-ring");
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top 91%",
      end: "bottom 56%",
      scrub: 0.55,
    },
  });

  timeline
    .fromTo(root, { "--process-sweep": "15%" }, { "--process-sweep": "72%", duration: 1 }, 0)
    .fromTo(select(".process-orbit"), { scale: 0.62, rotationX: -45, rotationY: -49 }, {
      scale: 1, rotationX: 0, rotationY: 0, duration: 0.83, ease: "power2.out",
    }, 0)
    .fromTo(select(".process-grid"), { scale: 0.73, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 0.82 }, 0)
    .fromTo(select(".process-signal"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
    .fromTo(select(".process-pulse"), { left: "0%", xPercent: 0 }, { left: "100%", xPercent: -100, duration: 1 }, 0)
    .fromTo(select(".process-step"), { y: 24 }, { y: 0, duration: 0.4, stagger: 0.1 }, 0.24);

  rings.forEach((ring, index) => {
    timeline.fromTo(ring, { rotationZ: index * 55, rotationY: (index - 1) * 62 }, {
      rotationZ: [174, -210, 246][index], rotationY: 0, duration: 1,
    }, 0);
  });
}
