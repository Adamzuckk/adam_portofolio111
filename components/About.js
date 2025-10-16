import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaShieldAlt, FaBug, FaRocket, FaGraduationCap, FaTarget } from 'react-icons/fa';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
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

  const journeySteps = [
    {
      icon: <FaGraduationCap />,
      title: "Computer Science Student",
      description: "Building strong foundations in algorithms, data structures, and software engineering principles."
    },
    {
      icon: <FaShieldAlt />,
      title: "Red Teamer",
      description: "Learning offensive security techniques to understand how systems can be compromised and defended."
    },
    {
      icon: <FaBug />,
      title: "Bug Bounty Hunter",
      description: "Actively hunting for vulnerabilities in real-world applications and contributing to security."
    },
    {
      icon: <FaCode />,
      title: "Full Stack Developer",
      description: "Building secure and scalable web applications using modern technologies and best practices."
    }
  ];

  const values = [
    {
      icon: <FaTarget />,
      title: "Security First",
      description: "Every line of code is written with security in mind, understanding both defensive and offensive perspectives."
    },
    {
      icon: <FaRocket />,
      title: "Continuous Learning",
      description: "Always exploring new technologies, security techniques, and development methodologies."
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="about-header" variants={itemVariants}>
            <h2 className="section-title">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="section-subtitle">
              My journey in cybersecurity and software development
            </p>
          </motion.div>

          <div className="about-grid">
            <motion.div className="about-text" variants={itemVariants}>
              <h3>My Story</h3>
              <p>
                I'm a Computer Science student passionate about the intersection of cybersecurity and software development. 
                My journey began with a curiosity about how systems work and how they can be secured.
              </p>
              <p>
                As a Red Teamer, I learn offensive security techniques to understand vulnerabilities from an attacker's perspective. 
                This knowledge helps me build more secure applications as a Full Stack Developer.
              </p>
              <p>
                I'm actively involved in Bug Bounty programs, where I hunt for vulnerabilities in real-world applications, 
                contributing to the security of the digital ecosystem while sharpening my skills.
              </p>
            </motion.div>

            <motion.div className="about-visual" variants={itemVariants}>
              <div className="visual-card">
                <div className="card-header">
                  <div className="card-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className="card-content">
                  <div className="code-line">
                    <span className="code-keyword">const</span> adam = <span className="code-string">"Red Teamer"</span>;
                  </div>
                  <div className="code-line">
                    <span className="code-keyword">let</span> skills = [<span className="code-string">"Security"</span>, <span className="code-string">"Development"</span>];
                  </div>
                  <div className="code-line">
                    <span className="code-keyword">function</span> <span className="code-function">buildSecureApps</span>() {
                  </div>
                  <div className="code-line indent">
                    <span className="code-keyword">return</span> <span className="code-string">"Secure & Scalable"</span>;
                  </div>
                  <div className="code-line">}</div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div className="journey-section" variants={itemVariants}>
            <h3>My Journey</h3>
            <div className="journey-timeline">
              {journeySteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="journey-step"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="step-icon">
                    {step.icon}
                  </div>
                  <div className="step-content">
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="values-section" variants={itemVariants}>
            <h3>My Values</h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className="value-card"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="value-icon">
                    {value.icon}
                  </div>
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="vision-section" variants={itemVariants}>
            <div className="vision-card">
              <h3>My Vision</h3>
              <p>
                🚀 My vision is to grow into a Red Teaming Specialist & Full Stack Engineer, 
                pushing the limits of what I can create — and what I can break — in the ever-evolving world of tech.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
