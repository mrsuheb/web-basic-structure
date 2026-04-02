import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import FeatureCard from '../components/FeatureCard'
import '../styles/pages/services.css'

function Services() {
  const services = [
    {
      icon: '🌐',
      title: 'Web Design',
      description: 'Custom, responsive web designs that reflect your brand identity.'
    },
    {
      icon: '⚙️',
      title: 'Web Development',
      description: 'Full-stack development with modern technologies and best practices.'
    },
    {
      icon: '📊',
      title: 'Data Analytics',
      description: 'Insights-driven analytics to optimize your business performance.'
    },
    {
      icon: '🔧',
      title: 'Maintenance & Support',
      description: 'Ongoing support and maintenance to keep your site running smoothly.'
    },
    {
      icon: '🛍️',
      title: 'E-commerce Solutions',
      description: 'Powerful e-commerce platforms to drive your online sales.'
    },
    {
      icon: '📱',
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android.'
    }
  ]

  return (
    <div>
      <section className="services-hero py-5 text-center">
        <Container>
          <h1 className="display-4 fw-bold mb-3">Our Services</h1>
          <p className="lead text-muted">
            Comprehensive solutions tailored to your business needs
          </p>
        </Container>
      </section>

      <section className="services-grid py-5">
        <Container>
          <Row className="g-4">
            {services.map((service, index) => (
              <Col md={6} lg={4} key={index}>
                <FeatureCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="pricing-section py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5">Flexible Pricing</h2>
          <Row className="g-4">
            {[
              { name: 'Starter', price: '$99', features: ['5 Pages', 'Responsive', 'Basic SEO', 'Email Support'] },
              { name: 'Professional', price: '$299', features: ['Unlimited Pages', 'Advanced Features', 'SEO Optimization', 'Priority Support'], featured: true },
              { name: 'Enterprise', price: 'Custom', features: ['Everything Included', 'Custom Development', 'Dedicated Support', 'Advanced Analytics'] }
            ].map((plan, index) => (
              <Col md={4} key={index}>
                <div className={`pricing-card p-4 rounded text-center h-100 ${plan.featured ? 'featured' : 'border'}`}>
                  <h4 className="mb-3">{plan.name}</h4>
                  <div className="price mb-3">
                    <span className="display-6">{plan.price}</span>
                    {plan.price !== 'Custom' && <span className="text-muted">/month</span>}
                  </div>
                  <ul className="list-unstyled mb-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="mb-2">✓ {feature}</li>
                    ))}
                  </ul>
                  <button className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline-primary'}`}>
                    Get Started
                  </button>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default Services
