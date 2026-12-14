import { NavLink, Outlet, useNavigate } from 'react-router-dom'

const menu = [
  { to: '/dashboard', label: 'Dashboard', icon: 'bi-grid' },
  { to: '/balita', label: 'Data Balita', icon: 'bi-emoji-smile' },
  { to: '/orang-tua', label: 'Orang Tua', icon: 'bi-people' },
  { to: '/jadwal', label: 'Jadwal', icon: 'bi-calendar-event' },
  { to: '/imunisasi', label: 'Jenis Imunisasi', icon: 'bi-shield-plus' },
  { to: '/kunjungan', label: 'Catat Kunjungan', icon: 'bi-clipboard2-pulse' },
]

export default function Layout() {
  const navigate = useNavigate()

  return (
    <div className="d-flex">
      <aside className="sidebar d-flex flex-column p-3">
        <div className="px-2 py-3 mb-3">
          <h5 className="text-white mb-0">
            <i className="bi bi-heart-pulse-fill me-2" style={{ color: 'var(--yellow)' }} />
            SIPOSYANDU
          </h5>
        </div>
        <nav className="flex-grow-1">
          {menu.map((m) => (
            <NavLink key={m.to} to={m.to}>
              <i className={`bi ${m.icon}`} /> {m.label}
            </NavLink>
          ))}
        </nav>
        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login') }}>
          <i className="bi bi-box-arrow-left" /> Keluar
        </a>
      </aside>

      <main className="flex-grow-1 p-4" style={{ minWidth: 0 }}>
        <Outlet />
      </main>
    </div>
  )
}