import React from 'react';
import Home from './components/Home';
import './App.css';

function App() {
  return (
    <>
      <Home />

      {/* ABOUT SECTION */}
      <section className="about section" id="about">
        <div className="about-content">
          <h2>About <span>Me</span></h2>
          <h3>Python Full Stack Developer</h3>

          <p>
            Hi, I'm Athul, a passionate developer from Kottayam.
            I recently completed my BCA degree and I'm currently
            learning Python Full Stack Development.
          </p>

          <p>
            I enjoy building responsive websites, developing
            backend applications, and solving programming problems.
            I'm always excited to learn new technologies.
          </p>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills section" id="skills">
        <h2>My <span>Skills</span></h2>
        <p>Technologies I'm learning and working with.</p>

        <div className="skills-grid">
          {['HTML', 'CSS', 'JavaScript', 'React', 'Python',
            'Django', 'DRF', 'SQL', 'Git & GitHub'].map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects section" id="projects">
        <h2>My <span>Projects</span></h2>
        <p>Some projects I've developed while learning.</p>

        <div className="projects-grid">
          <div className="project-card">
            <h3>VulAura Vulnerability Scanner</h3>
            <p>A web application designed to detect security risks.</p>
            <span>Python</span> <span>Flask</span>
          </div>

          <div className="project-card">
            <h3>Food Ordering Website</h3>
            <p>A responsive food ordering website with cart functionality.</p>
            <span>HTML</span> <span>CSS</span> <span>JavaScript</span>
          </div>

          <div className="project-card">
            <h3>Library Management System</h3>
            <p>A Django application for managing books and library records.</p>
            <span>Python</span> <span>Django</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;