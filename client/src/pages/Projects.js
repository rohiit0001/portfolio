import React, { useState, useEffect } from 'react';
import './Projects.css';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const sampleProjects = [
      {
        _id: 1,
        title: 'Entrepeneur-Club',
        description: 'Entrepreneur Club is a full-stack web application where users can share business ideas, collaborate, and participate in startup-related events.',
        technologies: ['HTML', 'Node.js', 'MySql', 'PHP'],
        gitHubUrl: 'https://github.com/rohiit0001/Entrepeneur-Club',
        
      
      },
      {
        _id: 2,
        title: 'Blood-bank',
        description: 'Blood Bank is a web application developed using HTML, CSS, and JavaScript that helps manage blood donors and recipients efficiently.',
        technologies: ['HTML', 'Css', 'Java Script', 'Node.js'],
        gitHubUrl: 'https://github.com/rohiit0001/Blood-bank',
       
      },
      {
        _id: 3,
        title: 'Bizora',
        description: 'Bizora – Entrepreneurial Network is a full-stack web application built using React, Node.js, and MongoDB that connects entrepreneurs to share ideas and collaborate',
        technologies: ['React', 'Express', 'MongoDB', 'node.js'],
        gitHubUrl: 'https://github.com/rohiit0001/Bizora-Entrepreneurial-Network',
        liveUrl: 'https://bizora-self.vercel.app/',
        featured: true,
      },
      {
        _id: 4,
        title: 'Stock span analyzer',
        description: 'Stock Span Analyzer is a tool that calculates stock span values to analyze daily price trends and market behavior.',
        technologies: ['Css'],
        gitHubUrl: 'https://github.com/rohiit0001/code',
       
      },
      
    ];

    setProjects(sampleProjects);
    setLoading(false);

    // Fetch from backend when it's ready
    // fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      const data = await response.json();
      if (data.success) {
        setProjects(data.projects);
      }
    } catch (err) {
      setError('Failed to fetch projects');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading projects...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <main>
      <section className="projects-section">
        <div className="container">
          <h1 className="page-title">My Projects</h1>
          <p className="projects-intro">
            Here are some of my recent projects built with modern technologies
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project._id} className="project-card">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  {project.featured && <span className="featured-badge">Featured</span>}
                </div>

                <p className="project-description">{project.description}</p>

                <div className="technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.gitHubUrl && (
                    <a
                      href={project.gitHubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      GitHub Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link live"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Projects;
