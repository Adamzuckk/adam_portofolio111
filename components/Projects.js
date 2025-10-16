import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, FaExternalLinkAlt, FaCode, FaShieldAlt, FaBug,
  FaReact, FaNodeJs, FaPython, FaDatabase, FaLock
} from 'react-icons/fa';
import { SiCplusplus, SiMongodb, SiMysql } from 'react-icons/si';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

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

  const projects = [
    {
      id: 1,
      title: "Secure Web Application",
      description: "A full-stack web application built with security-first principles, featuring authentication, authorization, and vulnerability protection.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Node.js", "MongoDB", "JWT"],
      icons: [<FaReact />, <FaNodeJs />, <SiMongodb />, <FaLock />],
      category: "fullstack",
      github: "https://github.com",
      demo: "https://demo.com",
      features: [
        "JWT Authentication & Authorization",
        "SQL Injection Prevention",
        "XSS Protection",
        "CSRF Tokens",
        "Rate Limiting",
        "Input Validation"
      ]
    },
    {
      id: 2,
      title: "Red Team Toolkit",
      description: "A comprehensive toolkit for penetration testing and red team operations, featuring various attack vectors and reconnaissance tools.",
      image: "/api/placeholder/400/250",
      technologies: ["Python", "C++", "Linux", "Security"],
      icons: [<FaPython />, <SiCplusplus />, <FaShieldAlt />, <FaBug />],
      category: "security",
      github: "https://github.com",
      features: [
        "Network Reconnaissance",
        "Vulnerability Scanning",
        "Exploit Development",
        "Post-Exploitation Tools",
        "Report Generation",
        "Steganography Tools"
      ]
    },
    {
      id: 3,
      title: "Bug Bounty Dashboard",
      description: "A dashboard for tracking bug bounty submissions, vulnerabilities found, and earnings across different platforms.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Node.js", "MySQL", "API"],
      icons: [<FaReact />, <FaNodeJs />, <SiMysql />, <FaBug />],
      category: "fullstack",
      github: "https://github.com",
      demo: "https://demo.com",
      features: [
        "Multi-Platform Integration",
        "Vulnerability Tracking",
        "Earnings Analytics",
        "Submission History",
        "Progress Tracking",
        "Notification System"
      ]
    },
    {
      id: 4,
      title: "Algorithm Visualizer",
      description: "An interactive web application for visualizing various algorithms and data structures with step-by-step animations.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "JavaScript", "D3.js", "Algorithms"],
      icons: [<FaReact />, <FaCode />, <FaCode />, <FaCode />],
      category: "frontend",
      github: "https://github.com",
      demo: "https://demo.com",
      features: [
        "Sorting Algorithms",
        "Graph Algorithms",
        "Tree Traversals",
        "Dynamic Programming",
        "Interactive Controls",
        "Speed Controls"
      ]
    },
    {
      id: 5,
      title: "Security Assessment Tool",
      description: "An automated tool for conducting security assessments of web applications, identifying common vulnerabilities.",
      image: "/api/placeholder/400/250",
      technologies: ["Python", "Security", "Automation", "Reporting"],
      icons: [<FaPython />, <FaShieldAlt />, <FaBug />, <FaLock />],
      category: "security",
      github: "https://github.com",
      features: [
        "OWASP Top 10 Scanning",
        "Automated Vulnerability Detection",
        "Custom Rule Engine",
        "Detailed Reporting",
        "False Positive Filtering",
        "Integration APIs"
      ]
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website showcasing my projects and skills with smooth animations and dark theme.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "CSS3", "Framer Motion", "Responsive"],
      icons: [<FaReact />, <FaCode />, <FaCode />, <FaCode />],
      category: "frontend",
      github: "https://github.com",
      demo: "https://demo.com",
      features: [
        "Responsive Design",
        "Smooth Animations",
        "Dark Theme",
        "Interactive Elements",
        "Contact Form",
        "Project Showcase"
      ]
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'fullstack', label: 'Full Stack' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'security', label: 'Security' }
  ];

  const filteredProjects = projects.filter(project => 
    activeFilter === 'all' || project.category === activeFilter
  );

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.div
          className="projects-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="projects-header" variants={itemVariants}>
            <h2 className="section-title">
              My <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">
              A showcase of my work in development and security
            </p>
          </motion.div>

          <motion.div className="projects-filters" variants={itemVariants}>
            {filters.map((filter) => (
              <button
                key={filter.key}
                className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </motion.div>

          <motion.div className="projects-grid">
            <AnimatePresence mode="wait">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  className="project-card"
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  whileHover={{ scale: 1.02, y: -5 }}
                  layout
                >
                  <div className="project-image">
                    <div className="project-overlay">
                      <div className="project-links">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            <FaGithub />
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            <FaExternalLinkAlt />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="project-category">
                      {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                    </div>
                  </div>

                  <div className="project-content">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>

                    <div className="project-technologies">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">
                          {project.icons[index]}
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-features">
                      <h4>Key Features:</h4>
                      <ul>
                        {project.features.slice(0, 3).map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                        {project.features.length > 3 && (
                          <li className="more-features">
                            +{project.features.length - 3} more features
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <motion.div className="projects-cta" variants={itemVariants}>
            <div className="cta-card">
              <h3>Interested in my work?</h3>
              <p>Check out more projects on my GitHub or get in touch to discuss collaboration opportunities.</p>
              <div className="cta-buttons">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <FaGithub />
                  View GitHub
                </a>
                <a
                  href="#contact"
                  className="btn btn-secondary"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
