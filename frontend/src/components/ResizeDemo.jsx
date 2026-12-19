import React, { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { FiGrid, FiHome, FiMessageSquare, FiPause, FiPlay, FiUser } from 'react-icons/fi';
import { scrollToSection } from '../smoothScroll';
import useAutoScroll from './useAutoScroll';
import './ResizeDemo.css';

const ProfileCard = lazy(() => import('./reactbits/ProfileCard'));

// The picture on my card. To use a photo, put it in public/ and name it here, e.g. '/dhanush.webp'.
const PHOTO = '/code-art.svg';

const TILES = [
  { id: 'ai-interview', title: 'AI-Interview Mocker', stack: 'Next.js, Gemini' },
  { id: 'chat-app', title: 'Real-time chat app', stack: 'MERN, Socket.io' },
  { id: 'doctor-appointment', title: 'Doctor Appointment', stack: 'MERN stack' },
  { id: 'smart-study', title: 'Smart Study', stack: 'MERN stack' },
];

// Boxes are [left, top, width, height] in %, so CSS transitions can carry them between devices.
// `menu` and `page` divide the screen. `length` is how tall the scrolling content is compared
// with the page; the card and tiles are placed inside that content.
const LAYOUTS = {
  phone: {
    menu: [0, 88, 100, 12],
    page: [0, 0, 100, 88],
    length: 309,
    card: [6, 3.6, 88, 23.3], // starts below the camera
    tiles: [0, 1, 2, 3].map((i) => [6, 28.3 + i * 17.9, 88, 16.5]),
  },
  tablet: {
    menu: [0, 0, 100, 12],
    page: [0, 12, 100, 88],
    length: 204,
    card: [4, 1.7, 92, 39.9],
    tiles: [[4, 43.7, 45, 26.2], [51, 43.7, 45, 26.2], [4, 72, 45, 26.2], [51, 72, 45, 26.2]],
  },
  laptop: {
    menu: [0, 0, 12, 100],
    page: [12, 0, 88, 100],
    length: 253,
    card: [4, 1.4, 92, 35.7],
    tiles: [[4, 39, 45, 28.8], [51, 39, 45, 28.8], [4, 69.7, 45, 28.8], [51, 69.7, 45, 28.8]],
  },
};
const NAMES = { phone: 'Phone', tablet: 'Tablet', laptop: 'Laptop' };

const deviceAt = (size) => {
  if (size < 0.3) return 'phone';
  return size < 0.72 ? 'tablet' : 'laptop';
};

const box = ([left, top, width, height]) => ({
  left: `${left}%`,
  top: `${top}%`,
  width: `${width}%`,
  height: `${height}%`,
});

const PHONE_WIDTH = 146;
const BASE_OVERHANG = 16; // the laptop's base is wider than its screen
const clamp = (n) => Math.min(1, Math.max(0, n));

// The headline, acted out: an idea (outlines) becomes an app, and the app fits every screen.
// Visitors can drag the edge to try it.
const ResizeDemo = ({ startDelay = 0, darkMode = true }) => {
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const pageRef = useRef(null);
  const intro = useRef(null);
  const grab = useRef(0); // distance from the pointer to the device's edge while dragging
  const [room, setRoom] = useState(352);
  const size = useMotionValue(reduced ? 1 : 0); // 0 = phone, 1 = laptop
  const [percent, setPercent] = useState(reduced ? 100 : 0);
  const [built, setBuilt] = useState(Boolean(reduced));
  const [settled, setSettled] = useState(false); // the intro is over
  const [paused, setPaused] = useState(false);
  useAutoScroll(pageRef, settled && !paused && !reduced);
  const device = deviceAt(percent / 100);
  const layout = LAYOUTS[device];

  useMotionValueEvent(size, 'change', (v) => setPercent(Math.round(v * 100)));
  const laptopWidth = room - BASE_OVERHANG;
  const width = useTransform(size, (v) => PHONE_WIDTH + v * (laptopWidth - PHONE_WIDTH));
  const height = useTransform(size, [0, 0.5, 1], [310, 286, 226]);
  const radius = useTransform(size, [0, 0.5, 1], ['30px', '20px', '11px']);
  const radiusBottom = useTransform(size, [0, 0.5, 1], ['30px', '20px', '3px']); // square at the hinge

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width));
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  // Plays once: fill in the outlines, then grow from phone to laptop.
  useEffect(() => {
    if (reduced) return undefined;
    const fill = setTimeout(() => setBuilt(true), (startDelay + 0.9) * 1000);
    intro.current = animate(size, [0, 0.5, 0.5, 1], {
      delay: startDelay + 2.2,
      duration: 3.2,
      times: [0, 0.35, 0.6, 1],
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => setSettled(true),
    });
    return () => {
      clearTimeout(fill);
      intro.current.stop();
    };
  }, [reduced, size, startDelay]);

  const takeOver = () => {
    intro.current?.stop();
    setBuilt(true);
    setSettled(true);
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.focus({ preventScroll: true });
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = e.currentTarget.parentElement.getBoundingClientRect().left - e.clientX;
    takeOver();
  };
  const onPointerMove = (e) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    // The device is centered, so it grows by the same amount on both sides.
    const { left, width: stageWidth } = stageRef.current.getBoundingClientRect();
    const half = left + stageWidth / 2 - (e.clientX + grab.current);
    size.set(clamp((half * 2 - PHONE_WIDTH) / (laptopWidth - PHONE_WIDTH)));
  };
  const onKeyDown = (e) => {
    const now = size.get();
    const next = {
      ArrowLeft: now + 0.1, // the edge moves left as the screen grows
      ArrowUp: now + 0.1,
      ArrowRight: now - 0.1,
      ArrowDown: now - 0.1,
      Home: 0,
      End: 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    takeOver();
    size.set(clamp(next));
  };

  return (
    <div className="resize" ref={stageRef} role="group" aria-label="My projects in an app that fits any screen">
      <div className="resize-area">
        <motion.div
          className={`resize-device is-${device} ${built ? 'is-built' : ''}`}
          style={{ width, height, '--r': radius, '--rb': radiusBottom }}
        >
          <span className="resize-buttons" aria-hidden="true" />
          <span className="resize-base" aria-hidden="true" />
          <div className="resize-bezel">
            <div className="resize-screen">
              <div className="resize-menu" style={box(layout.menu)} aria-hidden="true">
                <FiHome />
                <FiGrid />
                <FiMessageSquare />
                <FiUser />
              </div>
              <div
                className="resize-page"
                ref={pageRef}
                style={box(layout.page)}
                role="region"
                aria-label="About me and my projects"
                tabIndex={0}
              >
                <div className="resize-content" style={{ height: `${layout.length}%` }}>
                  <div className="resize-card" style={box(layout.card)}>
                    {built && (
                      <Suspense fallback={null}>
                        <ProfileCard
                          avatarUrl={PHOTO}
                          name="Dhanush"
                          title="Full-stack developer"
                          handle="dhanush-nayakk"
                          status="Open to work"
                          statusColor={darkMode ? '#8fd6bd' : '#0b8f68'}
                          contactText="Contact"
                          onContactClick={() => scrollToSection('contact')}
                          theme={darkMode ? 'dark' : 'light'}
                          backdropColor="#14284a"
                          holo={0.3}
                          radius={10}
                          tiltStrength={7}
                          parallax={5}
                        />
                      </Suspense>
                    )}
                  </div>
                  {TILES.map((tile, i) => (
                    // The card's button does the same for the keyboard; its click lands here too.
                    <div
                      key={tile.id}
                      className="resize-tile"
                      style={{ ...box(layout.tiles[i]), '--i': i }}
                      onClick={() => built && scrollToSection(tile.id)}
                    >
                      {built && (
                        <Suspense fallback={null}>
                          <ProfileCard
                            avatarUrl={`/projects/thumbs/${tile.id}.webp`}
                            name={tile.title}
                            title={tile.stack}
                            handle=""
                            status=""
                            contactText="View"
                            theme={darkMode ? 'dark' : 'light'}
                            radius={8}
                            glare={0.35}
                            tiltStrength={8}
                            parallax={4}
                            intro={false}
                          />
                        </Suspense>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <span className="resize-glass" aria-hidden="true" />
            </div>
            <span className="resize-camera" aria-hidden="true" />
          </div>

          <div
            className="resize-handle"
            role="slider"
            tabIndex={0}
            aria-label="Screen size"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-valuetext={NAMES[device]}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onKeyDown={onKeyDown}
          >
            <span className="resize-grip" />
          </div>
        </motion.div>
      </div>
      <div className="resize-caption">
        <p aria-hidden="true">
          <span>{NAMES[device]}</span>
          <span>Drag to resize</span>
        </p>
        {!reduced && (
          <button
            type="button"
            className="resize-toggle"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Scroll the projects' : 'Pause the scrolling projects'}
          >
            {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
};

export default ResizeDemo;
