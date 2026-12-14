import { useState } from 'react'
import { orangTua as dataAwal, balita } from '../data/dummy'

const kosong = { nama: '', nik: '', no_hp: '', alamat: '' }

export default function OrangTua() {
  const [daftar, setDaftar] = useState(dataAwal)
  const [form, setForm] = useState(kosong)
  const [tampilForm, setTampilForm] = useState(false)

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const simpan = (e) => {
    e.preventDefault()
    setDaftar([...daftar, { ...form, id: Date.now() }])
    setForm(kosong)
    setTampilForm(false)
  }

  const hapus = (o) => {
    const anak = balita.filter((b) => b.orang_tua_id === o.id).length
    const pesan = anak
      ? `${o.nama} punya ${anak} balita. Menghapus akan ikut menghapus data balitanya. Lanjut?`
      : `Hapus ${o.nama}?`
    if (window.confirm(pesan)) setDaftar(daftar.filter((x) => x.id !== o.id))
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Orang Tua</h2>
          <p className="text-muted mb-0">{daftar.length} orang tua terdaftar</p>
        </div>
        <button className="btn btn-pill btn-orange" onClick={() => setTampilForm(!tampilForm)}>
          <i className="bi bi-plus-lg me-1" /> Tambah Orang Tua
        </button>
      </div>

      {tampilForm && (
        <form onSubmit={simpan} className="card-soft p-4 mb-4">
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Nama</label>
              <input name="nama" className="form-control" value={form.nama} onChange={ubah} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">NIK (16 digit)</label>
              <input name="nik" className="form-control" value={form.nik} onChange={ubah}
                minLength="16" maxLength="16" pattern="[0-9]{16}" required />
            </div>
            <div className="col-md-4">
              <label className="form-label">No. HP</label>
              <input name="no_hp" className="form-control" value={form.no_hp} onChange={ubah} />
            </div>
            <div className="col-12">
              <label className="form-label">Alamat</label>
              <textarea name="alamat" rows="2" className="form-control" value={form.alamat} onChange={ubah} />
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
              <tr><th>Nama</th><th>NIK</th><th>No. HP</th><th>Alamat</th><th>Balita</th><th /></tr>
            </thead>
            <tbody>
              {daftar.map((o) => (
                <tr key={o.id}>
                  <td className="fw-semibold">{o.nama}</td>
                  <td>{o.nik}</td>
                  <td>{o.no_hp}</td>
                  <td>{o.alamat}</td>
                  <td>{balita.filter((b) => b.orang_tua_id === o.id).length}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-danger rounded-pill" onClick={() => hapus(o)}>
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