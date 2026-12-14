-- =====================================================================
-- SIPOSYANDU - Database MySQL 8+ (InnoDB)
-- Cara pakai: mysql -u root -p < schema.sql
-- =====================================================================
DROP DATABASE IF EXISTS posyandu;
CREATE DATABASE posyandu CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE posyandu;

CREATE TABLE pengguna (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username      VARCHAR(50)  NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('kader','orang_tua') NOT NULL DEFAULT 'orang_tua',
  nama          VARCHAR(100) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_pengguna_username (username)
) ENGINE=InnoDB;

-- Aturan bisnis 1: satu akun = satu data orang tua (UNIQUE pengguna_id)
CREATE TABLE orang_tua (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  pengguna_id INT UNSIGNED NOT NULL,
  nik         VARCHAR(16)  NOT NULL,
  alamat      TEXT,
  no_hp       VARCHAR(20),
  PRIMARY KEY (id),
  UNIQUE KEY uk_orang_tua_pengguna (pengguna_id),
  UNIQUE KEY uk_orang_tua_nik (nik),
  CONSTRAINT fk_orang_tua_pengguna FOREIGN KEY (pengguna_id) REFERENCES pengguna (id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE balita (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  orang_tua_id  INT UNSIGNED NOT NULL,
  nama          VARCHAR(100) NOT NULL,
  tanggal_lahir DATE NOT NULL,
  jenis_kelamin ENUM('L','P') NOT NULL,
  PRIMARY KEY (id),
  KEY idx_balita_orang_tua (orang_tua_id),
  CONSTRAINT fk_balita_orang_tua FOREIGN KEY (orang_tua_id) REFERENCES orang_tua (id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE jadwal_posyandu (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  tanggal    DATE NOT NULL,
  lokasi     VARCHAR(150) NOT NULL,
  keterangan TEXT,
  PRIMARY KEY (id),
  KEY idx_jadwal_tanggal (tanggal)
) ENGINE=InnoDB;

-- Aturan bisnis 4: balita yang masih punya kunjungan tidak bisa dihapus (RESTRICT)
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
  CONSTRAINT fk_kunjungan_balita FOREIGN KEY (balita_id) REFERENCES balita (id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_kunjungan_jadwal FOREIGN KEY (jadwal_id) REFERENCES jadwal_posyandu (id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_kunjungan_kader FOREIGN KEY (kader_id) REFERENCES pengguna (id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE jenis_imunisasi (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama_vaksin        VARCHAR(100) NOT NULL,
  usia_minimal_bulan INT UNSIGNED NOT NULL DEFAULT 0,
  keterangan         TEXT,
  PRIMARY KEY (id),
  UNIQUE KEY uk_jenis_imunisasi_nama (nama_vaksin)
) ENGINE=InnoDB;

-- Catatan 3NF: tanggal_diberikan BUKAN turunan murni dari tanggal jadwal.
-- Vaksin bisa diberikan pada tanggal berbeda dari jadwal kunjungan
-- (mis. imunisasi susulan / kejar yang dicatat belakangan), jadi atribut ini
-- adalah fakta tersendiri milik pasangan (kunjungan, jenis imunisasi).
CREATE TABLE detail_imunisasi (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  kunjungan_id       INT UNSIGNED NOT NULL,
  jenis_imunisasi_id INT UNSIGNED NOT NULL,
  tanggal_diberikan  DATE NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_detail_kunjungan_jenis (kunjungan_id, jenis_imunisasi_id),
  KEY idx_detail_jenis (jenis_imunisasi_id),
  CONSTRAINT fk_detail_kunjungan FOREIGN KEY (kunjungan_id) REFERENCES kunjungan (id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_detail_jenis FOREIGN KEY (jenis_imunisasi_id) REFERENCES jenis_imunisasi (id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- =====================================================================
-- Aturan bisnis 2 dijaga DI DATABASE: satu balita tidak boleh menerima
-- jenis imunisasi yang sama dua kali (lintas kunjungan).
-- Pakai trigger (bukan kolom balita_id tambahan) supaya tetap 3NF.
-- Backend tetap mengecek di dalam transaksi agar pesan errornya ramah.
-- =====================================================================
DELIMITER //
CREATE TRIGGER trg_detail_imunisasi_bi
BEFORE INSERT ON detail_imunisasi
FOR EACH ROW
BEGIN
  IF EXISTS (
    SELECT 1 FROM detail_imunisasi di
      JOIN kunjungan k ON k.id = di.kunjungan_id
     WHERE k.balita_id = (SELECT balita_id FROM kunjungan WHERE id = NEW.kunjungan_id)
       AND di.jenis_imunisasi_id = NEW.jenis_imunisasi_id
  ) THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Balita sudah pernah menerima jenis imunisasi ini';
  END IF;
END//

CREATE TRIGGER trg_detail_imunisasi_bu
BEFORE UPDATE ON detail_imunisasi
FOR EACH ROW
BEGIN
  IF EXISTS (
    SELECT 1 FROM detail_imunisasi di
      JOIN kunjungan k ON k.id = di.kunjungan_id
     WHERE k.balita_id = (SELECT balita_id FROM kunjungan WHERE id = NEW.kunjungan_id)
       AND di.jenis_imunisasi_id = NEW.jenis_imunisasi_id
       AND di.id <> NEW.id
  ) THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Balita sudah pernah menerima jenis imunisasi ini';
  END IF;
END//
DELIMITER ;

-- =====================================================================
-- DATA AWAL
-- =====================================================================
-- Akun kader awal: username "kader", password "kader123" (hash bcrypt).
-- Segera ganti password setelah login pertama.
INSERT INTO pengguna (username, password_hash, role, nama) VALUES
('kader', '$2a$10$rxWP0LOTKXLOzTv2pvZD7ubuK0LHUEicapifopBZvMoX.3148yxe2', 'kader', 'Kader Posyandu');

-- Jenis imunisasi rutin anak 0-18 bulan, mengikuti jadwal program Kemenkes
-- (Kepmenkes HK.01.07/MENKES/1098/2024 dan situs resmi kemkes.go.id).
-- Verifikasi ke kader/puskesmas setempat: ketersediaan IPV2 dan rotavirus
-- bertahap per daerah, dan jadwal bisa direvisi Kemenkes.
INSERT INTO jenis_imunisasi (nama_vaksin, usia_minimal_bulan, keterangan) VALUES
('Hepatitis B-0 (HB-0)',   0, 'Dalam 24 jam setelah lahir'),
('BCG',                    0, 'Usia kurang dari 1 bulan'),
('Polio tetes 1 (OPV1)',   0, 'Usia kurang dari 1 bulan'),
('DPT-HB-Hib 1',           2, NULL),
('Polio tetes 2 (OPV2)',   2, NULL),
('PCV 1',                  2, 'Pneumokokus'),
('Rotavirus 1 (RV1)',      2, NULL),
('DPT-HB-Hib 2',           3, NULL),
('Polio tetes 3 (OPV3)',   3, NULL),
('PCV 2',                  3, 'Pneumokokus'),
('Rotavirus 2 (RV2)',      3, NULL),
('DPT-HB-Hib 3',           4, NULL),
('Polio tetes 4 (OPV4)',   4, NULL),
('Polio suntik 1 (IPV1)',  4, NULL),
('Rotavirus 3 (RV3)',      4, NULL),
('Polio suntik 2 (IPV2)',  9, 'Diberikan bersamaan dengan MR; bertahap per daerah'),
('Campak-Rubela (MR)',     9, NULL),
('PCV 3',                 12, 'Pneumokokus lanjutan'),
('DPT-HB-Hib lanjutan',   18, 'Booster'),
('Campak-Rubela lanjutan',18, 'Booster');
