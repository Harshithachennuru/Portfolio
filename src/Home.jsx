import React from 'react'
import './Home.css'
import Navbar from './Navbar'
import Skills from './Skills'
import Project from './projects'
import Certifications from './certifications'
import Contact from './contact'
import {
  FaUser,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaGraduationCap,
  FaEnvelope,
  FaBriefcase,
} from "react-icons/fa";
import About from './About'
import Footer from './Footer'
const Home = () => {
  return (
    <div className = "total">
        <Navbar/>
        <div className ="fullhalf" id="home">

            <div className = 'firsthalf'>
                <p className='hi'>Hi, I'm</p>
                <h1 className="name">Harshitha Chennuru</h1>
                <h3>Full Stack Developer | Data Science Student</h3>
                <p className="description">I build responsive and user friendly web applications with a passion for clean code and great design. I love turning ideas into real world solutions.</p>
                <a href="#projects">
                    <button className="viewmywork">View My Work</button>
                </a>
                <a href="#contact">
                <button className="contactme"> Contact Me</button>
                </a>
                <div className="img">
                    <a
                      href="https://www.linkedin.com/in/harshitha-ch2006/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src="/linkedin.png" alt="LinkedIn" />
                    </a>

                    <a
                      href="https://github.com/Harshithachennuru"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src="/github.jpg" alt="GitHub" />
                    </a>

                    <a href="mailto:harshithachennuru2006@gmail.com">
                      <img src="/Gmail.png" alt="Gmail" />
                    </a>
                </div>

                <About/>

            </div>
      
            <div className = 'secondhalf'>
                <img src="/Ch.Harshitha.jpg" alt="Harshitha Chennuru" className="profile-img"/>
                <div className="info-container">

                  <div className="info-box">
                    <FaUser className="icon" />
                    <div>
                      <h4>Name</h4>
                      <p>Harshitha Chennuru</p>
                    </div>
                  </div>
              
                  <div className="info-box">
                    <FaGraduationCap className="icon" />
                    <div>
                      <h4>Education</h4>
                      <p>B.Tech – Data Science</p>
                    </div>
                  </div>
              
                  <div className="info-box">
                    <FaMapMarkerAlt className="icon" />
                    <div>
                      <h4>Location</h4>
                      <p>Tirupati, India</p>
                    </div>
                  </div>
              
                  <div className="info-box">
                    <FaEnvelope className="icon" />
                    <div>
                      <h4>Email</h4>
                      <p>harshithachennuru2006@gmail.com</p>
                    </div>
                  </div>
              
                  <div className="info-box">
                    <FaPhoneAlt className="icon" />
                    <div>
                      <h4>Phone</h4>
                      <p>+91 8688925909</p>
                    </div>
                  </div>
              
                  <div className="info-box">
                    <FaBriefcase className="icon" />
                    <div>
                      <h4>Freelance</h4>
                      <p>Available</p>
                    </div>
                  </div>
              
                </div>                


            </div>
        </div>

        <Skills/>
        <Project/>
        <Certifications/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default Home
