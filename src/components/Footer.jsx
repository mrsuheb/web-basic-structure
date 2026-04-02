import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import '../styles/footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer-section mt-5">
      <Container>
        <Row className="py-5">
          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">About Us</h5>
            <p className="footer-text">
              We provide innovative solutions for your business needs.
            </p>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">Services</h5>
            <ul className="footer-links">
              <li><a href="#service1">Web Design</a></li>
              <li><a href="#service2">Development</a></li>
              <li><a href="#service3">Consulting</a></li>
              <li><a href="#service4">Support</a></li>
            </ul>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <h5 className="footer-title">Follow Us</h5>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">LinkedIn</a>
            </div>
          </Col>
        </Row>
        <hr className="footer-divider" />
        <Row>
          <Col md={6} className="text-center text-md-start">
            <p className="footer-copyright">
              &copy; {currentYear} MyWebsite. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <a href="#privacy" className="footer-policy">Privacy Policy</a>
            <span className="mx-2">|</span>
            <a href="#terms" className="footer-policy">Terms of Service</a>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
