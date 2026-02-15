
import React from "react";
import { motion } from "framer-motion";
import { BiLogoPostgresql } from "react-icons/bi";
import { DiRedis, DiPython } from "react-icons/di";
import { FaNodeJs } from "react-icons/fa";
import { RiReactjsLine } from "react-icons/ri";
import { SiMongodb, SiOpenai, SiFastapi } from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import "./Skills.css";

// Animation variant for floating tech icons
const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const Skills = () => {
  // Animated icons for main technologies
  const techIcons = [
    { icon: <RiReactjsLine />, color: "#61dafb", duration: 2.5, name: "React.js" },
    { icon: <TbBrandNextjs />, color: "#ffffff", duration: 3, name: "Next.js" },
    { icon: <DiPython />, color: "#306998", duration: 4, name: "Python" },
    { icon: <SiOpenai />, color: "#10B981", duration: 5, name: "OpenAI API" },
    { icon: <SiMongodb />, color: "#47A248", duration: 2.5, name: "MongoDB" },
    { icon: <FaNodeJs />, color: "#339933", duration: 3, name: "Node.js" },
    { icon: <SiFastapi />, color: "#009688", duration: 6, name: "FastAPI" },
    { icon: <BiLogoPostgresql />, color: "#336791", duration: 2, name: "PostgreSQL" },
    { icon: <DiRedis />, color: "#DC382D", duration: 2.8, name: "Redis" },
  ];

  // Static skills and tools from CV
  const staticSkills = [
    "Selenium",
    "Appium",
    "JIRA",
    "Basecamp",
    "Postman",
    "Confluence",
    "SVN",
    "TestNG",
    "Figma",
    "Zeplin",
    "VPN",
    "JSON Editor",
    "Adobe Acrobat",
    "CI/CD",
    "Git & GitHub",
    "Linux",
    "Manual Testing",
    "Automation Testing",
    "Agile & Scrum",
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-heading">Technologies & Tools</h2>

      {/* Animated Tech Icons */}
      <div className="tech-icons">
        {techIcons.map((tech, index) => (
          <motion.div
            key={index}
            variants={iconVariants(tech.duration)}
            initial="initial"
            animate="animate"
            className="tech-icon"
            style={{ color: tech.color }}
            title={tech.name}
          >
            {tech.icon}
          </motion.div>
        ))}
      </div>

      {/* Static Tools */}
      <div className="skills-grid">
        {staticSkills.map((skill, index) => (
          <span key={index} className="skill-badge">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;
