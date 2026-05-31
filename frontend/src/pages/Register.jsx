import { useEffect, useState } from "react"

function Register() {
  const [contacts, setContacts] = useState([])

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch("http://localhost:4000/contacts")
        const data = await response.json()
        console.log("Datos recibidos en Register:", data)
        if (data.ok) {
          setContacts(data.contacts)
        }
      } catch (error) {
        console.error("Error al cargar contactos en Register:", error)
      }
    }
    fetchContacts()
  }, [])

  return (
    <div className="container" style={{ color: "white" }}>
      <h2>Registros enviados desde ContactForm</h2>
      <p>Total: {contacts.length}</p>

      {contacts.length === 0 ? (
        <p>No hay registros todavía.</p>
      ) : (
        <ul>
          {contacts.map(c => (
            <li key={c.id}>
              {c.name} - {c.email} - {c.service}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Register
