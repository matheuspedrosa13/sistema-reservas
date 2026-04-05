import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Salas from './pages/Salas'
import NovaReserva from './pages/NovaReserva'
import Reservas from './pages/Reservas'
import Admin from './pages/Admin'
import { ToastProvider, Toast } from './components/Toast'

function IconSalas() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18M3 9h6M3 15h6" />
    </svg>
  )
}

function IconReservar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4" />
    </svg>
  )
}

function IconAgendamentos() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  )
}

function IconAdmin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M12 14c-5 0-8 2-8 3v1h16v-1c0-1-3-3-8-3z" />
    </svg>
  )
}

const navItems = [
  { to: '/',         label: 'Salas',       Icon: IconSalas },
  { to: '/reservar', label: 'Nova Reserva', Icon: IconReservar },
  { to: '/reservas', label: 'Agendamentos', Icon: IconAgendamentos },
  { to: '/admin',    label: 'Admin',        Icon: IconAdmin },
]

function NavItems({ className }) {
  return (
    <>
      {navItems.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => `${className} ${isActive ? 'active' : ''}`}
        >
          <Icon />
          {label}
        </NavLink>
      ))}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        {/* Top nav */}
        <header className="topnav">
          <NavLink to="/" className="topnav-logo">
            🏢 <span>Room</span>Book
          </NavLink>
          <nav className="topnav-nav">
            <NavItems className="nav-pill" />
          </nav>
        </header>

        {/* Rotas */}
        <main>
          <Routes>
            <Route path="/"         element={<Salas />} />
            <Route path="/reservar" element={<NovaReserva />} />
            <Route path="/reservas" element={<Reservas />} />
            <Route path="/admin"    element={<Admin />} />
          </Routes>
        </main>

        {/* Bottom nav mobile */}
        <nav className="bottom-nav">
          <div className="bottom-nav-inner">
            <NavItems className="bottom-nav-item" />
          </div>
        </nav>

        <Toast />
      </ToastProvider>
    </BrowserRouter>
  )
}
