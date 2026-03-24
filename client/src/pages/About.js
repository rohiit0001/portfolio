import React from 'react';
import './About.css';

function About() {
  return (
    <main>
      <section className="about-section">
        <div className="container">
          <h1 className="page-title">About Me</h1>

          {/* Introduction */}
          <div className="about-content">
            <div className="about-text">
              <h2>Who Am I?</h2>
              <p>
                I'm a passionate full-stack web developer and university student focusing on 
                building scalable and user-friendly web applications. My journey in tech started 
                with a curiosity to understand how websites work, and it has evolved into a 
                passion for creating beautiful and functional digital solutions.
              </p>
              <p>
                I specialize in the MERN stack (MongoDB, Express, React, Node.js) and have 
                worked on various projects ranging from personal portfolios to complex business 
                applications. I'm constantly learning new technologies and best practices to 
                improve my development skills.
              </p>
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="timeline-section">
            <h2>My Journey</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h3>Started Learning Web Development</h3>
                  <p className="timeline-date">2023</p>
                  <p>
                    Began my journey with HTML, CSS, and JavaScript. Built my first website 
                    and fell in love with web development.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h3>Mastered React.js</h3>
                  <p className="timeline-date">2024</p>
                  <p>
                    Dove deep into React, learning components, hooks, and state management. 
                    Built several interactive projects.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h3>Backend Development & Database</h3>
                  <p className="timeline-date">2024-2025</p>
                  <p>
                    Learned Node.js, Express, and MongoDB. Started building full-stack 
                    applications and RESTful APIs.
                  </p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h3>Professional Projects</h3>
                  <p className="timeline-date">2026-Present</p>
                  <p>
                    Working on real-world projects, participating in hackathons, and 
                    continuously improving my skills.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="education-section">
            <h2>Education</h2>
            
            <div className="education-content">
              {/* University Education */}
              <div className="education-level">
                <h3 className="level-title">🎓 University Education</h3>
                <div className="education-card">
                  <div className="card-header">
                    <h4>B.Tech in Computer Science</h4>
                    <span className="degree-type">Bachelor's Degree</span>
                  </div>
                  <p className="university">Lovely Professional University (LPU)</p>
                  <div className="edu-meta">
                    <span className="duration">📅 2023 - Present</span>
                    <span className="cgpa">📊 CGPA: 7.5/10</span>
                  </div>
                  <p className="edu-description">
                    Studying core computer science concepts, data structures, algorithms, 
                    and web development with focus on full-stack technologies.
                  </p>
                </div>
              </div>

              {/* School Education */}
              <div className="education-level">
                <h3 className="level-title">📚 School Education</h3>
                
                <div className="education-card">
                  <div className="card-header">
                    <h4>Senior Secondary (12th Grade)</h4>
                    <span className="degree-type">Higher Secondary</span>
                  </div>
                  <p className="school-name">[Gr Global Academy], [Jaipur]</p>
                  <div className="edu-meta">
                    <span className="duration">📅 Passed: [2022]</span>
                    <span className="percentage">🏆 Percentage: 74%</span>
                  </div>
                  <p className="edu-stream">Stream: Science (PCM)</p>
                </div>

                <div className="education-card">
                  <div className="card-header">
                    <h4>Secondary (10th Grade)</h4>
                    <span className="degree-type">High School</span>
                  </div>
                  <p className="school-name">[Gr Global Academy], [Jaipur]</p>
                  <div className="edu-meta">
                    <span className="duration">📅 Passed: [2010]</span>
                    <span className="percentage">🏆 Percentage: 93%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="interests-section">
            <h2>Interests & Hobbies</h2>
            <div className="interests-grid">
              <div className="interest-item">
                <span className="interest-icon">💻</span>
                <p>Web Development</p>
              </div>
              <div className="interest-item">
                <span className="interest-icon">📚</span>
                <p>Continuous Learning</p>
              </div>
              <div className="interest-item">
                <span className="interest-icon">🎮</span>
                <p>Gaming</p>
              </div>
              <div className="interest-item">
                <span className="interest-icon">✈️</span>
                <p>Traveling</p>
              </div>
              <div className="interest-item">
                <span className="interest-icon">🎵</span>
                <p>Music</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
