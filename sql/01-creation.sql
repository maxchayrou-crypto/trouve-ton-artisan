CREATE DATABASE IF NOT EXISTS trouve_ton_artisan
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE trouve_ton_artisan;

CREATE TABLE IF NOT EXISTS categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS specialites (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    categorie_id INT UNSIGNED NOT NULL,
    UNIQUE (categorie_id, nom),
    FOREIGN KEY (categorie_id) REFERENCES categories(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS artisans (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(150) NOT NULL,
    note DECIMAL(2, 1) NOT NULL CHECK (note BETWEEN 0 AND 5),
    ville VARCHAR(120) NOT NULL,
    a_propos TEXT NOT NULL,
    email VARCHAR(254) NOT NULL,
    site_web VARCHAR(500),
    artisan_du_mois BOOLEAN NOT NULL DEFAULT FALSE,
    specialite_id INT UNSIGNED NOT NULL,
    FOREIGN KEY (specialite_id) REFERENCES specialites(id)
) ENGINE=InnoDB;