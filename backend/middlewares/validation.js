const Cliente = require('../models/Cliente');

// Validar formato de email
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validar data de nascimento
const isValidBirthDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  
  // Verificar se a data é válida
  if (isNaN(date.getTime())) {
    return false;
  }
  
  // Verificar se a data é anterior a hoje
  return date < today;
};

// Validar profissão
const isValidProfissao = (profissao) => {
  const profissoesValidas = ['Programador', 'Consultor de Vendas', 'SDR', 'Suporte ao Cliente'];
  return profissoesValidas.includes(profissao);
};

// Middleware de validação para criar cliente
const validateCreateCliente = async (req, res, next) => {
  const { nome, email, data_nascimento, profissao } = req.body;
  const errors = [];

  // Validar nome
  if (!nome || nome.trim() === '') {
    errors.push('Nome é obrigatório');
  }

  // Validar email
  if (!email || email.trim() === '') {
    errors.push('Email é obrigatório');
  } else if (!isValidEmail(email)) {
    errors.push('Email inválido');
  } else {
    // Verificar se email já existe
    const emailExists = await Cliente.emailExists(email);
    if (emailExists) {
      errors.push('Email já cadastrado');
    }
  }

  // Validar data de nascimento
  if (!data_nascimento) {
    errors.push('Data de nascimento é obrigatória');
  } else if (!isValidBirthDate(data_nascimento)) {
    errors.push('Data de nascimento inválida ou não é anterior à data de hoje');
  }

  // Validar profissão
  if (!profissao) {
    errors.push('Profissão é obrigatória');
  } else if (!isValidProfissao(profissao)) {
    errors.push('Profissão inválida');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

// Middleware de validação para atualizar cliente
const validateUpdateCliente = async (req, res, next) => {
  const { id } = req.params;
  const { nome, email, data_nascimento, profissao } = req.body;
  const errors = [];

  // Validar nome
  if (!nome || nome.trim() === '') {
    errors.push('Nome é obrigatório');
  }

  // Validar email
  if (!email || email.trim() === '') {
    errors.push('Email é obrigatório');
  } else if (!isValidEmail(email)) {
    errors.push('Email inválido');
  } else {
    // Verificar se email já existe (excluindo o próprio cliente)
    const emailExists = await Cliente.emailExists(email, id);
    if (emailExists) {
      errors.push('Email já cadastrado para outro cliente');
    }
  }

  // Validar data de nascimento
  if (!data_nascimento) {
    errors.push('Data de nascimento é obrigatória');
  } else if (!isValidBirthDate(data_nascimento)) {
    errors.push('Data de nascimento inválida ou não é anterior à data de hoje');
  }

  // Validar profissão
  if (!profissao) {
    errors.push('Profissão é obrigatória');
  } else if (!isValidProfissao(profissao)) {
    errors.push('Profissão inválida');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

module.exports = {
  validateCreateCliente,
  validateUpdateCliente
};
