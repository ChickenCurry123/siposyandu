import { useState } from 'react'
import { jenisImunisasi as dataAwal, detailImunisasi } from '../data/dummy'

const kosong = { nama_vaksin: '', usia_minimal_bulan: 0, keterangan: '' }

export default function Imunisasi() {
  const [daftar, setDaftar] = useState(dataAwal)
  const [form, setForm] = useState(kosong)
  const [tampilForm, setTampilForm] = useState(false)
  const [pesan, setPesan] = useState(null)

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const simpan = (e) => {
    e.preventDefault()
    // meniru UNIQUE uk_jenis_imunisasi_nama
    if (daftar.some((v) => v.nama_vaksin.toLowerCase() === form.nama_vaksin.toLowerCase())) {
      return setPesan('Gagal: nama vaksin sudah ada (UNIQUE nama_vaksin).')
    }
    setPesan(null)
    setDaftar([...daftar, { ...form, id: Date.now(), usia_minimal_bulan: Number(form.usia_minimal_bulan) }])
    setForm(kosong)
    setTampilForm(false)
  }

  const hapus = (v) => {
    // meniru ON DELETE RESTRICT di fk_detail_jenis
    if (detailImunisasi.some((d) => d.jenis_imunisasi_id === v.id)) {
      return setPesan(`Gagal: ${v.nama_vaksin} sudah dipakai di data imunisasi (ON DELETE RESTRICT).`)
    }
    setPesan(null)
    setDaftar(daftar.filter((x) => x.id !== v.id))
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Jenis Imunisasi</h2>
          <p className="text-muted mb-0">{daftar.length} jenis vaksin</p>
        </div>
        <button className="btn btn-pill btn-orange" onClick={() => setTampilForm(!tampilForm)}>
          <i className="bi bi-plus-lg me-1" /> Tambah Vaksin
        </button>
      </div>

      {pesan && <div className="alert alert-danger rounded-4">{pesan}</div>}

      {tampilForm && (
        <form onSubmit={simpan} className="card-soft p-4 mb-4">
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Nama vaksin</label>
              <input name="nama_vaksin" className="form-control" value={form.nama_vaksin} onChange={ubah} required />
            </div>
            <div className="col-md-3">
              <label className="form-label">Usia minimal (bulan)</label>
              <input type="number" min="0" name="usia_minimal_bulan" className="form-control"
                value={form.usia_minimal_bulan} onChange={ubah} required />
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
              <tr><th>Vaksin</th><th>Usia minimal</th><th>Keterangan</th><th /></tr>
            </thead>
            <tbody>
              {daftar.map((v) => (
                <tr key={v.id}>
                  <td className="fw-semibold">{v.nama_vaksin}</td>
                  <td>{v.usia_minimal_bulan} bulan</td>
                  <td>{v.keterangan}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-danger rounded-pill" onClick={() => hapus(v)}>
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