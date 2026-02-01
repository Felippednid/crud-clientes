# CRUD de Clientes - Processo Seletivo

Sistema completo de gerenciamento de clientes (CRUD) desenvolvido para processo seletivo.

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** com Express
- **MySQL** para banco de dados
- **mysql2** para conexão com o banco
- **CORS** para comunicação entre front e backend
- **dotenv** para variáveis de ambiente

### Frontend
- **React** 18
- **Material-UI (MUI)** para interface
- **Axios** para requisições HTTP
- **Day.js** para manipulação de datas
- **@mui/x-date-pickers** para seletor de data

## 📋 Funcionalidades

- ✅ Cadastro de clientes
- ✅ Listagem de clientes
- ✅ Edição de clientes
- ✅ Exclusão de clientes
- ✅ Validação de email (formato e duplicidade)
- ✅ Validação de data de nascimento
- ✅ Seletor de data com componente visual
- ✅ Interface responsiva e moderna

## 📦 Estrutura do Projeto

```
crud-clientes/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── ClienteController.js
│   ├── database/
│   │   └── schema.sql
│   ├── middlewares/
│   │   └── validation.js
│   ├── models/
│   │   └── Cliente.js
│   ├── routes/
│   │   └── index.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── ClienteForm.js
    │   │   ├── ClienteList.js
    │   │   └── ConfirmDialog.js
    │   ├── services/
    │   │   └── clienteService.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── .env.example
    └── package.json
```

## 🔧 Instalação e Configuração

### 1. Configurar o Banco de Dados

```bash
# Acessar o MySQL
mysql -u root -p

# Executar o script de criação do banco
source backend/database/schema.sql
```

Ou copie e execute o conteúdo do arquivo `backend/database/schema.sql` no MySQL.

### 2. Configurar o Backend

```bash
# Navegar para a pasta do backend
cd backend

# Instalar dependências
npm install

# Copiar arquivo de configuração
cp .env.example .env

# Editar o arquivo .env com suas credenciais do MySQL
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=sua_senha
# DB_NAME=crud_clientes
# PORT=3001

# Iniciar o servidor
npm start
# Ou em modo desenvolvimento
npm run dev
```

O backend estará rodando em `http://localhost:3001`

### 3. Configurar o Frontend

```bash
# Em outro terminal, navegar para a pasta do frontend
cd frontend

# Instalar dependências
npm install

# Copiar arquivo de configuração (opcional)
cp .env.example .env

# Iniciar a aplicação
npm start
```

O frontend estará rodando em `http://localhost:3000`

## 🎯 Como Usar

1. Acesse `http://localhost:3000` no navegador
2. Clique em "Novo Cliente" para adicionar um cliente
3. Preencha todos os campos obrigatórios:
   - Nome
   - Email (será validado)
   - Data de Nascimento (use o seletor de data)
   - Profissão (selecione uma opção)
   - Observações (opcional)
4. Clique em "Salvar"
5. Use os ícones de editar (lápis) e excluir (lixeira) para gerenciar os clientes

## ✅ Validações Implementadas

- **Email**: Formato válido e sem duplicação
- **Data de Nascimento**: Deve ser válida e anterior à data atual
- **Campos Obrigatórios**: Nome, email, data de nascimento e profissão
- **Profissão**: Apenas valores pré-definidos (Programador, Consultor de Vendas, SDR, Suporte ao Cliente)

## 🎨 Interface

- Design moderno e limpo com Material-UI
- Tabela responsiva com informações organizadas
- Formulário modal para criar/editar
- Diálogo de confirmação para exclusão
- Feedback visual com snackbars
- Seletor de data intuitivo
- Chips coloridos para identificar profissões

## 🔌 Endpoints da API

- `GET /api/clientes` - Listar todos os clientes
- `GET /api/clientes/:id` - Buscar cliente por ID
- `POST /api/clientes` - Criar novo cliente
- `PUT /api/clientes/:id` - Atualizar cliente
- `DELETE /api/clientes/:id` - Excluir cliente

## 📝 Campos do Cliente

- **nome** (texto curto) - Obrigatório
- **email** (texto curto) - Obrigatório, validado e único
- **data_nascimento** (data) - Obrigatório, com seletor visual
- **profissao** (seleção) - Obrigatório, opções: Programador, Consultor de Vendas, SDR, Suporte ao Cliente
- **observacoes** (texto longo) - Opcional

## 🛠️ Requisitos do Sistema

- Node.js 14 ou superior
- MySQL 5.7 ou superior
- Navegador moderno (Chrome, Firefox, Edge, Safari)

## 📄 Licença

Este projeto foi desenvolvido como parte de um processo seletivo.
