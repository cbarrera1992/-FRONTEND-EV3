import React from "react"

function ServiceCard({ image, title, description, service, onContact }) {
  return (
    <div className="service-card">
      <img src={image} alt={title} className="service-image" />
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
      <button
        className="service-button"
        onClick={() => onContact(service)}
      >
        Contáctanos
      </button>
    </div>
  )
}

export default ServiceCard
