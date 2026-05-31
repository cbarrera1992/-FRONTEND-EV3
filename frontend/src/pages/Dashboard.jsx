import React, { useEffect, useState } from "react"

function Dashboard() {
  const [contacts, setContacts] = useState([])

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch("http://localhost:4000/contacts")
        const data = await response.json()
        console.log("Datos recibidos:", data)
        if (data.ok) {
          setContacts(data.contacts)
        }
      } catch (error) {
        console.error("Error al cargar contactos:", error)
      }
    }
    fetchContacts()
  }, [])

  return (
    <div className="container" style={{ color: "white" }}>
      <h2>Panel Admin</h2>
      <p>Tu sesión está activa ✅</p>

      <h3>Contactos recibidos</h3>
      <p>Total contactos: {contacts.length}</p> {/* 👈 Contador */}

      {contacts.length === 0 ? (
        <p>No hay contactos registrados todavía.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Servicio</th>
              <th>Mensaje</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.service}</td>
                <td>{c.message}</td>
                <td>{new Date(c.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Dashboard
