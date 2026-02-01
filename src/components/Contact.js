import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <Container>
        <h2 className="section-title">Contact</h2>
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="contact-info">
              <h4>Let's work together!</h4>
              <p>I'm always interested in new opportunities and exciting projects. Feel free to reach out if you'd like to collaborate.</p>
              
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>neelakantagandhodi@gmail.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>+91 7286834603</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Bengaluru, India</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;