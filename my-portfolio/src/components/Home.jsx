
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

function Home() {
  return (
    <section className="home section" id="home">

      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <motion.div
        className="home-content"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="welcome">
          WELCOME TO MY PORTFOLIO
        </span>

        <h3>Hello, I'm</h3>

        <h1 className="shining-name">
  <span className="name-text">Athul</span>
  <span>.</span>
</h1>

        <h2>
          Python Full Stack Developer
        </h2>

        <p>
          I am a passionate developer who loves creating
          modern websites and interactive web applications.
          I enjoy solving problems and learning new technologies.
        </p>

        <div className="home-buttons">
          <a href="#projects">
            Explore My Work
          </a>

          <a href="#contact">
            Contact Me
          </a>
        </div>

        <div className="social-links">

          <a
            href="https://github.com/athul-0007"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={22} />
          </a>

        </div>
      </motion.div>

      <motion.div
        className="home-image"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
      >

        <div className="profile-circle">
          <div className="profile-inner">
            <span>&lt;/&gt;</span>
          </div>
        </div>

        <div className="floating-tag tag-one">
          React JS
        </div>

        <div className="floating-tag tag-two">
          Python
        </div>

        <div className="floating-tag tag-three">
          Django
        </div>

      </motion.div>

      <motion.a
  href="#about"
  className="scroll-down"
  animate={{ y: [0, 10, 0] }}
  transition={{ duration: 1.5, repeat: Infinity }}
>
  <ArrowDown size={25} />
</motion.a>

    </section>
  );
}

export default Home;
