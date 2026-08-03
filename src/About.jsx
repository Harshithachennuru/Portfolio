import React, { useState } from "react";
import './About.css'
function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="about" id="about">
      <h2 className="About">About Me</h2>

      <p className = "description">
        Hi, I'm <strong>Harshitha Chennuru</strong>, a passionate B.Tech Data
        Science student with a strong interest in Full Stack Web Development,
        Java, and Data Analytics. I enjoy building responsive web applications,
        solving coding challenges, and continuously learning new technologies
        to enhance my skills.
      </p>

      {showMore && (
        <p className = "description">

          <br />
          Currently, I am pursuing my Bachelor's degree in Data Science at
          Mohan Babu University. I have experience with Java, Python, SQL,
          HTML, CSS, JavaScript, React.js, Node.js, and MySQL.
          <br /><br />
          I have developed projects such as an E-Commerce website featuring
          user authentication, role-based access, and responsive design.
          Additionally, I regularly practice Data Structures and Algorithms to
          improve my problem-solving skills.
          <br /><br />
          My career goal is to become a Full Stack Developer and build
          scalable, user-friendly applications while continuously expanding my
          knowledge in software development and emerging technologies.
        </p>
      )}

      <button onClick={() => setShowMore(!showMore)} className="read-more-button">
        {showMore ? "Read Less" : "Read More"}
      </button>
    </div>
  );
}

export default About;