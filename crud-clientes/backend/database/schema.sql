-- Criação do banco de dados
CREATE DATABASE IF NOT EXISTS crud_clientes CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE crud_clientes;

-- Criação da tabela de clientes
CREATE TABLE IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  data_nascimento DATE NOT NULL,
  profissao ENUM('Programador', 'Consultor de Vendas', 'SDR', 'Suporte ao Cliente') NOT NULL,
  observacoes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Índice para melhorar a busca por email
CREATE INDEX idx_email ON clientes(email);

-- Índice para melhorar a busca por nome
CREATE INDEX idx_nome ON clientes(nome);
