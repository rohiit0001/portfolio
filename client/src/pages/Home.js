import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import photo from './photo.jpeg';

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="fade-in">Hi, I'm Rohit Agarwal</h1>
          <p className="hero-subtitle fade-in">Full Stack Web Developer</p>
          <p className="hero-description fade-in">
            I build amazing web applications using MERN Stack. 
            Currently a student at [Lovely Professional University], passionate about coding and innovation.
          </p>
          <div className="hero-buttons fade-in">
            <Link to="/projects" className="btn btn-primary">
              View My Projects
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Get In Touch
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={photo} alt="Rohit Agarwal" className="avatar" />
        </div>
      </section>

      {/* Skills Section */}
      <section className="section skills-section">
        <div className="container">
          <h2 className="text-center mb-4">My Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Frontend</h3>
              <ul>
                <li>React.js</li>
                <li>HTML & CSS</li>
                <li>JavaScript ES6+</li>
                
              </ul>
            </div>

            <div className="skill-card">
              <h3>Backend</h3>
              <ul>
                <li>Node.js</li>
                <li>Express.js</li>
                
                <li>Authentication</li>
              </ul>
            </div>

            <div className="skill-card">
              <h3>Database</h3>
              <ul>
                <li>MongoDB</li>
                <li>Mongoose</li>
                <li>Data Modeling</li>
                
              </ul>
            </div>

            <div className="skill-card">
              <h3>Soft Skills</h3>
              <ul>
                <li>Teamwork</li>
                <li>Problem-Solving</li>
      
                
                <li>Time Management</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container text-center">
          <h2>Ready to Start Your Project?</h2>
          <p>Let's work together to create something amazing</p>
          <Link to="/contact" className="btn btn-primary">
            Contact Me Now
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
