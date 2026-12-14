import { useState } from 'react'
import { balita as dataAwal, orangTua, umurBulan } from '../data/dummy'

const kosong = { nama: '', tanggal_lahir: '', jenis_kelamin: 'L', orang_tua_id: orangTua[0].id }

export default function Balita() {
  const [daftar, setDaftar] = useState(dataAwal)
  const [form, setForm] = useState(kosong)
  const [tampilForm, setTampilForm] = useState(false)

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const simpan = (e) => {
    e.preventDefault()
    setDaftar([...daftar, { ...form, id: Date.now(), orang_tua_id: Number(form.orang_tua_id) }])
    setForm(kosong)
    setTampilForm(false)
  }

  const hapus = (id) => setDaftar(daftar.filter((b) => b.id !== id))

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Data Balita</h2>
          <p className="text-muted mb-0">{daftar.length} balita terdaftar</p>
        </div>
        <button className="btn btn-pill btn-orange" onClick={() => setTampilForm(!tampilForm)}>
          <i className="bi bi-plus-lg me-1" /> Tambah Balita
        </button>
      </div>

      {tampilForm && (
        <form onSubmit={simpan} className="card-soft p-4 mb-4">
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Nama</label>
              <input name="nama" className="form-control" value={form.nama} onChange={ubah} required />
            </div>
            <div className="col-md-3">
              <label className="form-label">Tanggal Lahir</label>
              <input type="date" name="tanggal_lahir" className="form-control"
                value={form.tanggal_lahir} onChange={ubah} required />
            </div>
            <div className="col-md-2">
              <label className="form-label">Jenis Kelamin</label>
              <select name="jenis_kelamin" className="form-select" value={form.jenis_kelamin} onChange={ubah}>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Orang Tua</label>
              <select name="orang_tua_id" className="form-select" value={form.orang_tua_id} onChange={ubah}>
                {orangTua.map((o) => <option key={o.id} value={o.id}>{o.nama}</option>)}
              </select>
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
              <tr>
                <th>Nama</th><th>Jenis Kelamin</th><th>Umur</th><th>Orang Tua</th><th />
              </tr>
            </thead>
            <tbody>
              {daftar.map((b) => (
                <tr key={b.id}>
                  <td className="fw-semibold">{b.nama}</td>
                  <td>{b.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}</td>
                  <td>{umurBulan(b.tanggal_lahir)} bulan</td>
                  <td>{orangTua.find((o) => o.id === b.orang_tua_id)?.nama}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-danger rounded-pill" onClick={() => hapus(b.id)}>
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