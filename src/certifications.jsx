import React from "react";
import "./certifications.css";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

const Certifications = () => {
  return (
    <div className="certifications-container" id="certifications">

      <h2 className="cert-heading">Certifications</h2>

      <div className="cert-grid">

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>ServiceNow VIP Certification</h3>

          <p className="company">ServiceNow University</p>

          <p className="date">
            <span>Completed</span><br />
            July 22, 2026
          </p>

          <a href="/Servicenow Certificate.pdf" target="_blank" rel="noopener noreferrer" className ="view">
            <button>
              <FaExternalLinkAlt />
              View Certificate
            </button>
          </a>
        </div>

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>Deloitte Job Simulation</h3>

          <p className="company">Forage</p>

          <p className="date">
            <span>Completed</span><br />
            July 16, 2026
          </p>

          <a href="/Deloitte Certification.pdf" target="_blank" rel="noopener noreferrer" className ="view">
            <button>
              <FaExternalLinkAlt />
              View Certificate
            </button>
          </a>
        </div>

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>Artificial Intelligence</h3>

          <p className="company">CodSoft</p>

          <p className="date">
            <span>Completed</span><br />
            May 3, 2026
          </p>

          <a href="/CodSoft.pdf" target="_blank" rel="noopener noreferrer" className ="view">
            <button>
              <FaExternalLinkAlt />
              View Certificate
            </button>
          </a>
        </div>

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>Web Development Internship</h3>

          <p className="company">Vault of Codes</p>

          <p className="date">
            <span>Completed</span><br />
            August 8, 2025
          </p>

          <a href="/Internship.pdf" target="_blank" rel="noopener noreferrer" className ="view">
          <button>
            <FaExternalLinkAlt />
            View Certificate
          </button>
          </a>
        </div>

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>Java Programming</h3>

          <p className="company">GeeksforGeeks</p>

          <p className="date">
            <span>Completed</span><br />
            June 15, 2025
          </p>

          <a href="/Geeks for geeks.pdf" target="_blank" rel="noopener noreferrer" className ="view">
          <button>
            <FaExternalLinkAlt />
            View Certificate
          </button>
          </a>
        </div>

      </div>

    </div>
  );
};

export default Certifications;