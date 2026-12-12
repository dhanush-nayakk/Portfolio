import React, { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: 'E-commerce + Admin Dashboard',
    description:
      'A full-stack eCommerce website built using the MERN stack, featuring user authentication, product management, and a powerful admin dashboard for real-time order and inventory control.',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/270/486/non_2x/vector-online-shopping-web-banner.jpg',
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    githubLink: 'https://github.com/Dhanush18100/rabbit.git',
    liveLink: 'https://rabbit-frontend-0und.onrender.com',
  },
  {
    title: 'Real-time chat application',
    description:
      'A real-time chatting application built using the MERN stack, Socket.io, and Tailwind CSS for seamless messaging and responsive UI.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNCVDMsUPX4T7a5hmEresRsihHAv8JWg24VkeRJJiw-Q&s=10',
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Socket.io', 'Tailwind CSS'],
    githubLink: 'https://github.com/Dhanush18100/ChatX.git',
    liveLink: 'https://chatx-e7ya.onrender.com',
  },
  {
    title: 'AI-Interview Mocker',
    description:
      'An AI-based interview system that simulates real-time mock interviews using intelligent question generation, voice/text interaction, and performance feedback to help users prepare effectively for job interviews.',
    image:
      'https://thumbs.dreamstime.com/z/ai-stealing-our-jobs-ai-job-interview-generative-ai-ai-getting-interviewed-job-ai-taking-our-jobs-office-robot-machine-274169270.jpg',
    tags: ['Next.js', 'Drizzle ORM', 'Gemini AI', 'Clerk'],
    githubLink: 'https://github.com/Dhanush18100/AI_Mock_Interview.git',
    liveLink: 'https://ai-mock-interview-zeta-lilac.vercel.app',
  },
  {
    title: 'Smart Study',
    description:
      'A full-stack MERN application that enables students to share study materials and access learning resources uploaded by other students.',
    image: 'smartStudy.png',
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    githubLink: 'https://github.com/Dhanush18100/SmartStudy.git',
    liveLink: 'https://smartstudy-frontend-xunm.onrender.com/',
  },
  {
    title: 'Doctor Appointment',
    description:
      'A full-stack MERN application that allows patients to book and manage doctor appointments online, with secure authentication and role-based dashboards for doctors, admins and patients.',
    image: 'https://mobisoftinfotech.com/resources/wp-content/uploads/2018/07/Banner-1.png',
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    githubLink: 'https://github.com/Dhanush18100/CareConnect.git',
    liveLink: 'https://careconnect-frontend-o78v.onrender.com',
  },
  {
    title: 'Food-View',
    description:
      'A platform where users can explore food reels while food partners upload and showcase their dishes through short videos.',
    image:
      'https://s3-figma-hubfile-images-production.figma.com/hub/file/carousel/img/5c2dd049775555d2d4093e0c2dfeae5dce619d8d',
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    githubLink: 'https://github.com/Dhanush18100/food_view.git',
    liveLink: 'https://food-view-frontend.onrender.com/register',
  },
];

// Shows the project screenshot; if it fails to load, a quiet title card takes its place
// (no dependency on an external placeholder service).
const ProjectImage = ({ project }) => {
  const [failed, setFailed] = useState(false);
  const src = project.image.startsWith('http') ? project.image : `/${project.image}`;

  if (failed) {
    return (
      <div className="work-fallback" role="img" aria-label={`${project.title} (preview not available)`}>
        <span>{project.title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`Screenshot of ${project.title}`}
      width="1280"
      height="800"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
};

const Projects = () => (
  <div className="work section-block">
    <div className="section-inner">
      <header className="section-header">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Full-stack apps, real-time systems and AI tools. Each one is deployed and has its source on GitHub.
        </p>
      </header>

      <ul className="work-list">
        {projects.map((project) => (
          <li key={project.title}>
            <div className="work-row">
              <div className="work-media">
                <ProjectImage project={project} />
              </div>

              <div className="work-info">
                <h3 className="work-title">{project.title}</h3>
                <p className="work-desc">{project.description}</p>
                <ul className="work-tags" aria-label="Built with">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="work-links">
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
                      Open live demo <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                    <FaGithub aria-hidden="true" /> View code
                  </a>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <a
        href="https://github.com/dhanush-devv"
        target="_blank"
        rel="noopener noreferrer"
        className="work-more"
      >
        More projects on GitHub
      </a>
    </div>
  </div>
);

export default Projects;
