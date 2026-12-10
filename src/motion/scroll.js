import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateHero(root) {
  const stage = root.querySelector(".hero-stage");
  const select = gsap.utils.selector(root);
  const intro = select(".hero");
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
      end: () => "+=" + Math.round(window.innerHeight * (window.innerWidth > 760 ? 1.9 : 1.45)),
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  scroll
    .set(scene, { visibility: "visible" }, 0)
    .fromTo(select(".hero-film-progress span"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
    .to(select(".portrait-type"), { xPercent: 25, duration: 0.22 }, 0)
    .to(intro, { yPercent: -6, scale: 0.96, autoAlpha: 0, duration: 0.22 }, 0)
    .to(select(".hero-scroll-note"), { autoAlpha: 0, duration: 0.1 }, 0)
    .to(scene, { opacity: 1, duration: 0.15 }, 0.05)
    .to(mask, { "--mask-size": "235vmax", duration: 0.26, ease: "power1.in" }, 0.16)
    .to(mask, { "--mask-size": "570vmax", duration: 0.14, ease: "power1.in" }, 0.42)
    .fromTo(select(".hero-film img"), { scale: 1.16 }, { scale: 1.02, duration: 0.68 }, 0.08)
    .to(backdrop, { opacity: 1, duration: 0.16 }, 0.46)
    .to(mask, { opacity: 0, duration: 0.10 }, 0.52)
    .fromTo(workflow, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.56)
    .fromTo(select(".hero-film-workflow span"), { y: 9, opacity: 0.4 }, {
      y: 0, opacity: 1, duration: 0.05, stagger: 0.014,
    }, 0.62)
    .to(workflow, { autoAlpha: 0, y: -17, duration: 0.08 }, 0.76)
    .fromTo(outro, { clipPath: "inset(100% 0 0 0)" }, {
      clipPath: "inset(0% 0 0 0)", duration: 0.2, ease: "power2.inOut",
    }, 0.8)
    .fromTo(select(".hero-film-outro :is(span, em)"), { yPercent: 66 }, {
      yPercent: 0, duration: 0.16, stagger: 0.025, ease: "power2.out",
    }, 0.82);

  return () => root.classList.remove("is-cinematic");
}

export function animateWork(root) {
  const artwork = gsap.utils.toArray(".project-motion-frame", root);

  artwork.forEach((frame, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    gsap.fromTo(frame, {
      yPercent: 14,
      scale: 1.065,
      rotation: direction * 3,
      clipPath: "inset(21% 0 0 0 round 9px)",
    }, {
      yPercent: 0,
      scale: 1,
      rotation: 0,
      clipPath: "inset(0% 0 0 0 round 9px)",
      ease: "power1.out",
      scrollTrigger: {
        trigger: frame.parentElement,
        start: "top 97%",
        end: "top 60%",
        scrub: 0.55,
      },
    });
  });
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
    .fromTo(select(".process-orbit"), { scale: 0.76 }, { scale: 1, duration: 1 }, 0)
    .fromTo(select(".process-signal"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
    .fromTo(select(".process-step"), { y: 19 }, { y: 0, duration: 0.4, stagger: 0.12 }, 0.14);

  rings.forEach((ring, index) => {
    timeline.fromTo(ring, { rotation: 0 }, {
      rotation: [156, -193, 212][index],
      duration: 1,
    }, 0);
  });
}
