import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Scroll progress bar pinned to the top of the viewport.
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return <motion.div className="rb-scroll-progress" style={{ scaleX }} aria-hidden="true" />;
};
