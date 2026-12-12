import React from 'react';
import './Skills.css';

const skillCategories = [
  {
    title: 'MERN Stack',
    skills: [
      { name: 'MongoDB', icon: '<i class="devicon-mongodb-plain colored"></i>' },
      { name: 'Express.js', icon: '<i class="devicon-express-original"></i>' },
      { name: 'React.js', icon: '<i class="devicon-react-original colored"></i>' },
      { name: 'Node.js', icon: '<i class="devicon-nodejs-plain colored"></i>' },
    ],
  },
  {
    title: 'Web Technologies',
    skills: [
      { name: 'HTML5', icon: '<i class="devicon-html5-plain colored"></i>' },
      { name: 'CSS3', icon: '<i class="devicon-css3-plain colored"></i>' },
      { name: 'JavaScript', icon: '<i class="devicon-javascript-plain colored"></i>' },
      { name: 'Tailwind CSS', icon: '<i class="devicon-tailwindcss-plain colored"></i>' },
      { name: 'Bootstrap', icon: '<i class="devicon-bootstrap-plain colored"></i>' },
    ],
  },
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', icon: '<i class="devicon-javascript-plain colored"></i>' },
      { name: 'TypeScript', icon: '<i class="devicon-typescript-plain colored"></i>' },
      { name: 'Java', icon: '<i class="devicon-java-plain colored"></i>' },
      { name: 'C', icon: '<i class="devicon-c-plain colored"></i>' },
    ],
  },
  {
    title: 'Frameworks, Databases & State',
    skills: [
      { name: 'React Native', icon: '<i class="devicon-reactnative-original colored"></i>' },
      { name: 'Next.js', icon: '<i class="devicon-nextjs-plain"></i>' },
      { name: 'Redis', icon: '<i class="devicon-redis-plain colored"></i>' },
      { name: 'Redux Toolkit', icon: '<i class="devicon-redux-original colored"></i>' },
      { name: 'Context API', icon: '<i class="devicon-react-original colored"></i>' },
      { name: 'Firebase', icon: '<i class="devicon-firebase-plain colored"></i>' },
      { name: 'Supabase', icon: '<i class="devicon-supabase-plain colored"></i>' },
    ],
  },
  
  {
    title: 'Data Analytics',
    skills: [
      { name: 'Pandas', icon: '<i class="devicon-pandas-plain colored"></i>' },
      { name: 'NumPy', icon: '<i class="devicon-numpy-plain colored"></i>' },
      { name: 'Scikit-learn', icon: '<i class="devicon-scikitlearn-plain colored"></i>' },
      { name: 'Matplotlib', icon: '<i class="devicon-matplotlib-plain colored"></i>' },
      { name: 'Power BI', icon: '' },
      { name: 'Tableau', icon: '' },
    ],
  },
  {
    title: 'Tools & Software',
    skills: [
      { name: 'VS Code', icon: '<i class="devicon-vscode-plain colored"></i>' },
      { name: 'Figma', icon: '<i class="devicon-figma-plain colored"></i>' },
      { name: 'Excel', icon: '' },
      { name: 'Git', icon: '<i class="devicon-git-plain colored"></i>' },
      { name: 'GitHub', icon: '<i class="devicon-github-original"></i>' },
      { name: 'shadcn/ui', icon: '' },
    ],
  },
];

// Skills without a matching logo in the icon set are shown as text only.
const iconClass = (skill) => skill.icon.match(/class="([^"]+)"/)?.[1];

const Skills = () => (
  <div className="skills section-block">
    <div className="section-inner">
      <header className="section-header">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">The languages, frameworks and tools I use to build and ship applications.</p>
      </header>
      <dl className="skills-list">
        {skillCategories.map((category) => (
          <div key={category.title} className="skills-row">
            <dt className="skills-row-title">{category.title}</dt>
            <dd className="skills-row-items">
              {category.skills.map((skill) => (
                <span key={skill.name} className="skill-chip">
                  {iconClass(skill) && <i className={iconClass(skill)} aria-hidden="true" />}
                  {skill.name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

export default Skills;
