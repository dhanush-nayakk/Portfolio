import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaEnvelope, FaFileDownload, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { Dock } from './reactbits/Interactive';
import './Hero.css';

const HEADLINE = 'Turning ideas into apps that work everywhere.';
const WORDS = HEADLINE.split(' ');

const DOCK_ITEMS = [
  { label: 'GitHub', href: 'https://github.com/dhanush-devv', icon: <FaGithub />, external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhanush-a29b38284/', icon: <FaLinkedinIn />, external: true },
  { label: 'Email', href: 'mailto:dhanush.nayak.100@gmail.com', icon: <FaEnvelope /> },
  { label: 'Resume', href: '/Dhanush_Resume_updated.pdf', icon: <FaFileDownload />, download: true },
];

const ease = [0.22, 1, 0.36, 1];
const THIN = "'wght' 200, 'wdth' 75, 'opsz' 96";
const BOLD = "'wght' 760, 'wdth' 100, 'opsz' 96";
// Headline entrance timing (seconds)
const START_DELAY = 0.8; // pause before the first word appears
const WORD_STAGGER = 0.16; // gap between each word
const WORD_DURATION = 1.0;
const INTRO_DONE = START_DELAY + WORDS.length * WORD_STAGGER + WORD_DURATION * 0.6;

// Variable proximity (React Bits): letters near the pointer thin out, then spring back.
const PROXIMITY_RADIUS = 170;
const WGHT_FAR = 760;
const WGHT_NEAR = 240;

const useVariableProximity = (containerRef, letterRefs, enabled) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) return undefined;

    let pointer = null;
    let raf = null;

    const update = () => {
      raf = null;
      letterRefs.current.forEach((el) => {
        if (!el) return;
        let wght = WGHT_FAR;
        if (pointer) {
          const r = el.getBoundingClientRect();
          const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
          const t = Math.max(0, 1 - d / PROXIMITY_RADIUS);
          wght = WGHT_FAR - (WGHT_FAR - WGHT_NEAR) * t * t * (3 - 2 * t); // smoothstep falloff
        }
        el.style.fontVariationSettings = `'wght' ${Math.round(wght)}, 'wdth' 100, 'opsz' 96`;
      });
    };
    const schedule = () => {
      if (raf === null) raf = requestAnimationFrame(update);
    };
    const onMove = (e) => {
      pointer = { x: e.clientX, y: e.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [containerRef, letterRefs, enabled]);
};

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

const Hero = () => {
  const reduced = useReducedMotion();
  const headlineRef = useRef(null);
  const letterRefs = useRef([]);
  const [ready, setReady] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setFinePointer(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    // The proximity effect takes over once the entrance has finished.
    const t = setTimeout(() => setReady(true), (reduced ? 0 : INTRO_DONE) * 1000);
    return () => clearTimeout(t);
  }, [reduced]);

  useVariableProximity(headlineRef, letterRefs, ready && finePointer && !reduced);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="hero">
      <div className="hero-inner">
        {/* Entrance: each word rises out of its own line while growing from thin to bold.
            After that, letters respond to the pointer (variable proximity). */}
        <h1
          ref={headlineRef}
          className={`hero-headline ${ready ? 'is-ready' : ''}`}
          aria-label={HEADLINE}
        >
          {(() => {
            let n = 0;
            return WORDS.map((word, i) => (
              <React.Fragment key={i}>
                <span className="hero-word-mask" aria-hidden="true">
                  {/* Invisible bold copy reserves the word's final width, so lines never re-wrap
                      while the visible word animates its weight. */}
                  <span className="hero-word-sizer">{word}</span>
                  <motion.span
                    className="hero-word"
                    initial={reduced ? false : { y: '110%', filter: 'blur(8px)', fontVariationSettings: THIN }}
                    animate={{ y: '0%', filter: 'blur(0px)', fontVariationSettings: BOLD }}
                    transition={{
                      y: { duration: WORD_DURATION, delay: START_DELAY + i * WORD_STAGGER, ease },
                      filter: { duration: WORD_DURATION, delay: START_DELAY + i * WORD_STAGGER, ease },
                      fontVariationSettings: {
                        duration: WORD_DURATION * 1.3,
                        delay: START_DELAY + 0.15 + i * WORD_STAGGER,
                        ease,
                      },
                    }}
                  >
                    {Array.from(word).map((ch) => {
                      const idx = n;
                      n += 1;
                      return (
                        <span
                          key={idx}
                          className="hero-letter"
                          ref={(el) => {
                            letterRefs.current[idx] = el;
                          }}
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </motion.span>
                </span>{' '}
              </React.Fragment>
            ));
          })()}
        </h1>

        <div className="hero-body">
          <motion.p className="hero-lede" {...fadeUp(INTRO_DONE)}>
            I'm a full-stack developer. I design and build complete applications, from the database
            and API to the interface people use, with React for the web and React Native for mobile.
          </motion.p>

          <motion.div className="hero-actions" {...fadeUp(INTRO_DONE + 0.1)}>
            <a href="#projects" className="btn btn--solid" onClick={scrollTo('projects')}>
              See my projects
            </a>
            <a href="/Dhanush_Resume_updated.pdf" download className="btn btn--ghost">
              Download resume
            </a>
            <p className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              Open to full-time roles
            </p>
          </motion.div>
        </div>

        <motion.div className="hero-dock" {...fadeUp(INTRO_DONE + 0.2)}>
          <Dock items={DOCK_ITEMS} />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
