import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaCode, FaShieldAlt, FaBug } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-particles"></div>
      </div>
      
      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badge" variants={itemVariants}>
            <FaCode className="badge-icon" />
            <span>Computer Science Student</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Hi, I'm <span className="gradient-text">Adam</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            Passionate about <span className="highlight">Red Teaming</span>, <span className="highlight">Bug Bounty Hunting</span>, 
            and <span className="highlight">Full Stack Development</span>
          </motion.p>

          <motion.div className="hero-description" variants={itemVariants}>
            <p>
              My journey blends cybersecurity and software engineering: learning how to break systems as a Red Teamer, 
              while also mastering how to build secure and scalable web applications as a Full Stack Developer.
            </p>
          </motion.div>

          <motion.div className="hero-stats" variants={itemVariants}>
            <div className="stat">
              <FaShieldAlt className="stat-icon" />
              <div>
                <span className="stat-number">Red Team</span>
                <span className="stat-label">Security</span>
              </div>
            </div>
            <div className="stat">
              <FaBug className="stat-icon" />
              <div>
                <span className="stat-number">Bug Bounty</span>
                <span className="stat-label">Hunter</span>
              </div>
            </div>
            <div className="stat">
              <FaCode className="stat-icon" />
              <div>
                <span className="stat-number">Full Stack</span>
                <span className="stat-label">Developer</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="hero-actions" variants={itemVariants}>
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(139, 92, 246, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div className="hero-social" variants={itemVariants}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaTwitter />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="scroll-arrow"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
