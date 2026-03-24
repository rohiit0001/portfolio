import React, { useState } from 'react';
import './Certifications.css';

function Certifications() {
  const [certifications] = useState([
    {
      _id: 1,
      title: 'Mastering C++',
      issuer: 'Lovely Professional University',
      date: 'june 2025',
      credentialUrl: 'https://drive.google.com/file/d/1kc5UHohkDmzM7No8jr1iwEzI8c2kU3v5/view?usp=sharing',
      description: 'Successfully completed certification in C++, gaining strong knowledge of programming fundamentals, object-oriented concepts, and problem-solving skills.'
    },
    {
      _id: 2,
      title: 'Introduction to Hardware and Operating Systems',
      issuer: 'Coursera',
      date: 'Sept 2024',
      credentialUrl: 'https://drive.google.com/file/d/1fUkXTacDiEz8VyA9Zex72WXDXVljsl9y/view?usp=sharing',
      description: 'Completed certification in Introduction to Hardware and Operating Systems, learning basic computer components, system functions, and OS concepts.'
    },
    {
      _id: 3,
      title: 'The Bits and Bytes of Computer Networking',
      issuer: 'Coursera',
      date: 'Sept 2024',
      credentialUrl: 'https://drive.google.com/file/d/1x__dxKfhXdQC8T3LIY9teON-Wu1hII8S/view?usp=sharing',
      description: 'Completed certification in The Bits and Bytes of Computer Networking, learning basics of networking, protocols, and internet communication.'
    },
    
  ]);

  return (
    <main>
      <section className="certifications-section">
        <div className="container">
          <h1 className="page-title">Certifications</h1>
          <p className="section-subtitle">Industry-recognized certifications and credentials</p>

          <div className="certifications-grid">
            {certifications.map((cert) => (
              <div key={cert._id} className="certification-card">
                <div className="cert-header">
                  <div className="cert-badge">📜</div>
                  <div className="cert-info">
                    <h3>{cert.title}</h3>
                    <p className="cert-issuer">{cert.issuer}</p>
                  </div>
                </div>
                <p className="cert-date">{cert.date}</p>
                <p className="cert-description">{cert.description}</p>
                <a href={cert.credentialUrl} className="cert-link" target="_blank" rel="noopener noreferrer">
                  View Credential →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Certifications;
