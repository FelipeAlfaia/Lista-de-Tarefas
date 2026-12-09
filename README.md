
# TaskFlow — Sistema de Gerenciamento de Tarefas

Sistema web de gerenciamento de tarefas individuais, desenvolvido como trabalho acadêmico da disciplina de Programação Web do curso Técnico em Informática Integrado ao Ensino Médio do IFPA — Campus Cametá.

## Identificação acadêmica

| Informação | Descrição |
| --- | --- |
| Instituição | Instituto Federal do Pará — IFPA |
| Campus | Cametá |
| Curso | Técnico em Informática Integrado ao Ensino Médio |
| Turma | 3º ano |
| Disciplina | Programação Web |
| Professor | Me. Eliezer Miranda Coelho |
| Período | 4º bimestre — 2026 |

## Integrantes

- Felipe Alfaia
- Igor Rocha Tocantins
- Maria Sofia Pinto
- Karollyne Alves
- Rick de Souza
- Isabelly Nabiça

## Acesso ao sistema

- [Aplicação web](https://felipealfaia.github.io/Lista-de-Tarefas/)
- [API REST](https://lista-tarefas-api-ru3e.onrender.com/api/tarefas)
- [Repositório GitHub](https://github.com/FelipeAlfaia/Lista-de-Tarefas)

Para utilizar o sistema, acesse a aplicação web, crie uma conta e entre com seu e-mail e senha.

Cada usuário possui um ambiente individual de gerenciamento de tarefas.

O projeto também possui uma conta de demonstração com seis tarefas previamente cadastradas. Suas credenciais são mantidas pela equipe e disponibilizadas durante a apresentação acadêmica.

## Sobre o projeto

O TaskFlow foi desenvolvido com o objetivo de oferecer uma plataforma de organização pessoal que permita cadastrar, acompanhar, editar e concluir tarefas.

A aplicação utiliza uma arquitetura full-stack, integrando um frontend Angular a uma API REST desenvolvida com Spring Boot e um banco de dados PostgreSQL.

O sistema possui autenticação individual, persistência de dados, controle de acesso, gerenciamento de perfil e uma interface responsiva.

## Funcionalidades

### Autenticação

- Cadastro de usuários.
- Login com e-mail e senha.
- Autenticação por tokens JWT.
- Logout.
- Proteção de rotas.
- Validação de formulários.
- Controle de expiração da sessão.

### Gerenciamento de tarefas

- Cadastro de tarefas.
- Consulta de tarefas.
- Edição de tarefas.
- Exclusão de tarefas.
- Marcação como concluída ou pendente.
- Definição de categoria.
- Definição de prioridade.
- Definição de prazo.
- Identificação de tarefas atrasadas.
- Filtros por categoria, prioridade e status.
- Ordenação por prazo, prioridade e tarefas recentes.
- Atualização otimista da interface.
- Persistência no banco de dados.

### Painel de acompanhamento

- Contador de tarefas cadastradas.
- Contador de tarefas pendentes.
- Contador de tarefas concluídas.
- Indicador percentual de progresso.
- Atualização dinâmica dos indicadores.
- Estados de carregamento e lista vazia.

### Gerenciamento de perfil

- Consulta das informações pessoais.
- Alteração de nome.
- Alteração de e-mail.
- Alteração de senha.
- Validação da senha atual.
- Prevenção de e-mails duplicados.
- Atualização das informações da sessão.

### Interface

- Design responsivo.
- Componentes reutilizáveis.
- Ícones do Bootstrap Icons.
- Seletor personalizado de datas.
- Formulários com validação.
- Feedback visual de operações.
- Identidade visual TaskFlow.

## Tecnologias utilizadas

| Camada | Tecnologia |
| --- | --- |
| Frontend | Angular 22.3.2 |
| Linguagem frontend | TypeScript |
| Estrutura visual | HTML e SCSS |
| Reatividade | RxJS e Angular Signals |
| Componentização | Angular Standalone Components e Angular Elements |
| Ícones | Bootstrap Icons |
| Backend | Spring Boot 4.2.0 |
| Linguagem backend | Java 17 |
| API REST | Spring Web MVC |
| Persistência | Spring Data JPA e Hibernate |
| Segurança | Spring Security |
| Autenticação | JWT |
| Proteção de senhas | BCrypt |
| Validação | Jakarta Bean Validation |
| Produtividade | Lombok |
| Banco de dados | PostgreSQL |
| Migrações | Flyway |
| Build backend | Maven |
| Build frontend | npm e Angular CLI |
| Containerização | Docker |
| Versionamento | Git e GitHub |
| Automação | GitHub Actions |
| Hospedagem frontend | GitHub Pages |
| Hospedagem backend | Render |
| Hospedagem do banco | Neon |

## Arquitetura do sistema

```mermaid
flowchart TD
    U[Usuário] --> F[Angular - GitHub Pages]
    F <-->|HTTPS / JSON / JWT| B[Spring Boot - Render]
    B <-->|Spring Data JPA / JDBC| D[(PostgreSQL - Neon)]
```

O frontend é responsável pela interface, navegação, formulários e comunicação com a API.

O backend é responsável pela autenticação, autorização, validação dos dados, regras de negócio e persistência.

O PostgreSQL é responsável pelo armazenamento permanente das informações.

## Arquitetura do backend

```mermaid
flowchart TD
    A[Requisição HTTP] --> B[Spring Security]
    B --> C[Controller]
    C --> D[Service]
    D --> E[Repository]
    E --> F[(PostgreSQL)]
```

### Controller

Recebe as requisições HTTP e encaminha as operações para a camada de serviço.

### Service

Implementa as regras de negócio, validações e verificações de propriedade dos registros.

### Repository

Realiza as operações de persistência utilizando Spring Data JPA.

### Model

Representa as entidades relacionadas às tabelas do banco de dados.

### DTO

Define os dados recebidos e retornados em operações específicas da API, evitando a exposição de informações sensíveis.

### Config

Centraliza as configurações de segurança, autenticação JWT, BCrypt e CORS.

## Estrutura do repositório

```text
Lista-de-Tarefas/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/br/edu/ifpa/listaapi/
│   │       │   ├── config/
│   │       │   ├── controller/
│   │       │   ├── dto/
│   │       │   ├── model/
│   │       │   ├── repository/
│   │       │   └── service/
│   │       └── resources/
│   │           ├── db/migration/
│   │           └── application.properties
│   ├── Dockerfile
│   ├── pom.xml
│   └── mvnw.cmd
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   └── environments/
│   ├── angular.json
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

## Modelagem do banco de dados

### Entidade Usuario

| Campo | Tipo Java | Descrição |
| --- | --- | --- |
| id | Long | Identificador único |
| nome | String | Nome do usuário |
| email | String | E-mail único |
| senhaHash | String | Hash BCrypt da senha |

### Entidade Tarefa

| Campo | Tipo Java | Descrição |
| --- | --- | --- |
| id | Long | Identificador único |
| title | String | Título da tarefa |
| description | String | Descrição da tarefa |
| category | String | Categoria |
| priority | String | Prioridade |
| dueDate | LocalDate | Prazo |
| completed | Boolean | Status de conclusão |
| usuario | Usuario | Proprietário da tarefa |

### Relacionamento entre entidades

```mermaid
erDiagram
    USUARIO ||--o{ TAREFA : possui

    USUARIO {
        bigint id PK
        varchar nome
        varchar email UK
        varchar senha_hash
    }

    TAREFA {
        bigint id PK
        varchar title
        text description
        varchar category
        varchar priority
        date due_date
        boolean completed
        bigint usuario_id FK
    }
```

O relacionamento entre Usuario e Tarefa é de um para muitos.

Um usuário pode possuir diversas tarefas, enquanto cada tarefa pertence obrigatoriamente a um único usuário.

A tabela `tarefa_arquivada` preserva os registros antigos que não possuíam proprietário. Esses registros não são disponibilizados pela API.

A tabela `flyway_schema_history` armazena o histórico das migrações executadas.

## API REST

### Autenticação

| Método | Endpoint | Finalidade | Autenticação |
| --- | --- | --- | --- |
| POST | `/api/auth/cadastro` | Cadastrar usuário | Não |
| POST | `/api/auth/login` | Autenticar usuário | Não |

### Tarefas

| Método | Endpoint | Finalidade | Autenticação |
| --- | --- | --- | --- |
| GET | `/api/tarefas` | Listar tarefas próprias | JWT |
| GET | `/api/tarefas/{id}` | Consultar tarefa própria | JWT |
| POST | `/api/tarefas` | Cadastrar tarefa | JWT |
| PUT | `/api/tarefas/{id}` | Atualizar tarefa | JWT |
| DELETE | `/api/tarefas/{id}` | Excluir tarefa | JWT |

### Usuários

| Método | Endpoint | Finalidade | Autenticação |
| --- | --- | --- | --- |
| GET | `/api/usuarios/me` | Consultar perfil próprio | JWT |
| PUT | `/api/usuarios/me` | Atualizar perfil próprio | JWT |
| PUT | `/api/usuarios/me/senha` | Alterar senha | JWT |

O gerenciamento de usuários é restrito à própria conta autenticada. Não existe listagem pública de usuários nem endpoint de exclusão de conta.

## Exemplos de requisições

### Cadastro

`POST /api/auth/cadastro`

```json
{
  "nome": "Usuario Exemplo",
  "email": "usuario@example.com",
  "senha": "SenhaExemplo123"
}
```

### Login

`POST /api/auth/login`

```json
{
  "email": "usuario@example.com",
  "senha": "SenhaExemplo123"
}
```

A resposta contém os dados básicos do usuário e um token JWT.

### Autenticação das requisições

```http
Authorization: Bearer SEU_TOKEN
Content-Type: application/json
```

### Cadastro de tarefa

`POST /api/tarefas`

```json
{
  "title": "Estudar programação",
  "description": "Revisar Angular e Spring Boot",
  "category": "Estudos",
  "priority": "alta",
  "dueDate": "2026-12-17",
  "completed": false
}
```

### Atualização de perfil

`PUT /api/usuarios/me`

```json
{
  "nome": "Usuario Atualizado",
  "email": "atualizado@example.com",
  "senhaAtual": "SenhaExemplo123"
}
```

### Alteração de senha

`PUT /api/usuarios/me/senha`

```json
{
  "senhaAtual": "SenhaExemplo123",
  "novaSenha": "NovaSenhaExemplo456"
}
```

Os valores apresentados são exclusivamente ilustrativos e não correspondem às credenciais reais da aplicação.

## Segurança

O sistema utiliza Spring Security e JWT para autenticação e autorização das requisições.

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Angular
    participant B as Spring Boot
    participant D as PostgreSQL

    U->>F: Informa e-mail e senha
    F->>B: POST /api/auth/login
    B->>D: Consulta usuário
    D-->>B: Retorna usuário e hash
    B->>B: Valida senha com BCrypt
    B-->>F: Retorna token JWT
    F->>B: Requisição com Bearer Token
    B->>B: Valida token e proprietário
    B->>D: Consulta registros autorizados
    D-->>B: Retorna registros
    B-->>F: Resposta JSON
```

### Mecanismos implementados

- Hash de senhas utilizando BCrypt com fator de custo 12.
- Tokens JWT assinados com HS256.
- Validade dos tokens de duas horas.
- Autenticação sem estado no backend.
- Armazenamento da sessão no sessionStorage.
- Interceptor Angular para envio do token.
- Guards para proteção de rotas.
- Validação de propriedade das tarefas no backend.
- Restrição de acesso ao próprio perfil.
- Validação da senha atual para alterações sensíveis.
- Validação de dados com Bean Validation.
- Configuração de CORS.
- Comunicação HTTPS em produção.
- Utilização de variáveis de ambiente para informações sensíveis.

### Principais códigos HTTP

| Código | Significado |
| --- | --- |
| 200 | Operação realizada com sucesso |
| 201 | Registro criado |
| 204 | Operação concluída sem conteúdo |
| 400 | Dados inválidos |
| 401 | Autenticação ausente ou inválida |
| 403 | Operação não autorizada |
| 404 | Registro inexistente ou tarefa de outro usuário |
| 409 | Conflito de dados, como e-mail duplicado |

## Migrações Flyway

O banco de dados é gerenciado por migrações versionadas, executadas automaticamente durante a inicialização do backend.

| Versão | Finalidade |
| --- | --- |
| V1 | Criação da tabela de tarefas |
| V2 | Inserção de três tarefas de exemplo |
| V3 | Criação da tabela de usuários e relacionamento com tarefas |
| V4 | Arquivamento das tarefas sem proprietário e obrigatoriedade do relacionamento |
| V5 | Criação da conta de demonstração e inserção de seis tarefas |

A migração V5 utiliza um hash BCrypt fornecido por variável de ambiente para configurar a senha da conta de demonstração.

### Dados de demonstração

| Indicador | Quantidade |
| --- | --- |
| Tarefas cadastradas inicialmente | 6 |
| Tarefas pendentes | 3 |
| Tarefas concluídas | 3 |
| Categoria Estudos | 2 |
| Categoria Trabalhos | 2 |
| Categoria Pessoal | 2 |
| Prioridade alta | 2 |
| Prioridade média | 2 |
| Prioridade baixa | 2 |
| Progresso inicial | 50% |

As tarefas de demonstração são vinculadas exclusivamente à conta criada pela migração V5.

As datas das tarefas são calculadas no momento da execução da migração.

Novos usuários cadastrados pela interface começam sem tarefas.

## Executando o projeto localmente

### Pré-requisitos

- Git.
- Java JDK 17.
- Node.js 22 em versão compatível com o Angular.
- npm.
- PostgreSQL.
- Maven Wrapper, incluído no projeto.

### 1. Clonar o repositório

```bash
git clone https://github.com/FelipeAlfaia/Lista-de-Tarefas.git
cd Lista-de-Tarefas
```

### 2. Criar o banco de dados

Execute no PostgreSQL:

```sql
CREATE DATABASE lista_tarefas;
```

O Flyway será responsável pela criação das tabelas e inserção dos dados iniciais.

### 3. Gerar o hash da senha de demonstração

No IntelliJ IDEA, abra o projeto `backend` e aguarde a sincronização das dependências Maven.

Crie temporariamente o arquivo:

```text
src/test/java/br/edu/ifpa/listaapi/GeradorHash.java
```

Utilize o seguinte código:

```java
package br.edu.ifpa.listaapi;

import java.util.Scanner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class GeradorHash {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String senha = scanner.nextLine();
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);
        System.out.println(encoder.encode(senha));
        scanner.close();
    }
}
```

Execute a classe e informe uma senha exclusiva de demonstração, com pelo menos oito caracteres e no máximo 72 bytes em UTF-8.

A senha digitada poderá ficar visível no console. Execute esse procedimento apenas em ambiente privado.

Copie o hash gerado e exclua a classe temporária.

Guarde a senha e o hash em local seguro. Não envie essas informações ao GitHub.

### 4. Configurar o backend

Abra o PowerShell na raiz do projeto.

```powershell
cd backend

$env:DB_URL = 'jdbc:postgresql://localhost:5432/lista_tarefas'
$env:DB_USERNAME = 'postgres'
$env:DB_PASSWORD = 'SUBSTITUA_PELA_SENHA_LOCAL'
$env:DEMO_PASSWORD_HASH = 'SUBSTITUA_PELO_HASH_BCRYPT'

$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
$rng.Dispose()
```

Substitua os valores pelos dados do seu ambiente.

Preserve o hash BCrypt utilizado na configuração inicial do banco. Não gere um novo hash a cada inicialização.

A chave JWT deve ser mantida de forma segura caso seja necessário preservar a validade dos tokens entre reinicializações.

### 5. Executar o backend

```powershell
.\mvnw.cmd spring-boot:run
```

A API estará disponível em:

```text
http://localhost:8080
```

Também é possível executar a classe `ListaapiApplication` pelo IntelliJ IDEA, configurando as mesmas variáveis de ambiente.

### 6. Executar o frontend

Abra outro terminal na raiz do projeto:

```bash
cd frontend
npm ci
npm start
```

Acesse:

```text
http://localhost:4200
```

### 7. Utilizar o sistema

Crie uma conta na tela de cadastro ou utilize a conta de demonstração local:

```text
E-mail: demonstracao@ifpa.example
Senha: senha escolhida na geração do hash BCrypt
```

A senha da demonstração local não precisa ser igual à utilizada em produção.

## Variáveis de ambiente

| Variável | Finalidade | Obrigatória |
| --- | --- | --- |
| DB_URL | URL JDBC do PostgreSQL | Possui valor padrão local |
| DB_USERNAME | Usuário do PostgreSQL | Possui valor padrão local |
| DB_PASSWORD | Senha do PostgreSQL | Sim |
| JWT_SECRET | Chave secreta Base64 com pelo menos 32 bytes decodificados | Sim |
| DEMO_PASSWORD_HASH | Hash BCrypt da senha de demonstração | Sim |
| PORT | Porta HTTP do backend | Não |

Nenhuma credencial real deve ser armazenada no código-fonte ou publicada no repositório.

## Ambientes Angular

O frontend possui configurações específicas para desenvolvimento e produção.

| Ambiente | API |
| --- | --- |
| Desenvolvimento | `http://localhost:8080/api` |
| Produção | `https://lista-tarefas-api-ru3e.onrender.com/api` |

Os arquivos de configuração estão localizados em:

```text
frontend/src/environments/
```

## Publicação do sistema

### Frontend — GitHub Pages

O frontend é compilado e publicado automaticamente pelo GitHub Actions a partir da branch `main`.

O roteamento utiliza URLs com hash para compatibilidade com a hospedagem estática.

### Backend — Render

O backend é compilado e executado utilizando Docker.

A publicação utiliza a branch `deploy` e as variáveis de ambiente configuradas no Render.

### Banco de dados — Neon

O PostgreSQL é hospedado no Neon, permitindo persistência dos dados independentemente do computador utilizado durante o desenvolvimento.

A conexão utiliza SSL.

## Versionamento

O projeto utiliza Git e GitHub para gerenciamento das alterações.

| Branch | Finalidade |
| --- | --- |
| main | Versão principal e publicação do frontend |
| deploy | Publicação do backend |
| autenticacao | Desenvolvimento da autenticação JWT |
| redesign | Reformulação da interface |
| perfil-usuario | Desenvolvimento do gerenciamento de perfil e demonstração |

## Validação do sistema

Durante o desenvolvimento, foram realizadas verificações funcionais em ambientes locais e de produção.

Na fase final de implementação do perfil e dos dados de demonstração, foram registradas as seguintes verificações manuais:

| Categoria | Verificações aprovadas |
| --- | --- |
| Gerenciamento de perfil local | 48 |
| Migração V5 local | 24 |
| Migração V5 em produção | 8 |
| API de produção | 6 |
| Conta de demonstração online | 18 |
| Edição de perfil online | 14 |
| Alteração de senha online | 12 |
| Regressão do CRUD | 23 |
| Isolamento no frontend | 10 |
| Total | 163 |

Esses resultados correspondem às verificações manuais realizadas e confirmadas durante o desenvolvimento, não a uma suíte automatizada de testes.

Testes de autorização diretamente na API também foram realizados durante a implantação inicial da autenticação JWT.

## Backup e recuperação

Antes das principais alterações estruturais do banco de produção, foram criadas branches de backup no Neon e arquivos locais utilizando pg_dump.

Os arquivos de backup foram inspecionados utilizando pg_restore para verificar seu conteúdo.

Os backups não são disponibilizados publicamente por conterem informações do banco de dados.

Não foi realizado um exercício completo de restauração desses backups.

## Limitações conhecidas

- O plano gratuito do Render pode apresentar demora na primeira requisição após um período de inatividade.
- O sistema depende de conexão com a internet para utilização da versão publicada.
- A aplicação não possui recuperação de senha por e-mail.
- Não existe verificação de propriedade do endereço de e-mail.
- Não existe limitação específica de tentativas de login.
- Tokens JWT emitidos anteriormente podem permanecer válidos até sua expiração, mesmo após alteração de senha.
- O armazenamento do token no sessionStorage exige proteção contra vulnerabilidades de XSS.
- A repetição dos testes de autorização direta na API após a última atualização não foi concluída.
- A responsividade da última versão foi validada localmente, sem uma nova bateria completa de testes em produção.
- As verificações realizadas não constituem uma auditoria completa de segurança.

## Considerações finais

O TaskFlow demonstra a integração entre desenvolvimento frontend, backend, banco de dados, autenticação, segurança, versionamento e publicação de aplicações web.

O projeto permite que diferentes usuários organizem suas tarefas de maneira individual, com persistência de dados e acesso pela internet.

---

Desenvolvido para fins acadêmicos pelos estudantes do 3º ano de Informática do IFPA — Campus Cametá, em 2026.
