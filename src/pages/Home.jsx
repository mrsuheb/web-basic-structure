import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import HeroSection from '../components/HeroSection'
import FeatureCard from '../components/FeatureCard'
import '../styles/pages/home.css'

function Home() {
  const features = [
    {
      icon: '🚀',
      title: 'Fast & Reliable',
      description: 'Experience blazing-fast performance with our optimized infrastructure.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
      fullDescription: 'Our infrastructure is built on cutting-edge technology with multiple redundancy layers. We guarantee 99.9% uptime with lightning-fast load times, ensuring your application is always available and responsive for your users.'
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Stunning, modern designs that captivate your audience.',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      fullDescription: 'Our design team creates visually stunning interfaces that not only look beautiful but also provide an exceptional user experience. Every pixel is carefully crafted to ensure your brand stands out.'
    },
    {
      icon: '📱',
      title: 'Fully Responsive',
      description: 'Perfect on all devices - desktop, tablet, and mobile.',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop',
      fullDescription: 'Our applications automatically adapt to any screen size and device. Whether your users are on smartphones, tablets, or desktops, they get the perfect viewing experience with optimized layouts and touch interactions.'
    },
    {
      icon: '🔒',
      title: 'Secure & Safe',
      description: 'Enterprise-grade security to protect your data.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13e498e?w=400&h=300&fit=crop',
      fullDescription: 'Security is our top priority. We implement military-grade encryption, regular security audits, and compliance with international standards including GDPR, HIPAA, and SOC 2 Type II certifications.'
    },
    {
      icon: '💬',
      title: '24/7 Support',
      description: 'Get help whenever you need it with our dedicated team.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
      fullDescription: 'Our support team is available 24/7/365 to help you with any issues or questions. Multiple support channels including chat, email, and phone ensure you always get help when you need it most.'
    },
    {
      icon: '⚡',
      title: 'Easy to Use',
      description: 'Intuitive interface that anyone can master quickly.',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop',
      fullDescription: 'Our user-friendly interface requires minimal training. Intuitive navigation, clear documentation, and helpful tooltips make it easy for anyone to get started and become productive quickly.'
    }
  ]

  return (
    <div>
      <HeroSection
        title="Welcome to Your Website"
        subtitle="Create amazing digital experiences with modern web technologies. Responsive, fast, and beautiful."
        cta="Start Today"
      />

      <section className="features-section py-5">
        <Container>
          <div className="section-header text-center mb-5">
            <h2 className="section-title">Why Choose Us?</h2>
            <p className="section-subtitle">We provide everything you need to succeed online</p>
          </div>
          <Row className="g-4">
            {features.map((feature, index) => (
              <Col md={6} lg={4} key={index}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  image={feature.image}
                  fullDescription={feature.fullDescription}
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="cta-section py-5 text-white text-center">
        <Container>
          <h2 className="mb-4">Ready to Get Started?</h2>
          <p className="mb-4 fs-5">Join thousands of satisfied customers today</p>
          <button className="btn btn-light btn-lg">Start Your Free Trial</button>
        </Container>
      </section>
    </div>
  )
}

export default Home
