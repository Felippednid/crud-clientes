const Cliente = require('../models/Cliente');

class ClienteController {
  // Listar todos os clientes
  static async index(req, res) {
    try {
      const clientes = await Cliente.findAll();
      res.json(clientes);
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
      res.status(500).json({ error: 'Erro ao buscar clientes' });
    }
  }

  // Buscar cliente por ID
  static async show(req, res) {
    try {
      const { id } = req.params;
      const cliente = await Cliente.findById(id);
      
      if (!cliente) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }
      
      res.json(cliente);
    } catch (error) {
      console.error('Erro ao buscar cliente:', error);
      res.status(500).json({ error: 'Erro ao buscar cliente' });
    }
  }

  // Criar novo cliente
  static async store(req, res) {
    try {
      const clienteData = req.body;
      const novoCliente = await Cliente.create(clienteData);
      
      res.status(201).json(novoCliente);
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: 'Email já cadastrado' });
      }
      
      res.status(500).json({ error: 'Erro ao criar cliente' });
    }
  }

  // Atualizar cliente
  static async update(req, res) {
    try {
      const { id } = req.params;
      const clienteData = req.body;
      
      const clienteExistente = await Cliente.findById(id);
      if (!clienteExistente) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }
      
      const clienteAtualizado = await Cliente.update(id, clienteData);
      res.json(clienteAtualizado);
    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
      
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: 'Email já cadastrado' });
      }
      
      res.status(500).json({ error: 'Erro ao atualizar cliente' });
    }
  }

  // Deletar cliente
  static async destroy(req, res) {
    try {
      const { id } = req.params;
      
      const clienteExistente = await Cliente.findById(id);
      if (!clienteExistente) {
        return res.status(404).json({ error: 'Cliente não encontrado' });
      }
      
      await Cliente.delete(id);
      res.status(204).send();
    } catch (error) {
      console.error('Erro ao deletar cliente:', error);
      res.status(500).json({ error: 'Erro ao deletar cliente' });
    }
  }
}

module.exports = ClienteController;
