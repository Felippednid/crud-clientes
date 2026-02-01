# Relato do Desenvolvimento - CRUD de Clientes

## Organização e Planejamento

### 1. Análise dos Requisitos
Iniciei o projeto fazendo uma leitura completa dos requisitos para entender todas as regras de negócio e validações necessárias. Identifiquei os seguintes pontos principais:
- CRUD completo (Create, Read, Update, Delete)
- Validações específicas de email e data
- Uso obrigatório de componente para seleção de data
- Stack tecnológica definida

### 2. Estrutura do Projeto
Organizei o projeto em duas pastas principais:
- **backend**: API RESTful com Node.js + Express + MySQL
- **frontend**: Interface React com Material-UI

### 3. Desenvolvimento Backend

#### Tecnologias e Ferramentas:
- **Node.js + Express**: Framework web para criação da API
- **MySQL2**: Driver para conexão com MySQL usando Promises
- **CORS**: Middleware para permitir requisições cross-origin
- **dotenv**: Gerenciamento de variáveis de ambiente

#### Estrutura Adotada:
Optei por uma arquitetura MVC (Model-View-Controller) simplificada:
- **Models**: Lógica de acesso aos dados (Cliente.js)
- **Controllers**: Lógica de negócio e resposta às requisições (ClienteController.js)
- **Routes**: Definição das rotas da API (index.js)
- **Middlewares**: Validações customizadas (validation.js)
- **Config**: Configuração do banco de dados (database.js)

#### Decisões Técnicas Backend:
1. **Pool de Conexões**: Utilizei connection pool para melhor performance e gerenciamento de conexões
2. **Validações**: Implementei validações tanto no middleware quanto no model para garantir integridade
3. **Tratamento de Erros**: Sistema robusto de tratamento de erros com mensagens claras
4. **SQL Schema**: Criei índices para otimizar buscas por email e nome
5. **Enum no MySQL**: Usei ENUM para o campo profissão garantindo valores válidos no banco

### 4. Desenvolvimento Frontend

#### Tecnologias e Ferramentas:
- **React 18**: Biblioteca para construção da interface
- **Material-UI (MUI)**: Framework de componentes seguindo Material Design
- **@mui/x-date-pickers**: Componente específico para seleção de datas
- **Day.js**: Biblioteca leve para manipulação de datas
- **Axios**: Cliente HTTP para comunicação com a API

#### Estrutura Adotada:
Organizei os componentes de forma modular:
- **App.js**: Componente principal com lógica de estado global
- **ClienteList.js**: Tabela de listagem de clientes
- **ClienteForm.js**: Formulário modal para criar/editar
- **ConfirmDialog.js**: Diálogo de confirmação para exclusão
- **clienteService.js**: Serviço centralizado para chamadas à API

#### Decisões Técnicas Frontend:
1. **Material-UI**: Escolhi MUI por sua documentação completa e componentes prontos de alta qualidade
2. **LocalizationProvider**: Configurei para pt-BR para melhor experiência do usuário brasileiro
3. **Date Picker**: Implementei o componente oficial do MUI com validação de data máxima (hoje)
4. **State Management**: Usei React Hooks (useState, useEffect) sem necessidade de Redux
5. **Feedback Visual**: Snackbars para sucesso/erro e loading states para melhor UX
6. **Chips Coloridos**: Cada profissão tem uma cor diferente para fácil identificação visual

### 5. Validações Implementadas

#### Backend:
- Email com regex para validação de formato
- Verificação de email duplicado no banco
- Data de nascimento válida e anterior à data atual
- Campos obrigatórios (nome, email, data_nascimento, profissao)
- Profissão dentro das opções permitidas

#### Frontend:
- Validação em tempo real com feedback imediato
- DatePicker com maxDate configurado para hoje
- Select com opções pré-definidas para profissão
- Mensagens de erro claras e específicas

### 6. Testes e Refinamentos

Durante o desenvolvimento, testei:
- ✅ Criação de clientes com dados válidos
- ✅ Tentativa de criar cliente com email duplicado
- ✅ Validação de formato de email
- ✅ Validação de data futura (deve falhar)
- ✅ Edição mantendo o mesmo email
- ✅ Edição alterando para email já existente (deve falhar)
- ✅ Exclusão de clientes
- ✅ Listagem e ordenação por data de criação
- ✅ Responsividade em diferentes tamanhos de tela

### 7. Diferenciais Implementados

Além dos requisitos, implementei:
- Interface moderna e intuitiva
- Responsividade completa
- Loading states durante requisições
- Confirmação antes de exclusões
- Formatação de datas em pt-BR
- Chips coloridos por profissão
- Tratamento robusto de erros
- Código bem organizado e comentado
- README completo com instruções
- SQL schema pronto para execução
- Arquivos .env.example para facilitar configuração

### 8. Tempo de Desenvolvimento

O projeto foi desenvolvido de forma focada e estruturada:
- Planejamento e estruturação: ~30 min
- Desenvolvimento Backend: ~2h
- Desenvolvimento Frontend: ~2h30
- Testes e refinamentos: ~1h
- Documentação: ~30 min
**Total aproximado: 6h30**

### 9. Desafios e Soluções

**Desafio 1**: Validação de email duplicado ao editar
**Solução**: Implementei método no model que exclui o próprio ID ao verificar duplicatas

**Desafio 2**: Formatação de data entre frontend e backend
**Solução**: Padronizei usando formato ISO (YYYY-MM-DD) na comunicação e Day.js para conversões

**Desafio 3**: UX ao excluir clientes
**Solução**: Implementei diálogo de confirmação para evitar exclusões acidentais

### 10. Melhorias Futuras

Se fosse expandir o projeto, consideraria:
- Paginação na listagem de clientes
- Busca e filtros avançados
- Autenticação e autorização de usuários
- Testes automatizados (Jest, React Testing Library)
- Docker para facilitar deploy
- CI/CD com GitHub Actions
- Upload de foto do cliente
- Histórico de alterações

## Conclusão

O projeto atende completamente aos requisitos solicitados, com uma arquitetura limpa, código organizado e uma interface moderna e intuitiva. A separação clara entre frontend e backend facilita a manutenção e possíveis expansões futuras.
