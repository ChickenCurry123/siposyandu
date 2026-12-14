import { balita, kunjungan, detailImunisasi } from '../data/dummy'

export default function Dashboard() {
  const totalBalita = balita.length
  const totalKunjungan = kunjungan.length
  const totalImunisasi = detailImunisasi.length
  const sudahImunisasi = new Set(
    detailImunisasi.map((d) => kunjungan.find((k) => k.id === d.kunjungan_id)?.balita_id)
  ).size
  const persen = totalBalita ? Math.round((sudahImunisasi / totalBalita) * 100) : 0

  const stats = [
    { label: 'Total Balita', value: totalBalita, icon: 'bi-emoji-smile' },
    { label: 'Kunjungan', value: totalKunjungan, icon: 'bi-clipboard2-pulse' },
    { label: 'Imunisasi Diberikan', value: totalImunisasi, icon: 'bi-shield-check' },
  ]

  return (
    <>
      <h2 className="mb-1">Dashboard</h2>
      <p className="text-muted mb-4">Ringkasan data posyandu</p>

      <div className="row g-3 mb-4">
        {stats.map((s) => (
          <div className="col-md-4" key={s.label}>
            <div className="card-soft p-4 d-flex align-items-center gap-3">
              <div className="d-flex align-items-center justify-content-center"
                style={{ width: 52, height: 52, borderRadius: 16, background: 'var(--yellow)' }}>
                <i className={`bi ${s.icon} fs-4`} style={{ color: 'var(--green)' }} />
              </div>
              <div>
                <div className="text-muted small">{s.label}</div>
                <div className="fs-2 fw-bold" style={{ color: 'var(--green)' }}>{s.value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card-soft p-4" style={{ maxWidth: 520 }}>
        <div className="d-flex justify-content-between mb-2">
          <span>Balita sudah diimunisasi</span>
          <strong>{persen}%</strong>
        </div>
        <div className="progress progress-green">
          <div className="progress-bar" style={{ width: `${persen}%` }} />
        </div>
      </div>
    </>
  )
}