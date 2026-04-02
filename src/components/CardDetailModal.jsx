import React from 'react'
import { Modal, Button } from 'react-bootstrap'
import '../styles/card-detail-modal.css'

function CardDetailModal({ show, onHide, card }) {
  if (!card) return null

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton className="modal-header-custom">
        <Modal.Title>{card.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="modal-body-custom">
        {card.image && (
          <img 
            src={card.image} 
            alt={card.title} 
            className="modal-image mb-4 w-100 rounded"
          />
        )}
        <p className="modal-description">{card.fullDescription || card.description}</p>
      </Modal.Body>
      <Modal.Footer className="modal-footer-custom">
        <Button variant="secondary" onClick={onHide} className="btn-close-modal">
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default CardDetailModal
