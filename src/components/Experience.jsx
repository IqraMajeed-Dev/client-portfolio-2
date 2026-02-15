
import React from "react";
import "./Experience.css";

const experiences = [
  {
    role: "QA Engineer",
    company: "Emumba Private Limited",
    year: "Nov 2023 – Present",
    description: "Leading QA team, performing manual & automation testing, mobile testing, and creating test plans & test cases.",
    highlights: [
      "Leading QA team",
      "Manual & Automation Testing",
      "Mobile Testing using Appium",
      "Creating Test Plans & Test Cases",
    ],
    technologies: ["Selenium", "Appium", "JIRA", "CI/CD"],
  },
  {
    role: "SQA Engineer",
    company: "10 Pearls Marketing",
    year: "Aug 2022 – Nov 2023",
    description: "Developed automated test scripts and integrated them into CI/CD pipelines with data-driven testing.",
    highlights: [
      "Developed automated scripts",
      "Integrated automation in CI/CD",
      "Data-driven testing",
    ],
    technologies: ["Selenium", "Appium", "TestNG", "Git"],
  },
  {
    role: "Jr. SQA Engineer",
    company: "NetSol Software Company",
    year: "Feb 2021 – Aug 2021",
    description: "Performed manual testing, system testing, and supported UAT with clients.",
    highlights: [
      "Manual Testing & UAT Support",
      "System Testing & SAT",
    ],
    technologies: ["Manual Testing", "SQL", "Web & Desktop Applications"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <h2 className="experience-heading">Professional Experience</h2>

      <div className="experience-container">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="experience-year">{exp.year}</div>
            <div className="experience-details">
              <h3>{exp.role} - <span>{exp.company}</span></h3>
              <p>{exp.description}</p>
              {exp.highlights && (
                <ul>
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
              <div className="tech-tags">
                {exp.technologies.map((tech, tIdx) => (
                  <span key={tIdx} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
