import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Aurora from './reactbits/Aurora';
import './AnimatedBackground.css';

const GlowCursor = lazy(() => import('./reactbits/GlowCursor'));

// The trail compiles its shaders up front, so it waits for the hero entrance to finish.
const GLOW_DELAY = 6000;

const useMedia = (query) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    onChange();
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  }, [query]);
  return matches;
};

const AnimatedBackground = ({ darkMode }) => {
  const reduced = useReducedMotion();
  const finePointer = useMedia('(hover: hover) and (pointer: fine)');
  const [glowReady, setGlowReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGlowReady(true), GLOW_DELAY);
    return () => clearTimeout(t);
  }, []);
  // The aurora belongs to the hero: it fades out over the first screen of scrolling.
  const { scrollY } = useScroll();
  const auroraOpacity = useTransform(scrollY, [0, 700], [1, 0.12]);

  return (
    <div className={`animated-bg ${darkMode ? 'dark' : 'light'}`} aria-hidden="true">
      {darkMode && (
        <motion.div className="animated-bg__aurora" style={{ opacity: auroraOpacity }}>
          <Aurora colorStops={['#1e4fb8', '#7ce8c1', '#2a6fdb']} amplitude={1.0} blend={0.55} speed={0.5} />
        </motion.div>
      )}
      <div className="animated-bg__grain" />
      {/* Light trail behind the content, so it never sits on top of text. */}
      {glowReady && finePointer && !reduced && (
        <Suspense fallback={null}>
          <GlowCursor
            className="animated-bg__glow"
            color={darkMode ? '#8fd6bd' : '#0b8f68'}
            secondaryColor={darkMode ? '#2f9c84' : '#8fd6bd'}
            theme={darkMode ? 'dark' : 'light'}
            intensity={darkMode ? 0.55 : 0.35}
            trailWidth={2}
            linger={1}
            glow={0.8}
            hotspot={0.3}
            quality="medium"
            maxDevicePixelRatio={1}
          />
        </Suspense>
      )}
    </div>
  );
};

export default AnimatedBackground;
