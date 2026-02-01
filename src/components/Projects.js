import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'GTG Perfume Website - Frontend Development',
      description: 'Responsive e-commerce landing page built from Figma design using HTML, CSS, and vanilla JavaScript. Features include image carousel, product selector with live pricing, animated scroll counters, and mobile hamburger menu with cross-device compatibility.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      icon: '🛍️',
      github: 'https://github.com/NeelakantaG/CubeHQ-Project',
      demo: 'https://neelakantag.github.io/CubeHQ-Project/'
    },
    {
      id: 2,
      title: 'Trivia Flow - Interactive Quiz Application',
      description: 'Full-stack React.js application with Context API, useReducer hooks, and component-based architecture. Integrated RESTful API with async/await for dynamic data fetching. Responsive UI using CSS3, Flexbox, and mobile-first design with real-time feedback and cross-browser compatibility.',
      technologies: ['React.js', 'Context API', 'RESTful API', 'CSS3', 'Flexbox'],
      icon: '❓',
      github: 'https://github.com/NeelakantaG/Trivia-Flow---Interactive-Quiz-Application--N',
      demo: 'https://NeelakantaG.github.io/Trivia-Flow---Interactive-Quiz-Application--N'
    }
  ];

  return (
    <section id="projects" className="section">
      <Container>
        <h2 className="section-title">My Projects</h2>
        <Row>
          {projects.map((project) => (
            <Col lg={6} md={6} sm={12} key={project.id}>
              <Card className="project-card">
                <div className="project-img">
                  {project.icon}
                </div>
                <Card.Body className="project-info">
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <div className="project-tech">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="mt-3">
                    {project.github && (
                      <Button 
                        variant="outline-primary" 
                        size="sm" 
                        className="me-2"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Code
                      </Button>
                    )}
                    {project.demo && (
                      <Button 
                        variant="primary" 
                        size="sm"
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;