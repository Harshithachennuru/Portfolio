import React from "react";
import "./footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <h2>Harshitha Chennuru</h2>

      <p>
        Aspiring Full-Stack Developer | Data Science Student
      </p>

      <div className="footer-icons">

        <a
          href="https://github.com/Harshithachennuru"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/harshitha-ch2006"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>

        <a href="mailto:harshithachennuru2006@gmail.com">
          <FaEnvelope />
        </a>

      </div>

      <p className="copyright">
        © 2026 Harshitha Chennuru. All Rights Reserved.
      </p>

      <button className="top-btn" onClick={scrollToTop}>
        <FaArrowUp />
      </button>

    </footer>
  );
};

export default Footer;