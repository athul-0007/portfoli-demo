
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Code2 } from 'lucide-react';

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <a href="#home" className="logo">
        <Code2 size={28} />
        Athul<span>.</span>
      </a>

      <div className={`nav-links ${open ? 'active' : ''}`}>
        {links.map((link, index) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setOpen(false)}
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {link}
          </motion.a>
        ))}
      </div>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
    </motion.nav>
  );
}

export default Navbar;
