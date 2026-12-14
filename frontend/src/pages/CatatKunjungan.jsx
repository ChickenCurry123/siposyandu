import { useState } from 'react'
import {
  balita, jadwal, jenisImunisasi,
  kunjungan as kunjunganAwal,
  detailImunisasi as detailAwal,
  umurBulan,
} from '../data/dummy'

const kosong = {
  jadwal_id: jadwal[0].id,
  balita_id: balita[0].id,
  berat_badan: '',
  tinggi_badan: '',
  lingkar_kepala: '',
  catatan: '',
  imunisasi: [],
}

export default function CatatKunjungan() {
  const [daftarKunjungan, setDaftarKunjungan] = useState(kunjunganAwal)
  const [daftarDetail, setDaftarDetail] = useState(detailAwal)
  const [form, setForm] = useState(kosong)
  const [pesan, setPesan] = useState(null)

  const balitaId = Number(form.balita_id)
  const jadwalId = Number(form.jadwal_id)
  const anak = balita.find((b) => b.id === balitaId)
  const umur = anak ? umurBulan(anak.tanggal_lahir) : 0

  // vaksin yang sudah pernah diterima balita ini (lintas kunjungan)
  const sudahDiterima = (jenisId) =>
    daftarDetail.some(
      (d) =>
        d.jenis_imunisasi_id === jenisId &&
        daftarKunjungan.find((k) => k.id === d.kunjungan_id)?.balita_id === balitaId
    )

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value, imunisasi: e.target.name === 'balita_id' ? [] : form.imunisasi })

  const toggleVaksin = (id) =>
    setForm({
      ...form,
      imunisasi: form.imunisasi.includes(id)
        ? form.imunisasi.filter((x) => x !== id)
        : [...form.imunisasi, id],
    })

  const simpan = (e) => {
    e.preventDefault()

    // --- tahap validasi (kalau gagal = ROLLBACK, tidak ada yang disimpan) ---
    if (daftarKunjungan.some((k) => k.balita_id === balitaId && k.jadwal_id === jadwalId)) {
      return setPesan({ tipe: 'danger', teks: 'Gagal: balita ini sudah tercatat di jadwal tersebut (UNIQUE balita_id + jadwal_id). Data di-rollback.' })
    }
    for (const id of form.imunisasi) {
      const v = jenisImunisasi.find((j) => j.id === id)
      if (sudahDiterima(id)) {
        return setPesan({ tipe: 'danger', teks: `Gagal: ${v.nama_vaksin} sudah pernah diberikan ke balita ini. Data di-rollback.` })
      }
      if (umur < v.usia_minimal_bulan) {
        return setPesan({ tipe: 'danger', teks: `Gagal: usia balita belum cukup untuk ${v.nama_vaksin}. Data di-rollback.` })
      }
    }

    // --- tahap simpan (COMMIT) ---
    const idBaru = Date.now()
    const tanggalJadwal = jadwal.find((j) => j.id === jadwalId).tanggal

    setDaftarKunjungan([
      ...daftarKunjungan,
      {
        id: idBaru,
        balita_id: balitaId,
        jadwal_id: jadwalId,
        kader_id: 1,
        berat_badan: Number(form.berat_badan),
        tinggi_badan: Number(form.tinggi_badan),
        lingkar_kepala: Number(form.lingkar_kepala),
        catatan: form.catatan,
      },
    ])
    setDaftarDetail([
      ...daftarDetail,
      ...form.imunisasi.map((jid, i) => ({
        id: idBaru + i + 1,
        kunjungan_id: idBaru,
        jenis_imunisasi_id: jid,
        tanggal_diberikan: tanggalJadwal,
      })),
    ])
    setPesan({ tipe: 'success', teks: 'Kunjungan berhasil disimpan (COMMIT).' })
    setForm({ ...kosong, jadwal_id: form.jadwal_id, balita_id: form.balita_id })
  }

  const namaVaksin = (kunjunganId) =>
    daftarDetail
      .filter((d) => d.kunjungan_id === kunjunganId)
      .map((d) => jenisImunisasi.find((j) => j.id === d.jenis_imunisasi_id)?.nama_vaksin)
      .join(', ') || '-'

  return (
    <>
      <h2 className="mb-1">Catat Kunjungan</h2>
      <p className="text-muted mb-4">Timbang, ukur, dan catat imunisasi dalam satu proses</p>

      {pesan && (
        <div className={`alert alert-${pesan.tipe} rounded-4`} role="alert">{pesan.teks}</div>
      )}

      <form onSubmit={simpan} className="card-soft p-4 mb-4">
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Jadwal</label>
            <select name="jadwal_id" className="form-select" value={form.jadwal_id} onChange={ubah}>
              {jadwal.map((j) => (
                <option key={j.id} value={j.id}>{j.tanggal} - {j.lokasi}</option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Balita</label>
            <select name="balita_id" className="form-select" value={form.balita_id} onChange={ubah}>
              {balita.map((b) => (
                <option key={b.id} value={b.id}>{b.nama} ({umurBulan(b.tanggal_lahir)} bln)</option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Berat badan (kg)</label>
            <input type="number" step="0.01" min="0" name="berat_badan" className="form-control"
              value={form.berat_badan} onChange={ubah} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Tinggi badan (cm)</label>
            <input type="number" step="0.01" min="0" name="tinggi_badan" className="form-control"
              value={form.tinggi_badan} onChange={ubah} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Lingkar kepala (cm)</label>
            <input type="number" step="0.01" min="0" name="lingkar_kepala" className="form-control"
              value={form.lingkar_kepala} onChange={ubah} required />
          </div>

          <div className="col-12">
            <label className="form-label">Imunisasi (opsional)</label>
            <div className="d-flex flex-wrap gap-2">
              {jenisImunisasi.map((v) => {
                const sudah = sudahDiterima(v.id)
                const belumCukup = umur < v.usia_minimal_bulan
                const nonaktif = sudah || belumCukup
                return (
                  <label
                    key={v.id}
                    className={`btn btn-pill btn-sm ${form.imunisasi.includes(v.id) ? 'btn-green' : 'btn-outline-green'} ${nonaktif ? 'disabled' : ''}`}
                  >
                    <input type="checkbox" className="d-none" disabled={nonaktif}
                      checked={form.imunisasi.includes(v.id)} onChange={() => toggleVaksin(v.id)} />
                    {v.nama_vaksin}
                    {sudah && ' (sudah)'}
                    {!sudah && belumCukup && ` (min ${v.usia_minimal_bulan} bln)`}
                  </label>
                )
              })}
            </div>
          </div>

          <div className="col-12">
            <label className="form-label">Catatan</label>
            <textarea name="catatan" rows="2" className="form-control"
              value={form.catatan} onChange={ubah} />
          </div>
        </div>
        <button className="btn btn-pill btn-orange mt-4">
          <i className="bi bi-check2-circle me-1" /> Simpan Kunjungan
        </button>
      </form>

      <div className="card-soft p-3">
        <h5 className="px-2 pt-2">Riwayat Kunjungan</h5>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr><th>Tanggal</th><th>Balita</th><th>BB</th><th>TB</th><th>LK</th><th>Imunisasi</th></tr>
            </thead>
            <tbody>
              {[...daftarKunjungan].reverse().map((k) => (
                <tr key={k.id}>
                  <td>{jadwal.find((j) => j.id === k.jadwal_id)?.tanggal}</td>
                  <td className="fw-semibold">{balita.find((b) => b.id === k.balita_id)?.nama}</td>
                  <td>{k.berat_badan} kg</td>
                  <td>{k.tinggi_badan} cm</td>
                  <td>{k.lingkar_kepala} cm</td>
                  <td>{namaVaksin(k.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}