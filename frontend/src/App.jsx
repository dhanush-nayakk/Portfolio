import React, { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import Navbar from './components/Navbar';
import AnimatedBackground from './components/AnimatedBackground';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { ScrollProgress } from './components/reactbits/Interactive';
import './components/reactbits/reactbits.css';
import './App.css';
import './styles/sections.css';

function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('darkMode') !== null 
      ? localStorage.getItem('darkMode') === 'true'
      : true // Default to dark mode if no preference is stored
  );

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Theme switch: the new theme grows out of the toggle button as a circle
  // (View Transitions API). Falls back to an instant switch where unsupported.
  const toggleDarkMode = (event) => {
    const next = !darkMode;
    const apply = () => {
      document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
      flushSync(() => setDarkMode(next));
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced) {
      apply();
      return;
    }

    const rect = event?.currentTarget?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 36;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  };

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbar = document.querySelector('.navbar');
      const navbarHeight = navbar ? navbar.offsetHeight : 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <AnimatedBackground darkMode={darkMode} />
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} onNavClick={scrollToSection} />
      <main className="main-content" id="main" tabIndex={-1}>
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="experience">
          <Timeline />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
