
import { motion } from "framer-motion";
import "./About.css";
import workspaceImg from "../assets/workspace.jpg";   // ✅ correct import

const ABOUT_TEXT = `
Driven QA Engineer with over 2 years of hands-on experience in manual and automation testing across web, mobile, and enterprise applications.

• Manual & Automation Testing (Selenium, Appium)
• Mobile Application Testing
• Test Planning & Test Case Design
• Agile & Scrum Methodologies
• CI/CD Integration
• Defect Tracking & Root Cause Analysis
• Leadership & Mentorship
`;

const About = () => {
  const aboutLines = ABOUT_TEXT
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const summaryLine = aboutLines[0] ?? "";

  const bulletLines = aboutLines
    .filter((line) => line.startsWith("• "))
    .map((line) => line.slice(2).trim());

  return (
    <section id="about" className="about-section">

      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -60 }}
        transition={{ duration: 0.6 }}
        className="about-heading"
      >
        About <span>Me</span>
      </motion.h2>

      <div className="about-container">

        {/* Image Section */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.6 }}
          className="about-image"
        >
          <img
            src={workspaceImg}   // ✅ using imported image
            alt="Abu Hurrara Javed - SQA Engineer"
          />
        </motion.div>

        {/* Content Section */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.6 }}
          className="about-content"
        >
          <p className="about-summary">{summaryLine}</p>

          <h3>Core Strengths:</h3>

          <ul>
            {bulletLines.map((bullet, index) => (
              <li key={index}>{bullet}</li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
