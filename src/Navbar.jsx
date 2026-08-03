import React from 'react';
import './Navbar.css';
import { FiDownload } from "react-icons/fi";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Harshitha Chennuru</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#certifications">Certifications</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>



    <a href="/Ch Harshitha(Resume).pdf" target="_blank" rel="noopener noreferrer" className="resume-btn">
        View Resume
    </a>

    {/* <a href="/Ch Harshitha(Resume).pdf" download className="resume-btn">
        <FiDownload />
        Download Resume 
    </a> */}

    </nav>
  );
}

export default Navbar;