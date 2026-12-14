import { useState } from 'react'
import { jadwal as dataAwal, kunjungan } from '../data/dummy'

const kosong = { tanggal: '', lokasi: '', keterangan: '' }

export default function Jadwal() {
  const [daftar, setDaftar] = useState(dataAwal)
  const [form, setForm] = useState(kosong)
  const [tampilForm, setTampilForm] = useState(false)
  const [pesan, setPesan] = useState(null)

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const simpan = (e) => {
    e.preventDefault()
    setDaftar([...daftar, { ...form, id: Date.now() }])
    setForm(kosong)
    setTampilForm(false)
  }

  const hapus = (j) => {
    // meniru ON DELETE RESTRICT di fk_kunjungan_jadwal
    if (kunjungan.some((k) => k.jadwal_id === j.id)) {
      return setPesan('Gagal: jadwal ini sudah punya data kunjungan (ON DELETE RESTRICT).')
    }
    setPesan(null)
    setDaftar(daftar.filter((x) => x.id !== j.id))
  }

  const urut = [...daftar].sort((a, b) => a.tanggal.localeCompare(b.tanggal))

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Jadwal Posyandu</h2>
          <p className="text-muted mb-0">{daftar.length} jadwal</p>
        </div>
        <button className="btn btn-pill btn-orange" onClick={() => setTampilForm(!tampilForm)}>
          <i className="bi bi-plus-lg me-1" /> Tambah Jadwal
        </button>
      </div>

      {pesan && <div className="alert alert-danger rounded-4">{pesan}</div>}

      {tampilForm && (
        <form onSubmit={simpan} className="card-soft p-4 mb-4">
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Tanggal</label>
              <input type="date" name="tanggal" className="form-control" value={form.tanggal} onChange={ubah} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Lokasi</label>
              <input name="lokasi" className="form-control" value={form.lokasi} onChange={ubah} required />
            </div>
            <div className="col-md-5">
              <label className="form-label">Keterangan</label>
              <input name="keterangan" className="form-control" value={form.keterangan} onChange={ubah} />
            </div>
          </div>
          <div className="mt-3">
            <button className="btn btn-pill btn-green me-2">Simpan</button>
            <button type="button" className="btn btn-pill btn-outline-green"
              onClick={() => setTampilForm(false)}>Batal</button>
          </div>
        </form>
      )}

      <div className="card-soft p-3">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr><th>Tanggal</th><th>Lokasi</th><th>Keterangan</th><th>Kunjungan</th><th /></tr>
            </thead>
            <tbody>
              {urut.map((j) => (
                <tr key={j.id}>
                  <td className="fw-semibold">{j.tanggal}</td>
                  <td>{j.lokasi}</td>
                  <td>{j.keterangan}</td>
                  <td>{kunjungan.filter((k) => k.jadwal_id === j.id).length}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-danger rounded-pill" onClick={() => hapus(j)}>
                      <i className="bi bi-trash" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}