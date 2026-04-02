import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import '../styles/pages/about.css'

function About() {
  const team = [
    { name: 'John Doe', role: 'CEO', image: '👨‍💼' },
    { name: 'Jane Smith', role: 'CTO', image: '👩‍💼' },
    { name: 'Mike Johnson', role: 'Lead Designer', image: '👨‍🎨' },
    { name: 'Sarah Lee', role: 'Marketing Head', image: '👩‍🔬' }
  ]

  return (
    <div>
      <section className="about-hero py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold mb-4">About Us</h1>
              <p className="lead mb-4">
                We are a team of passionate professionals dedicated to creating exceptional digital experiences.
              </p>
              <p className="mb-4">
                Founded in 2020, our company has grown from a small startup to a leading provider of web solutions.
                We believe in innovation, quality, and customer satisfaction.
              </p>
            </Col>
            <Col md={6} className="text-center">
              <div className="about-image">🏢</div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="our-mission py-5 bg-light">
        <Container>
          <Row className="mb-5">
            <Col md={4} className="text-center mb-4">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To empower businesses with cutting-edge web solutions.</p>
            </Col>
            <Col md={4} className="text-center mb-4">
              <div className="mission-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>To be the most trusted web solution provider globally.</p>
            </Col>
            <Col md={4} className="text-center mb-4">
              <div className="mission-icon">💚</div>
              <h3>Our Values</h3>
              <p>Integrity, innovation, and customer-first approach.</p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="team-section py-5">
        <Container>
          <h2 className="text-center mb-5">Our Team</h2>
          <Row className="g-4">
            {team.map((member, index) => (
              <Col md={6} lg={3} key={index} className="text-center">
                <div className="team-member">
                  <div className="member-image">{member.image}</div>
                  <h4>{member.name}</h4>
                  <p className="text-muted">{member.role}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default About
