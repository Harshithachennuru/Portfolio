import React from "react";
import "./certifications.css";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

const Certifications = () => {
  return (
    <div className="certifications-container">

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

          <button>
            <FaExternalLinkAlt />
            View Certificate
          </button>
        </div>

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>Deloitte Job Simulation</h3>

          <p className="company">Forage</p>

          <p className="date">
            <span>Completed</span><br />
            July 16, 2026
          </p>

          <button>
            <FaExternalLinkAlt />
            View Certificate
          </button>
        </div>

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>Artificial Intelligence</h3>

          <p className="company">CodSoft</p>

          <p className="date">
            <span>Completed</span><br />
            May 3, 2026
          </p>

          <button>
            <FaExternalLinkAlt />
            View Certificate
          </button>
        </div>

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>Web Development Internship</h3>

          <p className="company">Vault of Codes</p>

          <p className="date">
            <span>Completed</span><br />
            August 8, 2025
          </p>

          <button>
            <FaExternalLinkAlt />
            View Certificate
          </button>
        </div>

        <div className="cert-card">
          <FaAward className="cert-icon" />

          <h3>Java Programming</h3>

          <p className="company">GeeksforGeeks</p>

          <p className="date">
            <span>Completed</span><br />
            June 15, 2025
          </p>

          <button>
            <FaExternalLinkAlt />
            View Certificate
          </button>
        </div>

      </div>

    </div>
  );
};

export default Certifications;