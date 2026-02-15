
// import React from "react";
// import { FaLinkedin, FaInstagram } from "react-icons/fa";
// import "./Navbar.css";

// const Navbar = () => {
//   return (
//     <nav className="navbar">
//       {/* Name */}
//       <div className="navbar-logo">
//         <span className="navbar-name">Abu Hurrara Javed</span>
//       </div>

//       {/* Navigation Links */}
//       <ul className="navbar-links">
//         <li><a href="#about">About</a></li>
//         <li><a href="#experience">Experience</a></li>
//         <li><a href="#projects">Projects</a></li>
//         <li><a href="#skills">Skills</a></li>
//         <li><a href="#contact">Contact</a></li>
//       </ul>

//       {/* Social Icons */}
//       <div className="navbar-social">
//         <a href="https://www.linkedin.com/in/abu-hurrara-javed-85a44415b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">
//           <FaLinkedin />
//         </a>
//         <a href="https://www.instagram.com/hurrara_ch?igsh=MTd4NnI4cWxwaWJldQ==" target="_blank" rel="noreferrer">
//           <FaInstagram />
//         </a>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




// import React, { useState } from "react";
// import { FaLinkedin, FaInstagram, FaBars, FaTimes } from "react-icons/fa";
// import "./Navbar.css";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const closeMenu = () => {
//     setMenuOpen(false);
//   };

//   return (
//     <nav className="navbar">
      
//       {/* Logo / Name */}
//       <div className="navbar-logo">
//         <span className="navbar-name">Abu Hurrara Javed</span>
//       </div>

//       {/* Hamburger Icon */}
//       <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//         {menuOpen ? <FaTimes /> : <FaBars />}
//       </div>

//       {/* Navigation Links */}
//       <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
//         <li><a href="#about" onClick={closeMenu}>About</a></li>
//         <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
//         <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
//         <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
//         <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
//       </ul>

//       {/* Social Icons */}
//       <div className="navbar-social">
//         <a
//           href="https://www.linkedin.com/in/abu-hurrara-javed-85a44415b"
//           target="_blank"
//           rel="noreferrer"
//         >
//           <FaLinkedin />
//         </a>

//         <a
//           href="https://www.instagram.com/hurrara_ch"
//           target="_blank"
//           rel="noreferrer"
//         >
//           <FaInstagram />
//         </a>
//       </div>

//     </nav>
//   );
// };

// export default Navbar;




// import React, { useState } from "react";
// import { FaLinkedin, FaInstagram, FaBars, FaTimes } from "react-icons/fa";
// import "./Navbar.css";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <nav className="navbar">

//       {/* Logo */}
//       <div className="navbar-logo">
//         <span className="navbar-name">Abu Hurrara Javed</span>
//       </div>

//       {/* Hamburger */}
//       <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//         {menuOpen ? <FaTimes /> : <FaBars />}
//       </div>

//       {/* Menu + Social Icons */}
//       <div className={`navbar-menu ${menuOpen ? "active" : ""}`}>
//         <ul className="navbar-links">
//           <li><a href="#about" onClick={closeMenu}>About</a></li>
//           <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
//           <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
//           <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
//           <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
//         </ul>

//         <div className="navbar-social-mobile">
//           <a href="https://www.linkedin.com/in/abu-hurrara-javed-85a44415b" target="_blank" rel="noreferrer">
//             <FaLinkedin />
//           </a>
//           <a href="https://www.instagram.com/hurrara_ch" target="_blank" rel="noreferrer">
//             <FaInstagram />
//           </a>
//         </div>
//       </div>

//       {/* Desktop Social */}
//       <div className="navbar-social-desktop">
//         <a href="https://www.linkedin.com/in/abu-hurrara-javed-85a44415b" target="_blank" rel="noreferrer">
//           <FaLinkedin />
//         </a>
//         <a href="https://www.instagram.com/hurrara_ch" target="_blank" rel="noreferrer">
//           <FaInstagram />
//         </a>
//       </div>

//     </nav>
//   );
// };

// export default Navbar;



import React from "react";
import { FaLinkedin, FaInstagram } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      {/* Logo / Name */}
      <div className="navbar-logo">
        <span className="navbar-name">Abu Hurrara Javed</span>
      </div>

      {/* Social Icons */}
      <div className="navbar-social">
        <a
          href="https://www.linkedin.com/in/abu-hurrara-javed-85a44415b"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://www.instagram.com/hurrara_ch"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram />
        </a>
      </div>

    </nav>
  );
};

export default Navbar;
