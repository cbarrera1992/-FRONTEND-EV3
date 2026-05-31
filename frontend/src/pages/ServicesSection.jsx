import React, { useState } from "react"
import ServiceCard from "./ServiceCard"

function ServicesSection() {
  const [selectedService, setSelectedService] = useState("")

  const handleContact = (service) => {
    setSelectedService(service)
    // Redirigir al formulario de contacto con el servicio prellenado
    window.location.href = `/contact?service=${service}`
  }

  const services = [
    {
      image: "/images/asesoria.jpg",
      title: "Asesoría Empresarial",
      description: "Apoyo en gestión, finanzas y marketing digital.",
      service: "Asesoría Empresarial"
    },
    {
      image: "/images/innovacion.jpg",
      title: "Innovación y Sostenibilidad",
      description: "Implementación de herramientas digitales y procesos eficientes.",
      service: "Innovación y Sostenibilidad"
    }
  ]

  return (
    <div className="services-section">
      <h2>Nuestros Servicios</h2>
      <div className="services-grid">
        {services.map((s, index) => (
          <ServiceCard
            key={index}
            image={s.image}
            title={s.title}
            description={s.description}
            service={s.service}
            onContact={handleContact}
          />
        ))}
      </div>
    </div>
  )
}

export default ServicesSection
