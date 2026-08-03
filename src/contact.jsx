import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

import "./Contact.css";
import { useState } from "react"
const Contact = () => {
  const[Name, setName] = useState("");
  const[Email,setEmail] = useState("");
  const[Message,setMessage] = useState("");
  
  function handleSubmit(e){
    e.preventDefault();
    fetch("http://localhost:3000/contacts",{
      method:"POST",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        Name:Name,
        Email:Email,
        Message:Message
      })
    })
    .then((res)=>res.text())
    .then((data)=>{
      alert(data);
      setName("");
      setEmail("");
      setMessage("");
    })
    .catch((err)=>{
      console.log(err)
    })
  }
  return (
    <section className="contact-container" id="contact">

      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-subtitle">
        I'm currently open to new opportunities and would love to connect with
        you. Feel free to reach out!
      </p>

      <div className="contact-content">

        <div className="contact-info">

          <div className="info-card">
            <FaEnvelope className="contact-icon"/>
            <div>
              <h4>Email</h4>
              <p>harshithachennuru2006@gmail.com</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt className="contact-icon"/>
            <div>
              <h4>Phone</h4>
              <p>+91 8688925909</p>
            </div>
          </div>

          <div className="info-card">
            <FaMapMarkerAlt className="contact-icon"/>
            <div>
              <h4>Location</h4>
              <p>Tirupati, India</p>
            </div>
          </div>

          <div className="social-icons">
            <a href="https://github.com/Harshithachennuru">
              <FaGithub />
            </a>

            <a href="https://linkedin.com/in/harshitha-ch2006">
              <FaLinkedin />
            </a>

            <a href="mailto:harshithachennuru2006@gmail.com">
              <FaEnvelope />
            </a>

          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input type="text" placeholder="Your Name" value={Name} onChange={(e)=>setName(e.target.value)} required/>

          <input type="email" placeholder="Your Email" value={Email} onChange={(e)=>setEmail(e.target.value)} required/>

         <textarea rows="6" placeholder="Your Message" value={Message} onChange={(e)=>setMessage(e.target.value)} required></textarea>

          <button type="submit">
            <FaPaperPlane />
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;