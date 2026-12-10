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
  const elements = gsap.utils.toArray(
    ".work-group, .story-chapters article, .service-card, .skill-group, .experience-row, .collaboration article",
    root,
  );

  elements.forEach((element) => {
    gsap.from(element, {
      y: 16,
      opacity: 0.68,
      duration: 0.62,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: element, start: "top 94%", once: true },
    });
  });

  const contact = root.querySelector(".contact");
  gsap.fromTo(contact, { "--contact-light": "10%" }, {
    "--contact-light": "85%",
    ease: "none",
    scrollTrigger: { trigger: contact, start: "top 92%", end: "bottom bottom", scrub: 0.55 },
  });

  // A disclosure can change the starting position of every reveal below Work.
  const refresh = gsap.delayedCall(0.15, () => ScrollTrigger.refresh()).pause();
  const observer = new ResizeObserver(() => refresh.restart(true));
  observer.observe(root.querySelector("#work"));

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
      start: "top 86%",
      end: "bottom 68%",
      scrub: 0.55,
    },
  });

  timeline
    .fromTo(select(".process-orbit"), { scale: 0.74, rotationX: -21, rotationY: -36 }, {
      scale: 1, rotationX: 0, rotationY: 0, duration: 1,
    }, 0)
    .fromTo(select(".process-grid"), { scale: 0.8, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 1 }, 0)
    .fromTo(select(".process-signal"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
    .fromTo(select(".process-pulse"), { left: "0%", xPercent: 0 }, { left: "100%", xPercent: -100, duration: 1 }, 0)
    .fromTo(select(".process-step"), { y: 19 }, { y: 0, duration: 0.4, stagger: 0.12 }, 0.14);

  rings.forEach((ring, index) => {
    timeline.fromTo(ring, { rotationZ: index * 55, rotationY: (index - 1) * 45 }, {
      rotationZ: [156, -193, 212][index], rotationY: 0,
      duration: 1,
    }, 0);
  });
}
