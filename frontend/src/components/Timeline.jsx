import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import './Timeline.css';

const timelineData = [
  {
    type: 'work',
    role: 'Fullstack Development Intern',
    company: 'Elogixa Technology India Private Limited',
    location: 'Onsite',
    duration: 'January 2026 – May 2026',
    points: [
      'Redesigned the company website with a modern, fully responsive UI using React.js and Tailwind CSS, improving user experience across devices.',
      'Developed and integrated a job application system enabling users to apply for roles directly through the platform.',
      'Built a secure admin portal to manage job postings, including creating, updating, and deleting job listings.',
      'Implemented functionality for admins to view candidate applications, including resume uploads and automated ATS score evaluation.',
      'Integrated an AI-powered chatbot using Dialogflow with NLP to deliver real-time assistance to user queries.'
    ]
  },
  {
    type: 'education',
    degree: 'Bachelor of Engineering',
    field: 'Information Science & Engineering',
    institution: 'Mangalore Institute of Technology & Engineering, Moodabidre',
    duration: 'Expected: May 2026',
    grade: 'CGPA: 8.94/10'
  },
  {
    type: 'work',
    role: 'Frontend Development Intern',
    company: 'Edunet Foundation & IBM SkillBuild',
    location: 'Remote',
    duration: 'August 2025 - September 2025',
    points: [
      'Developed web-based study planner with task management, progress tracking, and visual timelines using HTML5, CSS3, and JavaScript.',
      'Implemented Local Storage for data persistence and created responsive UI with cross-browser compatibility.',
      'Designed an intuitive UI with a reminder system, helping users manage tasks more efficiently and improving productivity.'
    ]
  },
  {
    type: 'work',
    role: 'Web Development Intern',
    company: 'InnoByte Services',
    location: 'Remote',
    duration: 'November 2024 – December 2024',
    points: [
      'Redesigned a guest accommodation website with a modern and responsive user interface using React.js and Tailwind CSS.',
      'Developed reusable React components to improve code maintainability and scalability.',
      'Enhanced website navigation and user experience with an intuitive and visually appealing design.',
      'Optimized layouts for seamless performance across mobile, tablet, and desktop devices.',
      'Implemented responsive design principles and modern frontend development best practices.',
      'Improved page structure, styling, and overall usability to create a more engaging user experience.',
      'Collaborated on frontend development tasks while ensuring clean, efficient, and maintainable code.'
    ]
  },
  {
    type: 'education',
    degree: 'Senior Secondary (12th)',
    field: 'DPUE',
    institution: 'Mahatma Gandhi Memorial College, Udupi',
    duration: '2022',
    grade: 'Percentage: 83.5%'
  },
  {
    type: 'education',
    degree: 'Secondary School (SSLC)',
    field: 'KSEEB',
    institution: 'Parkala High School, Parkala',
    duration: '2020',
    grade: 'Percentage: 87.5%'
  }
];

// Short, stable "commit hash" for each entry, derived from its title.
const shortHash = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
};

const VISIBLE_POINTS = 2;

const Commit = ({ item }) => {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const isWork = item.type === 'work';
  const title = isWork ? item.role : item.degree;
  const org = isWork ? item.company : item.institution;
  const points = item.points || [];
  const extra = points.length - VISIBLE_POINTS;
  const detailsId = `commit-${shortHash(title)}`;

  return (
    <div className={`commit commit--${item.type}`}>
      <motion.span
        className="commit-node"
        aria-hidden="true"
        initial={reduced ? false : { scale: 0.4, opacity: 0.3 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '0px 0px -40% 0px' }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      />
      <div className="commit-body">
        <p className="commit-meta">
          <code className="commit-hash">{shortHash(title + org)}</code>
          <span>{item.duration}</span>
        </p>
        <h3 className="commit-title">{title}</h3>
        <p className="commit-org">
          {org}
          {item.field && <span className="commit-detail">{item.field}</span>}
          {item.location && <span className="commit-detail">{item.location}</span>}
          {item.grade && <span className="commit-detail commit-grade">{item.grade}</span>}
        </p>

        {points.length > 0 && (
          <ul className="commit-points" id={detailsId}>
            {points.slice(0, VISIBLE_POINTS).map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
            <AnimatePresence initial={false}>
              {open &&
                points.slice(VISIBLE_POINTS).map((pt, i) => (
                  <motion.li
                    key={pt}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto', transition: { delay: i * 0.04 } }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {pt}
                  </motion.li>
                ))}
            </AnimatePresence>
          </ul>
        )}

        {extra > 0 && (
          <button
            type="button"
            className="commit-toggle"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Show less' : `Show ${extra} more`}
          </button>
        )}
      </div>
    </div>
  );
};

const Timeline = () => {
  const graphRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: graphRef, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div className="journey section-block">
      <div className="section-inner">
        <header className="section-header">
          <h2 className="section-title">Journey</h2>
          <div>
            <p className="section-subtitle">My work and study history, newest first.</p>
            <ul className="journey-legend">
              <li className="journey-legend--work">Work</li>
              <li className="journey-legend--education">Education</li>
            </ul>
          </div>
        </header>

        <div className="journey-graph" ref={graphRef}>
          <div className="journey-lane journey-lane--work" aria-hidden="true">
            <motion.span className="journey-lane-fill" style={{ scaleY: reduced ? 1 : progress }} />
          </div>
          <div className="journey-lane journey-lane--education" aria-hidden="true">
            <motion.span className="journey-lane-fill" style={{ scaleY: reduced ? 1 : progress }} />
          </div>

          {timelineData.map((item) => (
            <Commit key={item.role || item.degree} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
