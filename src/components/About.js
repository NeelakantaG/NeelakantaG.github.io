import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function About() {
  const [skillsVisible, setSkillsVisible] = useState(false);

  const skills = [
    { name: 'HTML/CSS/Bootstrap', level: 90 },
    { name: 'JavaScript/React.js', level: 85 },
    { name: 'Node.js/Express.js', level: 75 },
    { name: 'Python', level: 60 },
    { name: 'SQL/PostgreSQL', level: 70 },
    { name: 'Git/Version Control', level: 80 }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setSkillsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="section about-section">
      <Container>
        <h2 className="section-title">About Me</h2>
        <Row>
          <Col lg={8}>
            <p className="lead">
              Aspiring Frontend Developer with strong skills in HTML, CSS, JavaScript, and React.js. 
              Developed discipline, analytical thinking, and problem-solving abilities through competitive exam preparation. 
              Completed 1-year Graduate Apprentice Training at Bharat Petroleum Corporation Limited with hands-on experience in operations and teamwork. 
              Currently focused on building clean, responsive, and user-friendly web applications with a commitment to continuous learning and growth in software development.
            </p>
            
            <Row className="mt-4">
              <Col md={6}>
                <h5>Education</h5>
                <p><strong>Bachelor of Technology</strong><br />Electrical and Electronics Engineering<br />Sri Venkateswara College of Engineering (SVCE), Tirupati<br />September 2020</p>
              </Col>
              <Col md={6}>
                <h5>Experience</h5>
                <p><strong>Graduate Apprentice Training</strong><br />Bharat Petroleum Corporation Limited<br />Retail Depot Operations<br />1 Year</p>
              </Col>
            </Row>
          </Col>
          
          <Col lg={4}>
            <h5>Skills</h5>
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <span className="skill-name">{skill.name}</span>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ 
                      width: skillsVisible ? `${skill.level}%` : '0%' 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;