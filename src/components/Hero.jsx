import React from 'react';
import './Hero.css';
import profileImage from '../assets/image.jpeg';
import cvFile from '../assets/cv.pdf';
import { TypewriterEffect } from './ui/typewriter-effect';

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text animate-fadeInUp">
            <p className="hero-greeting">Hello, I'm</p>
            <h1 className="hero-title">Yousef <span style={{ color: 'var(--blue-secondary)' }}>Abdallah</span></h1>
            <h2 className="hero-subtitle" style={{ minHeight: '1.2em' }}>
              <TypewriterEffect 
                text="Backend Developer | Node.js & Express Specialist" 
                speed={100} 
                delay={4000}
              />
            </h2>
            <p className="hero-description">
              Aspiring Backend Developer and Computer Science student with a passion for building
              scalable server-side applications. Proficient in Node.js and Express, with experience
              in REST APIs, data structures, and algorithms.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary">
                <i className="fas fa-briefcase"></i> View My Work
              </button>
              <button className="btn btn-outline">
                <i className="fas fa-envelope"></i> Contact Me
              </button>
              <a
                href={cvFile}
                download="Yousef_Abdallah_CV.pdf"
                className="btn btn-download"
              >
                <i className="fas fa-download"></i> Download CV
              </a>
            </div>
          </div>
          
          <div className="hero-visual animate-fadeIn">
            <div className="hero-image-container">
              <img src={profileImage} alt="Yousef - Backend Developer" className="hero-profile-image" />
              
              <div className="tech-orbit">
                <div className="tech-item item-1">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" />
                </div>
                <div className="tech-item item-2">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" style={{ filter: 'invert(1)' }} />
                </div>
                <div className="tech-item item-3">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
                </div>
                <div className="tech-item item-4">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" />
                </div>
                <div className="tech-item item-5">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
