# ProviMatch

Plataforma de oportunidades laborales y capacitación.  
Proyecto desarrollado en **React + Node.js/Express** con conexión a una **API REST**.

---

## 🚀 Características principales

- **Frontend (React):**
  - Página principal con listado de servicios (`/`).
  - Formulario de login (`/login`).
  - Formulario de contacto (`/contactform`) para enviar registros.
  - Panel de administración (`/dashboard`) con resumen de contactos.
  - Página de registros (`/register`) con listado detallado de contactos.

- **Backend (Node.js/Express):**
  - API REST con endpoints para autenticación, servicios y contactos.
  - Respuestas en formato JSON.
  - Conexión a base de datos para almacenar registros.

---

## 📌 Endpoints de la API

### Autenticación
- `POST /login` → Inicia sesión con email y password.  
  **Body:**  
  ```json
  { "email": "user@example.com", "password": "123456" }
