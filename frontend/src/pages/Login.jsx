import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // sementara: langsung masuk. Nanti diganti api.post('/login', ...)
    navigate('/dashboard')
  }

  return (
    <div className="vh-100 d-flex">
      {/* Panel kiri: hijau + aksen kuning */}
      <div
        className="d-none d-md-flex flex-column justify-content-center text-white p-5"
        style={{ width: '50%', background: 'var(--green)', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{
          position: 'absolute', right: -80, bottom: -80, width: 320, height: 320,
          background: 'var(--yellow)', borderRadius: '50%'
        }} />
        <span className="small text-uppercase" style={{ letterSpacing: 2, color: 'var(--yellow)' }}>
          Sistem Informasi Posyandu
        </span>
        <h1 className="display-5 text-white mt-3" style={{ zIndex: 1 }}>
          Pantau Tumbuh Kembang <u style={{ textDecorationColor: 'var(--yellow)' }}>Si Kecil</u>.
        </h1>
        <p className="mt-3" style={{ maxWidth: 420, opacity: 0.85, zIndex: 1 }}>
          Catat kunjungan, imunisasi, dan jadwal posyandu dalam satu tempat.
        </p>
      </div>

      {/* Panel kanan: form */}
      <div className="flex-grow-1 d-flex justify-content-center align-items-center p-3">
        <div className="card-soft p-4 p-md-5" style={{ width: 400 }}>
          <h3 className="mb-1">Selamat datang</h3>
          <p className="text-muted mb-4">Masuk untuk melanjutkan</p>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input className="form-control" value={username}
                onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" value={password}
                onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button className="btn btn-pill btn-orange w-100">Masuk</button>
          </form>
        </div>
      </div>
    </div>
  )
}