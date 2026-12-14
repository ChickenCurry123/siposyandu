-- Database Sistem Posyandu (MySQL 8+)
CREATE DATABASE IF NOT EXISTS posyandu
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE posyandu;

-- 1. PENGGUNA
CREATE TABLE pengguna (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username      VARCHAR(50)  NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('admin','kader','orang_tua') NOT NULL DEFAULT 'orang_tua',
  nama          VARCHAR(100) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_pengguna_username (username)
) ENGINE=InnoDB;

-- 2. ORANG_TUA (1 pengguna maksimal 1 data orang tua)
CREATE TABLE orang_tua (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  pengguna_id INT UNSIGNED NOT NULL,
  nik         VARCHAR(16)  NOT NULL,
  alamat      TEXT,
  no_hp       VARCHAR(20),
  PRIMARY KEY (id),
  UNIQUE KEY uk_orang_tua_pengguna (pengguna_id),
  UNIQUE KEY uk_orang_tua_nik (nik),
  CONSTRAINT fk_orang_tua_pengguna
    FOREIGN KEY (pengguna_id) REFERENCES pengguna (id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. BALITA
CREATE TABLE balita (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  orang_tua_id   INT UNSIGNED NOT NULL,
  nama           VARCHAR(100) NOT NULL,
  tanggal_lahir  DATE NOT NULL,
  jenis_kelamin  ENUM('L','P') NOT NULL,
  PRIMARY KEY (id),
  KEY idx_balita_orang_tua (orang_tua_id),
  CONSTRAINT fk_balita_orang_tua
    FOREIGN KEY (orang_tua_id) REFERENCES orang_tua (id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. JADWAL_POSYANDU
CREATE TABLE jadwal_posyandu (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  tanggal    DATE NOT NULL,
  lokasi     VARCHAR(150) NOT NULL,
  keterangan TEXT,
  PRIMARY KEY (id),
  KEY idx_jadwal_tanggal (tanggal)
) ENGINE=InnoDB;

-- 5. KUNJUNGAN
CREATE TABLE kunjungan (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  balita_id      INT UNSIGNED NOT NULL,
  jadwal_id      INT UNSIGNED NOT NULL,
  kader_id       INT UNSIGNED NOT NULL,
  berat_badan    DECIMAL(5,2) COMMENT 'kg',
  tinggi_badan   DECIMAL(5,2) COMMENT 'cm',
  lingkar_kepala DECIMAL(5,2) COMMENT 'cm',
  catatan        TEXT,
  PRIMARY KEY (id),
  UNIQUE KEY uk_kunjungan_balita_jadwal (balita_id, jadwal_id),
  KEY idx_kunjungan_jadwal (jadwal_id),
  KEY idx_kunjungan_kader (kader_id),
  CONSTRAINT fk_kunjungan_balita
    FOREIGN KEY (balita_id) REFERENCES balita (id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_kunjungan_jadwal
    FOREIGN KEY (jadwal_id) REFERENCES jadwal_posyandu (id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_kunjungan_kader
    FOREIGN KEY (kader_id) REFERENCES pengguna (id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 6. JENIS_IMUNISASI
CREATE TABLE jenis_imunisasi (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama_vaksin        VARCHAR(100) NOT NULL,
  usia_minimal_bulan INT UNSIGNED NOT NULL DEFAULT 0,
  keterangan         TEXT,
  PRIMARY KEY (id),
  UNIQUE KEY uk_jenis_imunisasi_nama (nama_vaksin)
) ENGINE=InnoDB;

-- 7. DETAIL_IMUNISASI
CREATE TABLE detail_imunisasi (
  id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  kunjungan_id        INT UNSIGNED NOT NULL,
  jenis_imunisasi_id  INT UNSIGNED NOT NULL,
  tanggal_diberikan   DATE NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_detail_kunjungan_jenis (kunjungan_id, jenis_imunisasi_id),
  KEY idx_detail_jenis (jenis_imunisasi_id),
  CONSTRAINT fk_detail_kunjungan
    FOREIGN KEY (kunjungan_id) REFERENCES kunjungan (id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_detail_jenis
    FOREIGN KEY (jenis_imunisasi_id) REFERENCES jenis_imunisasi (id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Data awal: jenis imunisasi dasar
INSERT INTO jenis_imunisasi (nama_vaksin, usia_minimal_bulan, keterangan) VALUES
('HB-0', 0, 'Hepatitis B, diberikan <24 jam setelah lahir'),
('BCG', 0, 'Mencegah tuberkulosis'),
('Polio 1', 0, 'Polio tetes'),
('DPT-HB-Hib 1', 2, 'Difteri, pertusis, tetanus, hepatitis B, Hib'),
('Polio 2', 2, 'Polio tetes'),
('DPT-HB-Hib 2', 3, 'Dosis kedua'),
('Polio 3', 3, 'Polio tetes'),
('DPT-HB-Hib 3', 4, 'Dosis ketiga'),
('Polio 4 / IPV', 4, 'Polio suntik'),
('Campak-Rubella', 9, 'Dosis pertama'),
('DPT-HB-Hib Lanjutan', 18, 'Booster'),
('Campak-Rubella Lanjutan', 18, 'Booster');
