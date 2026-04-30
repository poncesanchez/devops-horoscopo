SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;
SET CHARACTER SET utf8mb4;

-- Base creada por variables MYSQL_DATABASE del contenedor
ALTER DATABASE astro CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE astro;

CREATE TABLE IF NOT EXISTS zodiac_signs (
  id VARCHAR(32) NOT NULL PRIMARY KEY,
  nombre VARCHAR(64) NOT NULL,
  simbolo VARCHAR(16) NOT NULL,
  elemento ENUM('Fuego', 'Tierra', 'Aire', 'Agua') NOT NULL,
  modalidad ENUM('Cardinal', 'Fijo', 'Mutable') NOT NULL,
  planeta_regente VARCHAR(96) NOT NULL,
  fechas VARCHAR(96) NOT NULL,
  descripcion TEXT NOT NULL,
  rasgos_json JSON NOT NULL,
  orden TINYINT UNSIGNED NOT NULL DEFAULT 0,
  KEY idx_orden (orden)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
