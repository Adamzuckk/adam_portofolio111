import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCode, FaShieldAlt, FaBug, FaDatabase, FaServer, FaLock,
  FaPython, FaJs, FaReact, FaNodeJs, FaGitAlt, FaLinux,
  FaHtml5, FaCss3Alt, FaBootstrap, FaDocker
} from 'react-icons/fa';
import { SiCplusplus, SiMongodb, SiMysql, SiPostgresql, SiRedis } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <FaCode />,
      skills: [
        { name: "C++", icon: <SiCplusplus />, level: 85 },
        { name: "Python", icon: <FaPython />, level: 90 },
        { name: "JavaScript", icon: <FaJs />, level: 88 },
        { name: "HTML5", icon: <FaHtml5 />, level: 95 },
        { name: "CSS3", icon: <FaCss3Alt />, level: 92 }
      ]
    },
    {
      title: "Frontend Development",
      icon: <FaCode />,
      skills: [
        { name: "React", icon: <FaReact />, level: 85 },
        { name: "Bootstrap", icon: <FaBootstrap />, level: 80 },
        { name: "Responsive Design", icon: <FaCss3Alt />, level: 90 }
      ]
    },
    {
      title: "Backend Development",
      icon: <FaServer />,
      skills: [
        { name: "Node.js", icon: <FaNodeJs />, level: 82 },
        { name: "Python Flask/Django", icon: <FaPython />, level: 85 },
        { name: "RESTful APIs", icon: <FaCode />, level: 88 }
      ]
    },
    {
      title: "Databases",
      icon: <FaDatabase />,
      skills: [
        { name: "MongoDB", icon: <SiMongodb />, level: 80 },
        { name: "MySQL", icon: <SiMysql />, level: 85 },
        { name: "PostgreSQL", icon: <SiPostgresql />, level: 75 },
        { name: "Redis", icon: <SiRedis />, level: 70 }
      ]
    },
    {
      title: "Cybersecurity",
      icon: <FaShieldAlt />,
      skills: [
        { name: "Red Teaming", icon: <FaShieldAlt />, level: 75 },
        { name: "Bug Bounty", icon: <FaBug />, level: 70 },
        { name: "Penetration Testing", icon: <FaLock />, level: 72 },
        { name: "Vulnerability Assessment", icon: <FaShieldAlt />, level: 78 }
      ]
    },
    {
      title: "DevOps & Tools",
      icon: <FaServer />,
      skills: [
        { name: "Git", icon: <FaGitAlt />, level: 90 },
        { name: "Linux", icon: <FaLinux />, level: 85 },
        { name: "Docker", icon: <FaDocker />, level: 70 },
        { name: "Data Structures & Algorithms", icon: <FaCode />, level: 88 }
      ]
    }
  ];

  const coreCompetencies = [
    {
      title: "Security-First Development",
      description: "Building applications with security as a core principle, understanding both defensive and offensive perspectives.",
      icon: <FaShieldAlt />
    },
    {
      title: "Full Stack Architecture",
      description: "Designing and implementing end-to-end solutions from frontend to backend with modern technologies.",
      icon: <FaCode />
    },
    {
      title: "Problem Solving",
      description: "Strong analytical skills in algorithms, data structures, and debugging complex systems.",
      icon: <FaBug />
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="skills-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="skills-header" variants={itemVariants}>
            <h2 className="section-title">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="section-subtitle">
              Technologies and tools I work with
            </p>
          </motion.div>

          <motion.div className="skills-grid" variants={itemVariants}>
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="skill-category"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
              >
                <div className="category-header">
                  <div className="category-icon">
                    {category.icon}
                  </div>
                  <h3>{category.title}</h3>
                </div>
                <div className="skills-list">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      className="skill-item"
                      variants={itemVariants}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="skill-info">
                        <div className="skill-icon">
                          {skill.icon}
                        </div>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <div className="skill-level">
                        <div className="skill-bar">
                          <motion.div
                            className="skill-progress"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: skillIndex * 0.1 }}
                          />
                        </div>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="competencies-section" variants={itemVariants}>
            <h3>Core Competencies</h3>
            <div className="competencies-grid">
              {coreCompetencies.map((competency, index) => (
                <motion.div
                  key={index}
                  className="competency-card"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="competency-icon">
                    {competency.icon}
                  </div>
                  <h4>{competency.title}</h4>
                  <p>{competency.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="learning-section" variants={itemVariants}>
            <div className="learning-card">
              <h3>Currently Learning</h3>
              <div className="learning-items">
                <div className="learning-item">
                  <span className="learning-dot"></span>
                  <span>Advanced Red Team Techniques</span>
                </div>
                <div className="learning-item">
                  <span className="learning-dot"></span>
                  <span>Cloud Security (AWS/Azure)</span>
                </div>
                <div className="learning-item">
                  <span className="learning-dot"></span>
                  <span>Machine Learning for Security</span>
                </div>
                <div className="learning-item">
                  <span className="learning-dot"></span>
                  <span>Advanced React Patterns</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
