CREATE DATABASE IF NOT EXISTS new_laboral
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE new_laboral;

CREATE TABLE usuarios (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  nombre         VARCHAR(100) NOT NULL,
  apellido       VARCHAR(100) NOT NULL,
  correo         VARCHAR(150) NOT NULL UNIQUE,
  password       VARCHAR(255) NOT NULL,
  rol            ENUM('admin','usuario') NOT NULL DEFAULT 'usuario',
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE entrevistas (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  candidato      VARCHAR(150) NOT NULL,
  correo         VARCHAR(150) NOT NULL,
  tema           VARCHAR(150) NOT NULL,
  estado         VARCHAR(20)  NOT NULL DEFAULT 'Pendiente',
  puntaje        DECIMAL(4,2) NULL,
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_entrevistas_correo (correo)
);

CREATE TABLE preguntas (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  entrevista_id INT NOT NULL,
  numero        TINYINT NOT NULL,
  pregunta      TEXT NOT NULL,
  respuesta     TEXT NULL,
  puntaje       DECIMAL(4,2) NULL,
  correcta      TINYINT(1) NULL,
  fortalezas    TEXT NULL,
  debilidades   TEXT NULL,
  feedback      TEXT NULL,
  justificacion TEXT NULL,
  CONSTRAINT fk_preguntas_entrevista FOREIGN KEY (entrevista_id)
    REFERENCES entrevistas(id) ON DELETE CASCADE
);

-- Primer administrador: registrarse desde la app y luego ejecutar
-- UPDATE usuarios SET rol = 'admin' WHERE correo = 'correo_del_administrador@gmail.com';
