import React, { useState } from 'react'
import { Card, Button } from 'react-bootstrap'
import CardDetailModal from './CardDetailModal'
import '../styles/cards.css'

function FeatureCard({ icon, title, description, link, image, fullDescription }) {
  const [showModal, setShowModal] = useState(false)

  const handleLearnMore = () => {
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
  }

  const cardData = {
    icon,
    title,
    description,
    image,
    fullDescription: fullDescription || description,
    link
  }

  return (
    <>
      <Card className="feature-card h-100 border-0 shadow-sm">
        <Card.Body>
          {icon && <div className="feature-icon mb-3">{icon}</div>}
          <Card.Title className="feature-card-title">{title}</Card.Title>
          <Card.Text className="feature-card-text">{description}</Card.Text>
          {link || image ? (
            <Button 
              className="feature-card-link"
              onClick={handleLearnMore}
              variant="link"
            >
              Learn More →
            </Button>
          ) : null}
        </Card.Body>
      </Card>

      <CardDetailModal 
        show={showModal} 
        onHide={handleCloseModal}
        card={cardData}
      />
    </>
  )
}

export default FeatureCard
