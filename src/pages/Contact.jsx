import React, { useState } from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'
import '../styles/pages/contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will contact you soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div>
      <section className="contact-hero py-5 text-center">
        <Container>
          <h1 className="display-4 fw-bold mb-3">Contact Us</h1>
          <p className="lead text-muted">
            Get in touch with our team. We're here to help!
          </p>
        </Container>
      </section>

      <section className="contact-content py-5">
        <Container>
          <Row className="mb-5">
            <Col md={4} className="mb-4">
              <div className="contact-card p-4 rounded h-100">
                <div className="contact-icon mb-3">📍</div>
                <h5>Address</h5>
                <p className="text-muted">
                  123 Business Street<br />
                  New York, NY 10001<br />
                  USA
                </p>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="contact-card p-4 rounded h-100">
                <div className="contact-icon mb-3">📞</div>
                <h5>Phone</h5>
                <p className="text-muted">
                  Main: +1 (555) 123-4567<br />
                  Support: +1 (555) 234-5678<br />
                  Fax: +1 (555) 345-6789
                </p>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="contact-card p-4 rounded h-100">
                <div className="contact-icon mb-3">📧</div>
                <h5>Email</h5>
                <p className="text-muted">
                  info@mywebsite.com<br />
                  support@mywebsite.com<br />
                  sales@mywebsite.com
                </p>
              </div>
            </Col>
          </Row>

          <Row>
            <Col lg={8} className="mx-auto">
              <h3 className="mb-4">Send us a Message</h3>
              <Form onSubmit={handleSubmit} className="contact-form">
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 000-0000"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    required
                  />
                </Form.Group>

                <Button variant="primary" type="submit" size="lg" className="w-100">
                  Send Message
                </Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default Contact
