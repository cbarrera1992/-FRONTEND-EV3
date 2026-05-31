import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-zinc-800 px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-400">
        ProviMatch
      </Link>
      <div className="flex gap-4">
        <Link to="/login" className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">Login</Link>
        <Link to="/register" className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">Registro</Link>
        <Link to="/dashboard" className="bg-green-500 px-4 py-2 rounded hover:bg-green-600">Dashboard</Link>
        <Link to="/contactform" className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">ContactForm</Link>
        
      </div>
    </nav>
  )
}

export default Navbar
