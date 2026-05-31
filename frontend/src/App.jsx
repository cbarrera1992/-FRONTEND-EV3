import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import "./App.css"
import ContactForm from "./pages/ContactForm"

function Home({ services }) {
  return (
    <div className="container">
      <h1>ProviMatch</h1>
      <p className="subtitle">Plataforma de oportunidades laborales y capacitación.</p>
      <div className="cards">
        {services.map((service) => (
          <div className="card" key={service.id}>
            <img src={service.image} alt={service.title} className="card-image" />
            <div className="card-content">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <button>Ver más</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      })

      if (!res.ok) throw new Error("Credenciales inválidas")

      const data = await res.json()
      localStorage.setItem("token", data.token)
      window.location.href = "/dashboard"
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h2 style={{ color: "white" }}>Login</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" disabled={loading}>{loading ? "Entrando..." : "Entrar"}</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  )
}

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
            {contacts.map(c => (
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

function Dashboard() {
  const [contacts, setContacts] = useState([])

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch("http://localhost:4000/contacts")
        const data = await response.json()
        console.log("Datos recibidos en Dashboard:", data)
        if (data.ok) {
          setContacts(data.contacts)
        }
      } catch (error) {
        console.error("Error al cargar contactos en Dashboard:", error)
      }
    }
    fetchContacts()
  }, [])

  return (
    <div className="container" style={{ color: "white" }}>
      <h2>Panel Admin</h2>
      <p>Tu sesión está activa ✅</p>

      <h3>Contactos recibidos</h3>
      <p>Total contactos: {contacts.length}</p>

      {contacts.length === 0 ? (
        <p>No hay contactos registrados todavía.</p>
      ) : (
        <ul>
          {contacts.map(c => (
            <li key={c.id}>{c.name} - {c.email}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function App() {
  const [services, setServices] = useState([])

  useEffect(() => {
    fetch("http://localhost:4000/services")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((error) => console.log(error))
  }, [])

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home services={services} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contactform" element={<ContactForm />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
