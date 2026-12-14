import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Balita from './pages/Balita'
import OrangTua from './pages/OrangTua'
import Jadwal from './pages/Jadwal'
import Imunisasi from './pages/Imunisasi'
import CatatKunjungan from './pages/CatatKunjungan'
import Layout from './components/Layout'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/balita" element={<Balita />} />
          <Route path="/orang-tua" element={<OrangTua />} />
          <Route path="/jadwal" element={<Jadwal />} />
          <Route path="/imunisasi" element={<Imunisasi />} />
          <Route path="/kunjungan" element={<CatatKunjungan />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}