import React, { Suspense, lazy } from 'react';
import FooterAgents from './FooterAgents';
import './Footer.css';

const TechText = lazy(() => import('./reactbits/TechText'));

const LINKS = [
  { name: 'GitHub', url: 'https://github.com/dhanush-nayakk' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dhanush-a29b38284/' },
  { name: 'Email', url: 'mailto:dhanush.nayak.100@gmail.com' },
  { name: 'Resume', url: '/Dhanush_Resume_updated.pdf' },
];

const Footer = ({ darkMode }) => (
  <footer className="footer">
    <FooterAgents />
    {/* Closing wordmark: letters can be dragged or clicked and spring back. */}
    <div className="footer-wordmark">
      <Suspense fallback={null}>
        <TechText
          text="Dhanush"
          fontFamily="'Bricolage Grotesque', sans-serif"
          fontWeight={760}
          fontSize={340}
          letterSpacing={-0.03}
          color={darkMode ? '#e8eef8' : '#0f1a2e'}
          accentColor={darkMode ? '#8fd6bd' : '#0b8f68'}
          intro="metrics"
          introDuration={2.2}
          specks={8}
          labels={false}
          speed={0.8}
        />
      </Suspense>
    </div>
    <div className="footer-inner">
      <ul className="footer-links">
        {LINKS.map((link) => (
          <li key={link.name}>
            <a
              href={link.url}
              {...(link.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
      <p className="footer-copy">© {new Date().getFullYear()} Dhanush.</p>
    </div>
  </footer>
);

export default Footer;
