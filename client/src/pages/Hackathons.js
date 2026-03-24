import React, { useState } from 'react';
import './Hackathons.css';

function Hackathons() {
  const [hackathons] = useState([
    {
      _id: 1,
      title: 'Intra University Tech Fusion',
      date: 'April 2024',
      location: 'Lovely Professional University',
      
    },
    
  ]);

  return (
    <main>
      <section className="hackathons-section">
        <div className="container">
          <h1 className="page-title">Hackathons</h1>
          <p className="section-subtitle">Showcasing my hackathon projects and achievements</p>

          <div className="hackathons-timeline">
            {hackathons.map((hackathon, index) => (
              <div key={hackathon._id} className="hackathon-item">
                <div className="timeline-marker">
                  <span className="year">{hackathon.date.split(' ')[1]}</span>
                </div>

                <div className="hackathon-card">
                  <h3>{hackathon.title}</h3>
                  
                  <div className="event-details">
                    <span className="detail-item">
                      <span className="icon">📍</span> {hackathon.location}
                    </span>
                    <span className="detail-item">
                      <span className="icon">📅</span> {hackathon.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Hackathons;
