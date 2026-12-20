import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import { createScore } from "../motion/score";

function SoundControl({ journey }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const desired = useRef(false);

  useEffect(() => {
    const state = journey.current;
    return () => {
      state.score?.destroy();
      state.score = null;
    };
  }, [journey]);

  async function toggle() {
    const state = journey.current;
    desired.current = !desired.current;
    if (!desired.current) {
      state.score?.stop();
      setPlaying(false);
      return;
    }

    try {
      state.score ??= createScore();
      await state.score.start();
      state.score.setProgress(state.progress);
      setPlaying(desired.current);
    } catch {
      desired.current = false;
      setFailed(true);
      state.score?.destroy();
      state.score = null;
    }
  }

  return (
    <button type="button" className="sound-control" onClick={toggle}
      aria-label={failed ? "Sound unavailable" : "Ambient sound"} aria-pressed={playing}
      disabled={failed} title={failed ? "Sound unavailable" : playing ? "Mute sound" : "Play ambient sound"}>
      <span className="waveform" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      <span>{failed ? "Unavailable" : playing ? "Sound on" : "Sound off"}</span>
    </button>
  );
}

export default function Navigation({ journey }) {
  const header = useRef(null);

  useEffect(() => {
    const bar = header.current;
    let last = 0;
    function slide() {
      const y = Math.max(0, window.scrollY);
      bar.classList.toggle("floating", y > 40);
      if (Math.abs(y - last) < 9 && y > 80) return;
      // Leave navigation visible when jumping directly to a section.
      const target = document.getElementById(window.location.hash.slice(1));
      const atAnchor = target && Math.abs(target.getBoundingClientRect().top - bar.offsetHeight) < 2;
      bar.classList.toggle("away", y > 80 && y > last && !atAnchor);
      last = y;
    }
    slide();
    window.addEventListener("scroll", slide, { passive: true });
    return () => window.removeEventListener("scroll", slide);
  }, []);

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-inner">
        <a className="wordmark" href="#top" aria-label={`${profile.name}, home`}>
          <span className="monogram" aria-hidden="true">sm<span>.</span></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#story">Story</a>
          <a className="nav-extra" href="#skills">Skills</a>
          <a className="nav-extra" href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <SoundControl journey={journey} />
      </div>
    </header>
  );
}
