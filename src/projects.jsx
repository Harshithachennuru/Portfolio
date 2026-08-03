import React from "react";
import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-heading">My Projects</h2>

      <div className="projects-container">

        {/* Portfolio */}
        <div className="project-card">

          <h3>Portfolio Website</h3>

          <p>
            A responsive portfolio website showcasing my projects,
            skills, certifications and contact information.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>Node.js</span>
            <span>MySQL</span>
          </div>

          <div className="project-buttons">
            <a
              href="https://github.com/Harshithachennuru/Portfolio"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button>
                <FaGithub /> GitHub
              </button>
            </a>

            
          </div>
        </div>

        {/* Ecommerce */}
        <div className="project-card">

          <h3>E-Commerce Website</h3>

          <p>
            A full-stack e-commerce application with user authentication,
            shopping cart, admin dashboard and MySQL database.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MySQL</span>
            <span>JWT</span>
          </div>

          <div className="project-buttons">
            <a
              href="https://github.com/Harshithachennuru/Ecommerce_Project"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button>
                <FaGithub /> GitHub
              </button>
            </a>

            
          </div>
        </div>

        {/* User Authentication */}
        <div className="project-card">

          <h3>User Authentication System</h3>

          <p>
            A secure authentication system that allows users to register and log in
            using encrypted passwords. Built with React, Node.js, Express, and MySQL,
            implementing password hashing with bcrypt for enhanced security.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MySQL</span>
            <span>bcrypt</span>
            <span>JavaScript</span>
          </div>

          <div className="project-buttons">

            <a
              href="https://github.com/Harshithachennuru/User_auth"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button>
                <FaGithub /> GitHub
              </button>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Projects;