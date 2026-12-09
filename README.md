# Lista de Tarefas

Sistema web de gerenciamento de tarefas individuais, desenvolvido como trabalho acadêmico do curso Técnico em Informática Integrado ao Ensino Médio do IFPA — Campus Cametá.

## Integrantes

- Felipe Alfaia
- Igor Rocha Tocantins
- Maria Sofia Pinto
- Karollyne Alves
- Rick de Souza
- Isabelly Nabiça

## Acesso online

- [Aplicação web](https://felipealfaia.github.io/Lista-de-Tarefas/)
- [API REST](https://lista-tarefas-api-ru3e.onrender.com/api/tarefas) (requer autenticação)
- [Repositório](https://github.com/FelipeAlfaia/Lista-de-Tarefas)

Para utilizar o sistema, crie uma conta na tela de cadastro e entre com seu e-mail e senha. Cada usuário acessa apenas suas próprias tarefas. Não há credenciais pessoais publicadas neste documento.

## Funcionalidades

- Cadastro, login e logout de usuários.
- Criação, consulta, edição e exclusão de tarefas.
- Marcação de tarefas como concluídas ou pendentes.
- Filtros por categoria, prioridade e status.
- Ordenação por prazo e prioridade.
- Contadores de tarefas e atualização otimista da interface.
- Persistência em banco de dados e isolamento de tarefas por usuário.
- Interface responsiva e proteção de rotas.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Frontend | Angular, TypeScript, HTML, SCSS, RxJS, Angular Elements |
| Backend | Java 17, Spring Boot, Spring Web, Spring Data JPA, Spring Security, Bean Validation, Lombok |
| Banco de dados | PostgreSQL, Flyway |
| Autenticação | JWT e BCrypt |
| Build e publicação | Maven, npm, Docker, GitHub Actions |
| Hospedagem | GitHub Pages, Render, Neon |

## Arquitetura

```mermaid
flowchart TD
    U[Usuário] --> F[Angular - GitHub Pages]
    F <-->|HTTPS / JSON / JWT| B[Spring Boot - Render]
    B <-->|JPA / JDBC| D[(PostgreSQL - Neon)]
```

O frontend consome a API REST por HTTP. O backend valida os tokens JWT, aplica as regras de negócio e consulta o banco de dados. O identificador do usuário autenticado é utilizado para restringir as operações sobre tarefas.

## Estrutura do repositório

```text
Lista-de-Tarefas/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── backend/
│   ├── src/main/java/br/edu/ifpa/listaapi/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── model/
│   │   ├── repository/
│   │   └── service/
│   ├── src/main/resources/
│   │   ├── db/migration/
│   │   └── application.properties
│   ├── Dockerfile
│   └── pom.xml
├── frontend/
│   ├── src/app/
│   ├── src/environments/
│   ├── angular.json
│   └── package.json
└── README.md
```

## Entidades

### Usuario

| Campo | Tipo | Descrição |
| --- | --- | --- |
| id | Long | Chave primária |
| nome | String | Nome do usuário |
| email | String | E-mail único |
| senhaHash | String | Hash BCrypt da senha |

### Tarefa

| Campo | Tipo | Descrição |
| --- | --- | --- |
| id | Long | Chave primária |
| title | String | Título |
| description | String | Descrição |
| category | String | Categoria |
| priority | String | baixa, media ou alta |
| dueDate | LocalDate | Prazo |
| completed | Boolean | Status de conclusão |
| usuario | Usuario | Proprietário da tarefa |

```mermaid
erDiagram
    USUARIO ||--o{ TAREFA : possui
    USUARIO {
        bigint id PK
        string nome
        string email UK
        string senha_hash
    }
    TAREFA {
        bigint id PK
        string title
        string description
        string category
        string priority
        date due_date
        boolean completed
        bigint usuario_id FK
    }
```

A tabela `tarefa_arquivada` preserva os registros anteriores à implantação do isolamento por usuário. Ela não é disponibilizada pela API.

## Endpoints da API

| Método | Endpoint | Função | Autenticação |
| --- | --- | --- | --- |
| POST | `/api/auth/cadastro` | Cadastrar usuário | Não |
| POST | `/api/auth/login` | Autenticar usuário | Não |
| GET | `/api/tarefas` | Listar tarefas próprias | JWT |
| GET | `/api/tarefas/{id}` | Consultar tarefa própria | JWT |
| POST | `/api/tarefas` | Criar tarefa | JWT |
| PUT | `/api/tarefas/{id}` | Atualizar tarefa | JWT |
| DELETE | `/api/tarefas/{id}` | Excluir tarefa | JWT |

### Cadastro

```json
{
  "nome": "Usuario Exemplo",
  "email": "usuario@example.com",
  "senha": "SenhaExemplo123"
}
```

Envie o JSON para `POST /api/auth/cadastro`. Utilize um e-mail ainda não cadastrado. Os valores acima são ilustrativos, não credenciais de uma conta existente.

### Login

```json
{
  "email": "usuario@example.com",
  "senha": "SenhaExemplo123"
}
```

Envie para `POST /api/auth/login`. A resposta inclui o token de acesso. Nas requisições protegidas, utilize:

```http
Authorization: Bearer SEU_TOKEN
Content-Type: application/json
```

### Exemplo de tarefa

```json
{
  "title": "Preparar apresentação",
  "description": "Revisar o projeto",
  "category": "Estudos",
  "priority": "alta",
  "dueDate": "2026-12-17",
  "completed": false
}
```

Envie para `POST /api/tarefas` com o token do usuário autenticado.

## Segurança

- Senhas armazenadas como hashes BCrypt, não em texto puro.
- Tokens JWT assinados com HS256 e validade de duas horas.
- API protegida pelo Spring Security, com autenticação sem estado.
- Interceptor Angular para envio do token e guard para proteção de rotas.
- Consultas, alterações e exclusões restritas ao proprietário da tarefa.
- Retorno HTTP 401 para acesso protegido sem autenticação válida e 404 para tarefas inexistentes ou pertencentes a outro usuário.
- Credenciais do banco e chave JWT fornecidas por variáveis de ambiente.

## Execução local

### Pré-requisitos

- Git
- JDK 17
- Node.js 22 em versão compatível com o Angular do projeto e npm
- PostgreSQL
- Maven Wrapper (incluído no backend)

### 1. Clonar o projeto

```bash
git clone https://github.com/FelipeAlfaia/Lista-de-Tarefas.git
cd Lista-de-Tarefas
```

### 2. Preparar o banco de dados

Crie um banco PostgreSQL vazio chamado `lista_tarefas`, utilizando pgAdmin ou SQL:

```sql
CREATE DATABASE lista_tarefas;
```

As tabelas serão criadas pelas migrações Flyway na inicialização do backend.

### 3. Configurar e iniciar o backend

Em um terminal PowerShell na raiz do projeto:

```powershell
cd backend
$env:DB_URL = 'jdbc:postgresql://localhost:5432/lista_tarefas'
$env:DB_USERNAME = 'postgres'
$env:DB_PASSWORD = 'SUBSTITUA_PELA_SENHA_LOCAL'
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
$rng.Dispose()
.\mvnw.cmd spring-boot:run
```

Substitua o usuário e a senha pelos dados do seu PostgreSQL. Mantenha o terminal aberto. A API local utiliza a porta 8080 por padrão.

| Variável | Finalidade |
| --- | --- |
| DB_URL | URL JDBC do PostgreSQL |
| DB_USERNAME | Usuário do banco |
| DB_PASSWORD | Senha do banco |
| JWT_SECRET | Chave secreta Base64 de pelo menos 32 bytes decodificados |
| PORT | Porta HTTP (opcional; padrão 8080) |

Não envie valores secretos ao GitHub. A chave gerada acima é temporária para execução local; gerar outra chave invalida tokens assinados pela anterior.

### 4. Iniciar o frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend
npm ci
npm start
```

Acesse `http://localhost:4200`. O ambiente de desenvolvimento utiliza a API local; o build de produção utiliza a API hospedada no Render.

### 5. Criar uma conta

Na tela de cadastro, informe nome, e-mail e senha com pelo menos oito caracteres. Após o cadastro, utilize o painel para criar suas tarefas.

## Migrações Flyway

| Versão | Finalidade |
| --- | --- |
| V1 | Criação da tabela de tarefas |
| V2 | Inserção de três tarefas de exemplo |
| V3 | Criação da tabela de usuários e relacionamento com tarefas |
| V4 | Arquivamento das tarefas sem proprietário e obrigatoriedade do vínculo com usuário |

As tarefas de exemplo originais são preservadas na tabela de arquivamento após a V4. Novas contas começam sem tarefas. Os exemplos visíveis podem ser cadastrados pela interface.

## Publicação

O GitHub Actions compila e publica o frontend no GitHub Pages a partir da branch `main`. O backend utiliza Docker no Render, com publicação a partir da branch `deploy`. O PostgreSQL está hospedado no Neon.

## Validação e limitações

Durante o desenvolvimento, foram realizados testes locais e online de cadastro, login, CRUD, filtros, ordenação, persistência, isolamento entre contas e responsividade. Foram aprovados 34 itens de validação pelo navegador, conforme os testes manuais da equipe.

O serviço gratuito do Render pode apresentar demora na primeira requisição após inatividade. Os testes realizados não constituem uma auditoria completa de segurança. A aplicação não possui verificação de e-mail, revogação imediata de tokens ou limitação específica de tentativas de login.

## Contexto acadêmico

IFPA — Campus Cametá | Técnico em Informática Integrado ao Ensino Médio | 3º ano.
