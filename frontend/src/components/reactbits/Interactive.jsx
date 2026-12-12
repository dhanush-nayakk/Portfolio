import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// React Bits "Dock": macOS-style magnification on hover.
const DockItem = ({ mouseX, href, label, children, download, external }) => {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (val) => {
    const r = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - r.x - r.width / 2;
  });
  const size = useSpring(useTransform(distance, [-140, 0, 140], [46, 66, 46]), {
    mass: 0.1,
    stiffness: 160,
    damping: 12,
  });

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={label}
      className="rb-dock-item"
      style={{ width: size, height: size }}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
      <span className="rb-dock-label">{label}</span>
    </motion.a>
  );
};

export const Dock = ({ items }) => {
  const mouseX = useMotionValue(Infinity);
  return (
    <motion.div
      className="rb-dock"
      onMouseMove={(e) => canHover() && mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
    >
      {items.map((it) => (
        <DockItem key={it.label} mouseX={mouseX} {...it}>
          {it.icon}
        </DockItem>
      ))}
    </motion.div>
  );
};

// Scroll progress bar pinned to the top of the viewport.
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return <motion.div className="rb-scroll-progress" style={{ scaleX }} aria-hidden="true" />;
};
