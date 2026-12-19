import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import { FiPause, FiPlay } from 'react-icons/fi';
import AgentCharacter from './AgentCharacter';
import { scrollToSection } from '../smoothScroll';
import './FooterAgents.css';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const goTo = (id) => ({
  href: `#${id}`,
  onClick: (e) => {
    e.preventDefault();
    scrollToSection(id);
  },
});

// Each agent asks the visitor one question; the answer is a link.
const AGENTS = [
  {
    id: 'claude',
    name: 'Claude',
    question: 'Got an idea you want built?',
    answer: 'Tell Dhanush about it',
    link: goTo('contact'),
  },
  {
    id: 'codex',
    name: 'Codex',
    question: 'Want to read the code?',
    answer: 'Open GitHub',
    link: { href: 'https://github.com/dhanush-nayakk', ...external },
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    question: 'Hiring for your team?',
    answer: 'Download the resume',
    link: { href: '/Dhanush_Resume_updated.pdf', download: true },
  },
  {
    id: 'cursor',
    name: 'Cursor',
    question: 'Which project did you like most?',
    answer: 'Look at them again',
    link: goTo('projects'),
  },
];

// The crew walks from edge to edge without stopping, until a visitor points at an agent.
const SPEED = 60; // pixels per second
const MIN_CROSSING = 3; // seconds, so the crew doesn't pace back and forth on small phones
const LEAVE_MS = 350; // time to move from the agent to its question
const BUBBLE_WIDTH = 264;

const FooterAgents = () => {
  const reduced = useReducedMotion();
  const trackRef = useRef(null);
  const crewRef = useRef(null);
  const leaveTimer = useRef(null);
  const inView = useInView(trackRef);
  const x = useMotionValue(0);
  const [heading, setHeading] = useState(1);
  const [paused, setPaused] = useState(false);
  const [asking, setAsking] = useState(null);
  const [shift, setShift] = useState(0); // keeps the question inside the footer

  const walking = inView && !paused && !reduced && asking === null;

  useEffect(() => {
    if (!walking) return undefined;
    let walk;
    const go = () => {
      walk?.stop();
      const free = Math.max(0, trackRef.current.clientWidth - crewRef.current.offsetWidth);
      if (x.get() > free) x.set(free);
      const target = heading > 0 ? free : 0;
      const distance = Math.abs(target - x.get());
      walk = animate(x, target, {
        duration: free ? Math.max(distance / SPEED, (distance / free) * MIN_CROSSING) : MIN_CROSSING,
        ease: 'linear',
        onComplete: () => setHeading(-heading),
      });
    };
    go();
    window.addEventListener('resize', go);
    return () => {
      window.removeEventListener('resize', go);
      walk.stop();
    };
  }, [walking, heading, x]);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  const ask = (i) => {
    clearTimeout(leaveTimer.current);
    const track = trackRef.current.clientWidth;
    const slot = crewRef.current.offsetWidth / AGENTS.length;
    const left = x.get() + (i + 0.5) * slot - BUBBLE_WIDTH / 2;
    setShift(Math.min(Math.max(left, 0), track - BUBBLE_WIDTH) - left);
    setAsking(i);
  };
  const leave = () => {
    clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setAsking(null), LEAVE_MS);
  };

  // On touch screens a tap asks, and a tap anywhere else sends the crew walking again.
  useEffect(() => {
    if (asking === null) return undefined;
    const onDown = (e) => {
      if (!crewRef.current.contains(e.target)) setAsking(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [asking]);

  return (
    <div
      ref={trackRef}
      className={`crew-track ${walking ? 'is-walking' : ''} ${inView && !paused && !reduced ? 'is-running' : ''}`}
    >
      <motion.ul className="crew" ref={crewRef} style={{ x }}>
        {AGENTS.map((agent, i) => (
          <AgentCharacter
            key={agent.id}
            agent={agent}
            look={asking === null ? heading : Math.sign(asking - i)}
            asking={i === asking}
            shift={shift}
            onAsk={() => ask(i)}
            onLeave={leave}
          />
        ))}
      </motion.ul>

      {!reduced && (
        <button
          type="button"
          className="crew-toggle"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Let the agents walk' : 'Pause the agents'}
        >
          {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
        </button>
      )}
    </div>
  );
};

export default FooterAgents;
