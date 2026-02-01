# 🚀 Guia Rápido de Instalação

## Passo 1: Banco de Dados

```bash
# Acessar MySQL
mysql -u root -p

# Executar o script (dentro do MySQL)
source backend/database/schema.sql
# OU
USE crud_clientes;
# Depois copie e cole o conteúdo do arquivo schema.sql
```

## Passo 2: Backend

```bash
cd backend
npm install
cp .env.example .env
# Edite o .env com suas credenciais do MySQL
npm start
```

Backend rodando em: http://localhost:3001

## Passo 3: Frontend

```bash
# Em outro terminal
cd frontend
npm install
npm start
```

Frontend rodando em: http://localhost:3000

## 🎉 Pronto!

Acesse http://localhost:3000 e comece a usar o sistema!

## ⚙️ Configuração Mínima do .env (backend)

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=crud_clientes
PORT=3001
```

## 🔍 Verificar se está funcionando

1. Backend: Acesse http://localhost:3001 - Deve retornar `{"message":"API CRUD Clientes - Funcionando!"}`
2. Frontend: Acesse http://localhost:3000 - Deve abrir a interface do sistema

## ❓ Problemas Comuns

**Erro de conexão com banco:**
- Verifique se o MySQL está rodando
- Confira as credenciais no arquivo .env
- Certifique-se que o banco 'crud_clientes' foi criado

**Porta 3001 ou 3000 em uso:**
- Altere a porta no .env (backend) ou no package.json (frontend)

**Erro ao instalar dependências:**
- Use Node.js 14 ou superior: `node --version`
- Limpe o cache: `npm cache clean --force`
