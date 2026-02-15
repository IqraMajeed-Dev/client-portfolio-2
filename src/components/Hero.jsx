
import React from "react";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import "./Hero.css";
import profilePic from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section className="hero-section">

      <div className="hero-container">

        {/* LEFT SIDE */}
        <div className="hero-left">

          <motion.h1
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Abu Hurrara Javed
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="hero-title"
          >
            Senior QA Engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="hero-description"
          >
            Results-driven Software Quality Assurance Engineer with 2+ years 
            of experience in Manual and Automation Testing. Skilled in Selenium, 
            Appium, Agile methodologies, CI/CD integration, and defect lifecycle management. 
            Passionate about delivering high-quality software solutions and leading QA initiatives.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4 }}
          >
            {/* PDF from public folder */}
            <a
              href="/Abu_Hurrara_Javed_Resume.pdf"
              download="Abu_Hurrara_Javed_Resume.pdf"
              className="resume-btn"
            >
              <FaDownload /> Download Resume
            </a>
          </motion.div>

        </div>

        {/* RIGHT SIDE */}
        <div className="hero-right">
          <motion.img
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            src={profilePic}
            alt="Abu Hurrara Javed"
          />
        </div>

      </div>

    </section>
  );
};

export default Hero;
