import React from 'react';
import './Footer.css';

const LINKS = [
  { name: 'GitHub', url: 'https://github.com/dhanush-devv' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dhanush-a29b38284/' },
  { name: 'Email', url: 'mailto:dhanush.nayak.100@gmail.com' },
  { name: 'Resume', url: '/Dhanush_Resume_updated.pdf' },
];

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <p className="footer-name">Dhanush</p>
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
