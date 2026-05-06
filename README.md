# Taskify - Plataforma de Gerenciamento de Tarefas

Projeto Node.js criado do zero seguindo o modelo da Aula 01 de TDD, com Express, EJS, Sequelize, MySQL e Vitest.

## Visão Geral

O Taskify é uma plataforma onde usuários podem criar, organizar e acompanhar tarefas pessoais ou em grupo.

## Tecnologias

- Node.js
- Express
- EJS
- Sequelize
- MySQL/MariaDB
- Vitest
- Supertest
- Nodemon

## Como rodar

```bash
npm install
copy .env.example .env
npm test
npm run dev
```

Crie o banco antes de rodar o servidor:

```sql
CREATE DATABASE taskify_db_tdd;
```

## Scripts

```bash
npm run dev
npm test
npm run test:run
npm run test:coverage
npm run db:test
```

## Estrutura principal

```text
src/
  config/
  middlewares/
  models/
  modules/
  routes/
  views/
  app.js
  server.js
test/
vitest.config.js
```

## Módulos e Regras de Negócio

### 1. Módulo de Usuário
Responsável por cadastro, perfil e controle de usuários.

Regras:
- O usuário deve informar nome, e-mail e senha.
- O e-mail deve ser válido e único.
- A senha deve ter no mínimo 6 caracteres.
- A senha deve ser criptografada antes de salvar.
- O usuário pode ter perfil comum ou administrador.
- Usuários inativos não devem acessar a plataforma.

### 2. Módulo de Autenticação
Responsável por login, logout e sessão.

Regras:
- O login deve exigir e-mail e senha.
- Senha incorreta deve impedir acesso.
- Usuários inexistentes não podem autenticar.
- Após login válido, o sistema deve criar sessão.
- Rotas protegidas exigem usuário autenticado.
- Rotas administrativas exigem perfil administrador.

### 3. Módulo de Tarefas
Responsável por criação, edição, conclusão e acompanhamento de tarefas.

Regras:
- Toda tarefa deve ter título.
- Toda tarefa deve estar vinculada a uma categoria.
- Uma tarefa pode ter descrição, prioridade e prazo.
- Uma tarefa pode estar pendente, em andamento ou concluída.
- Ao concluir uma tarefa, o sistema deve registrar status de concluída.
- Tarefas atrasadas podem ser identificadas pelo prazo.
- Somente o dono, editor ou administrador pode alterar uma tarefa.

### 4. Módulo de Categorias
Responsável por organizar tarefas por tipo.

Regras:
- Toda categoria deve ter nome.
- O nome da categoria deve ser único.
- Categorias podem ser pessoais, trabalho, estudos ou outras.
- Apenas administradores podem gerenciar categorias globais.
- Categorias inativas não devem aparecer nas listagens principais.

### 5. Módulo de Favoritos
Responsável por tarefas frequentes ou importantes.

Regras:
- Apenas usuários logados podem favoritar tarefas.
- Uma tarefa só pode ser favoritada uma vez pelo mesmo usuário.
- O usuário pode remover uma tarefa dos favoritos.
- A lista de favoritos é individual por usuário.

### 6. Módulo de Comentários
Responsável pela comunicação em tarefas colaborativas.

Regras:
- Apenas usuários logados podem comentar.
- Comentários devem estar vinculados a uma tarefa e a um usuário.
- Comentários não podem estar vazios.
- O autor pode excluir seu próprio comentário.
- Administradores podem excluir comentários inadequados.

### 7. Módulo de Colaboração
Responsável por tarefas em grupo e membros participantes.

Regras:
- Uma tarefa pode ter vários participantes.
- Participantes podem ter permissões de visualizador, editor ou dono.
- Apenas dono ou administrador pode convidar novos membros.
- Usuários com permissão de visualizador não podem editar a tarefa.
- Usuários com permissão de editor podem atualizar conteúdo da tarefa.

### 8. Módulo de Permissões
Responsável por validar ações de usuários.

Regras:
- Administradores podem acessar todos os recursos.
- Donos podem editar e excluir suas próprias tarefas.
- Editores podem editar tarefas compartilhadas.
- Visualizadores podem apenas consultar tarefas.
- Usuários não autenticados não podem acessar recursos privados.

### 9. Módulo de Dashboard Administrativo
Responsável por estatísticas e controle do sistema.

Regras:
- Apenas administradores podem acessar o dashboard.
- O dashboard deve mostrar total de usuários.
- O dashboard deve mostrar total de tarefas.
- O dashboard deve mostrar tarefas pendentes e concluídas.
- O dashboard deve mostrar total de categorias.

### 10. Módulo de Busca e Exploração
Responsável por localizar tarefas por título, categoria ou status.

Regras:
- Usuários podem buscar tarefas por título.
- Usuários podem filtrar tarefas por categoria.
- Usuários podem filtrar tarefas por status.
- A busca deve retornar apenas tarefas acessíveis ao usuário.

## Testes

O projeto usa Vitest e segue a ideia de testes próximos ao módulo testado:

```text
src/modules/user/__tests__/
src/modules/task/__tests__/
src/modules/category/__tests__/
```

Para rodar:

```bash
npm test
```
# taskify-tdd-sequelize-modulos
