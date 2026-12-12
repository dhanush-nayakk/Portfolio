import React from 'react';
import './About.css';

const About = () => (
  <div className="about section-block">
    <div className="section-inner">
      <header className="section-header">
        <h2 className="section-title">About</h2>
        <p className="section-subtitle">
          Full-stack developer passionate about AI and building reliable, user-centred products.
        </p>
      </header>

      <div className="about-grid">
        <div className="about-intro">
          <p>
            I got into programming out of curiosity about how things work on the web. Now I build
            complete applications, from the database and API to the interface people actually use.
          </p>
        </div>

        <div className="about-text">
          <p>
            Most of my work is on the MERN stack: React on the front, Node and Express behind it,
            MongoDB underneath. I care about clean, maintainable code and interfaces that work as
            well on a phone as on a desktop.
          </p>
          <p>
            Lately I've been focused on AI: using large language models, intelligent automation and
            data-driven features to make real products more useful. My mock-interview app and the
            NLP chatbot I built during my internship came out of that interest.
          </p>
          <p>
            I studied Information Science and Engineering at MITE, Moodabidri, with a CGPA of
            8.94/10, and have completed three internships in full-stack and frontend development.
            Outside of coding I follow new tools and AI research, take part in tech communities and
            contribute to open source.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default About;
