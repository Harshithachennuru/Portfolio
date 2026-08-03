import React from "react";
import "./Skills.css";

const Skills = () => {
  return (
    <div className="skills-container" id="skills">
       <h2 className="heading">Skills</h2>
      <h2 className="heading2">Languages & Technologies</h2>

      <div className="skills-row">
        <div className="skill-item">Java</div>
        <div className="skill-item">Python</div>
        <div className="skill-item">HTML</div>
        <div className="skill-item">CSS</div>
        <div className="skill-item">JavaScript</div>
        <div className="skill-item">React</div>
        <div className="skill-item">Node.js</div>
        <div className="skill-item">MongoDB</div>
        <div className="skill-item">MySQL</div>
      </div>

      <h2 className="heading2">Tools & IDEs</h2>

      <div className="skills-row">
        <div className="skill-item">Git & GitHub</div>
        <div className="skill-item">VS Code</div>
        <div className="skill-item">Postman</div>
        <div className="skill-item">MySQL Workbench</div>
        <div className="skill-item">Word</div>
        <div className="skill-item">Excel</div>
        <div className="skill-item">PowerPoint</div>
      </div>

    </div>
  );
};

export default Skills;