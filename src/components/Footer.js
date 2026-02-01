import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col md={6}>
            <p>&copy; 2026 Neelakanteswara G. All rights reserved.</p>
          </Col>
          <Col md={6}>
            <div className="social-links text-md-end">
              <a href="https://www.linkedin.com/in/neelakanteswara-g-7b9239391" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/NeelakantaG" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;