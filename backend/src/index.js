import express from "express"
import cors from "cors"
import jwt from "jsonwebtoken"
import servicesRouter from "./routes/services.routes.js"
import pool from "./config/db.js"   // conexión a Postgres

const app = express()
app.use(cors())
app.use(express.json())

const SECRET_KEY = "mi_clave_secreta"

// ENDPOINT DE PRUEBA
app.get("/ping", (req, res) => {
  res.send("pong")
})

// LOGIN dinámico
app.post("/login", async (req, res) => {
  const { email, password } = req.body

  console.log("Email recibido:", email)
  console.log("Password recibido:", password)

  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1 AND password = $2",
      [email, password]
    )

    console.log("Resultado consulta:", result.rows)

    if (result.rows.length > 0) {
      const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: "1h" })
      return res.json({ ok: true, token })
    }

    return res.status(401).json({ ok: false, message: "Credenciales incorrectas" })
  } catch (error) {
    console.error("Error en /login:", error)
    res.status(500).json({ ok: false, message: "Error en el servidor" })
  }
})

// CONTACTO
app.post("/contact", async (req, res) => {
  console.log("✅ Entró al endpoint /contact") // Depuración

  const { name, email, message, service } = req.body

  if (!name || !email || !message || !service) {
    return res.status(400).json({ ok: false, message: "Todos los campos son obligatorios" })
  }

  try {
    const result = await pool.query(
      "INSERT INTO contacts (name, email, message, service) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, email, message, service]
    )
    console.log("Nuevo contacto:", result.rows[0])
    res.json({ ok: true, message: "Formulario enviado correctamente ✅" })
  } catch (error) {
    console.error("Error en /contact:", error)
    res.status(500).json({ ok: false, message: "Error en el servidor" })
  }
})

// LISTAR CONTACTOS
app.get("/contacts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM contacts ORDER BY created_at DESC")
    res.json({ ok: true, contacts: result.rows })
  } catch (error) {
    console.error("Error en /contacts:", error)
    res.status(500).json({ ok: false, message: "Error en el servidor" })
  }
})


// ✅ Usa el router de servicios
app.use("/services", servicesRouter)

app.listen(4000, () => {
  console.log("Backend corriendo en puerto 4000")
})
