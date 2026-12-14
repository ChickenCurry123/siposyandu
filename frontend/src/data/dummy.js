// Data dummy. Nama kolom = schema.sql (database/posyandu)

export const pengguna = [
  { id: 1, username: 'kader1', role: 'kader', nama: 'Bu Rini (Kader)' },
  { id: 2, username: 'ortu1', role: 'orang_tua', nama: 'Siti Aminah' },
  { id: 3, username: 'ortu2', role: 'orang_tua', nama: 'Budi Santoso' },
]

// Di database, nama orang tua ada di tabel pengguna (JOIN lewat pengguna_id).
// Di dummy, nama langsung ditaruh di sini supaya halaman lebih simpel.
export const orangTua = [
  { id: 1, pengguna_id: 2, nama: 'Siti Aminah', nik: '3171000000000001', no_hp: '081234567890', alamat: 'Jl. Melati No. 5' },
  { id: 2, pengguna_id: 3, nama: 'Budi Santoso', nik: '3171000000000002', no_hp: '081298765432', alamat: 'Jl. Mawar No. 12' },
]

export const balita = [
  { id: 1, orang_tua_id: 1, nama: 'Aisyah', tanggal_lahir: '2024-03-10', jenis_kelamin: 'P' },
  { id: 2, orang_tua_id: 1, nama: 'Rafi', tanggal_lahir: '2025-06-21', jenis_kelamin: 'L' },
  { id: 3, orang_tua_id: 2, nama: 'Nayla', tanggal_lahir: '2025-01-15', jenis_kelamin: 'P' },
]

export const jadwal = [
  { id: 1, tanggal: '2026-12-01', lokasi: 'Balai RW 05', keterangan: 'Penimbangan dan imunisasi rutin' },
  { id: 2, tanggal: '2026-12-28', lokasi: 'Balai RW 05', keterangan: 'Penimbangan dan imunisasi rutin' },
  { id: 3, tanggal: '2027-01-25', lokasi: 'Balai RW 05', keterangan: 'Penimbangan rutin' },
]

export const jenisImunisasi = [
  { id: 1, nama_vaksin: 'HB-0', usia_minimal_bulan: 0, keterangan: 'Hepatitis B, <24 jam setelah lahir' },
  { id: 2, nama_vaksin: 'BCG', usia_minimal_bulan: 0, keterangan: 'Mencegah tuberkulosis' },
  { id: 3, nama_vaksin: 'Polio 1', usia_minimal_bulan: 0, keterangan: 'Polio tetes' },
  { id: 4, nama_vaksin: 'DPT-HB-Hib 1', usia_minimal_bulan: 2, keterangan: 'Difteri, pertusis, tetanus, hepatitis B, Hib' },
  { id: 5, nama_vaksin: 'Polio 2', usia_minimal_bulan: 2, keterangan: 'Polio tetes' },
  { id: 6, nama_vaksin: 'DPT-HB-Hib 2', usia_minimal_bulan: 3, keterangan: 'Dosis kedua' },
  { id: 7, nama_vaksin: 'Polio 3', usia_minimal_bulan: 3, keterangan: 'Polio tetes' },
  { id: 8, nama_vaksin: 'DPT-HB-Hib 3', usia_minimal_bulan: 4, keterangan: 'Dosis ketiga' },
  { id: 9, nama_vaksin: 'Polio 4 / IPV', usia_minimal_bulan: 4, keterangan: 'Polio suntik' },
  { id: 10, nama_vaksin: 'Campak-Rubella', usia_minimal_bulan: 9, keterangan: 'Dosis pertama' },
  { id: 11, nama_vaksin: 'DPT-HB-Hib Lanjutan', usia_minimal_bulan: 18, keterangan: 'Booster' },
  { id: 12, nama_vaksin: 'Campak-Rubella Lanjutan', usia_minimal_bulan: 18, keterangan: 'Booster' },
]

export const kunjungan = [
  { id: 1, balita_id: 1, jadwal_id: 1, kader_id: 1, berat_badan: 11.2, tinggi_badan: 82.5, lingkar_kepala: 47, catatan: '' },
  { id: 2, balita_id: 2, jadwal_id: 1, kader_id: 1, berat_badan: 9.8, tinggi_badan: 76, lingkar_kepala: 46, catatan: '' },
  { id: 3, balita_id: 3, jadwal_id: 1, kader_id: 1, berat_badan: 10.1, tinggi_badan: 80, lingkar_kepala: 46.5, catatan: 'Sehat' },
]

export const detailImunisasi = [
  { id: 1, kunjungan_id: 1, jenis_imunisasi_id: 2, tanggal_diberikan: '2026-12-01' },
  { id: 2, kunjungan_id: 2, jenis_imunisasi_id: 1, tanggal_diberikan: '2026-12-01' },
  { id: 3, kunjungan_id: 3, jenis_imunisasi_id: 1, tanggal_diberikan: '2026-12-01' },
  { id: 4, kunjungan_id: 3, jenis_imunisasi_id: 2, tanggal_diberikan: '2026-12-01' },
]

export function umurBulan(tanggalLahir) {
  const lahir = new Date(tanggalLahir)
  const now = new Date()
  return (now.getFullYear() - lahir.getFullYear()) * 12 + (now.getMonth() - lahir.getMonth())
}