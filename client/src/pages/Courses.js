import React, { useState } from 'react';
import './Courses.css';

function Courses() {
  const [courses] = useState([
    {
      _id: 1,
      title: 'The Complete JavaScript Course 2024',
      provider: 'Udemy',
      instructor: 'Jonas Schmedtmann',
      duration: '69 hours',
      status: 'Completed',
      description: 'Learn modern JavaScript from scratch, including ES6+, async/await, OOP, and functional programming',
      technologies: ['JavaScript', 'DOM', 'ES6+', 'Async/Await']
    },
    {
      _id: 2,
      title: 'React - The Complete Guide',
      provider: 'Udemy',
      instructor: 'Maximilian Schwarzhmüller',
      duration: '48 hours',
      status: 'Completed',
      description: 'Master React including hooks, context API, performance optimization, and modern patterns',
      technologies: ['React', 'Hooks', 'Redux', 'Router']
    },
    {
      _id: 3,
      title: 'Node.js, Express, MongoDB & More',
      provider: 'Udemy',
      instructor: 'Brad Traversy',
      duration: '35 hours',
      status: 'Completed',
      description: 'Build scalable backend applications with Node.js and Express, integrate MongoDB databases',
      technologies: ['Node.js', 'Express', 'MongoDB', 'REST APIs']
    },
    {
      _id: 4,
      title: 'The Web Developer Bootcamp 2024',
      provider: 'Udemy',
      instructor: 'Colt Steele',
      duration: '65 hours',
      status: 'In Progress',
      description: 'Full-stack web development course covering everything from HTML to deployment',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Full Stack']
    },
    {
      _id: 5,
      title: 'Advanced CSS & Sass',
      provider: 'Udemy',
      instructor: 'Jonas Schmedtmann',
      duration: '28 hours',
      status: 'Completed',
      description: 'Advanced CSS techniques, SCSS, responsive design, and modern CSS features',
      technologies: ['CSS', 'SCSS', 'Responsive Design', 'Animations']
    },
    {
      _id: 6,
      title: 'Data Structures & Algorithms',
      provider: 'Coursera',
      instructor: 'UC San Diego',
      duration: '40 hours',
      status: 'In Progress',
      description: 'Master fundamental data structures and algorithms for technical interviews',
      technologies: ['DSA', 'Algorithms', 'Problem Solving']
    }
  ]);

  const getStatusColor = (status) => {
    return status === 'Completed' ? 'completed' : 'in-progress';
  };

  return (
    <main>
      <section className="courses-section">
        <div className="container">
          <h1 className="page-title">Courses</h1>
          <p className="section-subtitle">Online courses and learning paths I'm pursuing</p>

          <div className="courses-list">
            {courses.map((course) => (
              <div key={course._id} className="course-card">
                <div className="course-header">
                  <h3>{course.title}</h3>
                  <span className={`course-status ${getStatusColor(course.status)}`}>
                    {course.status}
                  </span>
                </div>

                <div className="course-meta">
                  <span className="meta-item">
                    <strong>Provider:</strong> {course.provider}
                  </span>
                  <span className="meta-item">
                    <strong>Duration:</strong> {course.duration}
                  </span>
                  <span className="meta-item">
                    <strong>Instructor:</strong> {course.instructor}
                  </span>
                </div>

                <p className="course-description">{course.description}</p>

                <div className="course-technologies">
                  {course.technologies.map((tech, index) => (
                    <span key={index} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Courses;
