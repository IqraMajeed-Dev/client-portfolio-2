
import React from "react";
import { motion } from "framer-motion";
import "./Projects.css";

// Projects data including environment/tools
const projects = [
  {
    title: "Finance & Leasing Software Product (Mercedes-Benz, India)",
    description:
      "It offers comprehensive solutions tailored to the automotive industry, facilitating seamless management of loans, installments, taxation, and leasing processes.",
    tools: ["Java", ".NET", "HTML", "SQL", "Jira", "GTM", "SVN"],
  },
  {
    title: "Home Service for the Disabled - Website",
    description:
      "Website to book and purchase the service for disabled persons, e.g., bath etc. Users can check and purchase services based on location, and can schedule and reschedule appointments as per their needs.",
    tools: ["React.js", "Node.js", "MongoDB", "Postman", "Git"],
  },
  {
    title: "Vehicle Leasing Platform of India/China – Web & Desktop",
    description:
      "A vast, wide-scale leasing and finance project where people buy/rent cars on lease. The system maintains their rental plans including their taxes and interests, and it also generates reports for different modules.",
    tools: ["Java", ".NET", "SQL", "Web-based & Desktop App", "Jira"],
  },
  {
    title: "E-commerce and Shopping Cart Solution",
    description:
      "A web-based e-commerce solution that provides users the opportunity to create online stores, import products from other sellers, and manage orders and inventory.",
    tools: ["JavaScript", ".NET", "HTML/CSS", "SQL", "SVN", "Jira"],
  },
  {
    title: "BoardRoomOne – Website / Desktop / Android / iOS",
    description:
      "Many people from one organization can communicate with each other through audio or video calls.",
    tools: ["React.js", "Flutter", "Node.js", "WebRTC", "Git"],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <motion.h2
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="projects-heading"
      >
        Projects
      </motion.h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={cardVariants}
            className="project-card"
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.tools && (
              <div className="project-tools">
                {project.tools.map((tool, i) => (
                  <span key={i} className="tool-badge">
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
