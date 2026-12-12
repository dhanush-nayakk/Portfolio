import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Aurora from './reactbits/Aurora';
import './AnimatedBackground.css';

const AnimatedBackground = ({ darkMode }) => {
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
    </div>
  );
};

export default AnimatedBackground;
