import React from 'react';
import './About.css';
import profileImage from '../assets/image.png';

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-image">
            <div className="image-container glass-card">
              <img src={profileImage} alt="Yousef - Backend Developer" className="profile-image" />
            </div>
          </div>
          
          <div className="about-text">
            <p className="about-intro">
              I'm Yousef Abdallah (EL ARABY), a passionate Backend Developer and 3rd-year Computer Science
              student at Akhbar El Youm Academy (expected graduation 2027). I specialize in building
              scalable, server-side applications with Node.js and Express. Beyond coding, I've taught
              Python fundamentals and programming concepts to students, simplifying complex logic and
              mentoring them through real-world problem solving.
            </p>
            
            <div className="stats-grid">
              <div className="stat-card glass-card">
                <h3 className="stat-number">3rd</h3>
                <p className="stat-label">Year CS Student</p>
              </div>
              <div className="stat-card glass-card">
                <h3 className="stat-number">Node.js</h3>
                <p className="stat-label">Primary Stack</p>
              </div>
              <div className="stat-card glass-card">
                <h3 className="stat-number">3+</h3>
                <p className="stat-label">Languages Known</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
