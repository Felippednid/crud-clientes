const pool = require('../config/database');

class Cliente {
  // Buscar todos os clientes
  static async findAll() {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM clientes ORDER BY created_at DESC'
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Buscar cliente por ID
  static async findById(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM clientes WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Buscar cliente por email
  static async findByEmail(email) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM clientes WHERE email = ?',
        [email]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Criar novo cliente
  static async create(clienteData) {
    try {
      const { nome, email, data_nascimento, profissao, observacoes } = clienteData;
      
      const [result] = await pool.query(
        'INSERT INTO clientes (nome, email, data_nascimento, profissao, observacoes) VALUES (?, ?, ?, ?, ?)',
        [nome, email, data_nascimento, profissao, observacoes || null]
      );
      
      return await this.findById(result.insertId);
    } catch (error) {
      throw error;
    }
  }

  // Atualizar cliente
  static async update(id, clienteData) {
    try {
      const { nome, email, data_nascimento, profissao, observacoes } = clienteData;
      
      await pool.query(
        'UPDATE clientes SET nome = ?, email = ?, data_nascimento = ?, profissao = ?, observacoes = ? WHERE id = ?',
        [nome, email, data_nascimento, profissao, observacoes || null, id]
      );
      
      return await this.findById(id);
    } catch (error) {
      throw error;
    }
  }

  // Deletar cliente
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'DELETE FROM clientes WHERE id = ?',
        [id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Verificar se email já existe (excluindo o próprio cliente na edição)
  static async emailExists(email, excludeId = null) {
    try {
      let query = 'SELECT id FROM clientes WHERE email = ?';
      const params = [email];
      
      if (excludeId) {
        query += ' AND id != ?';
        params.push(excludeId);
      }
      
      const [rows] = await pool.query(query, params);
      return rows.length > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Cliente;
