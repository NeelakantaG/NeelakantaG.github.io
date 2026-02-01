import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

function Home() {
  return (
    <section id="home" className="home-section">
      <Container>
        <Row>
          <Col>
            <div className="profile-img">
              <div style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(45deg, #3498db, #f39c12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                color: 'white'
              }}>
                👨‍💻
              </div>
            </div>
            <h1 className="home-title">
              Hi, I'm <span>Neelakanteswara G</span>
            </h1>
            <p className="home-subtitle">Aspiring Frontend Developer</p>
            <div>
              <Button href="#contact" className="btn-custom btn-primary-custom">
                Contact
              </Button>
              <Button 
                href={`${process.env.PUBLIC_URL}/resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-custom btn-outline-custom"
              >
                View Resume
              </Button>
              <Button 
                href={`${process.env.PUBLIC_URL}/resume.pdf`}
                download="Neelakanteswara_Gandhodi_Resume.pdf"
                className="btn-custom btn-outline-custom"
              >
                Download Resume
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;