import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import '../styles/hero.css'

function HeroSection({ title, subtitle, cta, slides = [] }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Default slides if none provided
  const defaultSlides = [
    {
      title: 'Welcome to Your Website',
      subtitle: 'Create amazing digital experiences',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e9652f90?w=1920&h=800&fit=crop'
    },
    {
      title: 'Innovative Solutions',
      subtitle: 'Transform your business with modern technology',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&h=800&fit=crop'
    },
    {
      title: 'Scale Your Success',
      subtitle: 'Grow with confidence and reliability',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=800&fit=crop'
    }
  ]

  const slidesToShow = slides.length > 0 ? slides : defaultSlides
  const currentSlideData = slidesToShow[currentSlide]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesToShow.length)
    }, 5000) // Change slide every 5 seconds
    return () => clearInterval(timer)
  }, [slidesToShow.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slidesToShow.length) % slidesToShow.length)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesToShow.length)
  }

  return (
    <section className="hero-section">
      <div 
        className="hero-slider-background"
        style={{
          backgroundImage: `url(${currentSlideData.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="hero-overlay"></div>
      </div>

      <Container className="hero-container">
        <Row className="align-items-center h-100">
          <Col md={12} className="hero-content text-center">
            <h1 className="hero-title display-3 fw-bold mb-4">
              {currentSlideData.title || title}
            </h1>
            <p className="hero-subtitle lead mb-5 fs-4">
              {currentSlideData.subtitle || subtitle}
            </p>
            <div className="hero-buttons">
              <Button className="btn btn-custom btn-primary me-3">
                {cta || 'Get Started'}
              </Button>
              <Button className="btn btn-custom btn-outline-light">
                Learn More
              </Button>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Slider Navigation Buttons */}
      <button className="hero-nav-btn hero-prev" onClick={prevSlide}>
        &#10094;
      </button>
      <button className="hero-nav-btn hero-next" onClick={nextSlide}>
        &#10095;
      </button>

      {/* Slide Indicators */}
      <div className="hero-indicators">
        {slidesToShow.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection
