<div align="center">

# 🏎️ Minimal API — Formula 1

**API RESTful mínima para consulta de pilotos e equipes da temporada de Fórmula 1, construída com Node.js, TypeScript e Fastify.**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)

</div>

---

## 📌 Sobre o Projeto

Este projeto é uma **API mínima (Minimal API)** desenvolvida com foco em produtividade, tipagem estática e boas práticas REST. Os dados de pilotos e equipes são mantidos em memória, permitindo subir e testar endpoints rapidamente sem necessidade de banco de dados externo.

## ✨ Funcionalidades

- Listagem completa dos **22 pilotos** e **11 equipes** do grid da Fórmula 1.
- Busca individual por ID utilizando parâmetros de rota dinâmicos (`/:id`).
- Tipagem forte com interfaces TypeScript (`Drivers`, `Team`, `IdParams`).
- Validação de entrada com `.trim()` e Expressão Regular (`/^\d+$/`) para aceitar apenas IDs numéricos positivos.
- Tratamento semântico de status HTTP (`200 OK`, `400 Bad Request` e `404 Not Found`).

## 🚀 Tecnologias Utilizadas

- **Node.js** — Ambiente de execução JavaScript.
- **TypeScript** — Superset tipado para maior segurança no código.
- **Fastify** — Framework web rápido e de baixo overhead.
- **tsx** — Execução de TypeScript em modo de desenvolvimento.
- **tsup** — Empacotamento e build do projeto.

## 📋 Pré-requisitos

- **Node.js** (v18 ou superior)
- **npm** ou **yarn**

## 🔧 Como Executar o Projeto

1. Clone o repositório:
```bash
git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
```

2. Acesse a pasta do projeto:
```bash
cd seu-repositorio
```

3. Instale as dependências:
```bash
npm install
```

4. Inicie o servidor em modo de desenvolvimento:
```bash
npm run start:watch
```
*(Ou `npm run dev`, conforme o script configurado no seu `package.json`)*

O servidor será iniciado em `http://localhost:3333`.

## 🛣️ Endpoints da API

### Pilotos (`/drivers`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/drivers` | Retorna a lista completa de pilotos |
| `GET` | `/drivers/:id` | Retorna um piloto específico pelo ID |

### Equipes (`/teams`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/teams` | Retorna a lista completa de equipes |
| `GET` | `/teams/:id` | Retorna uma equipe específica pelo ID |

## 📦 Exemplos de Resposta

### `GET /drivers/1` — `200 OK`
```json
{
  "id": "1",
  "name": "Lando Norris",
  "team": "McLaren"
}
```

### `GET /teams/1` — `200 OK`
```json
{
  "id": "1",
  "name": "Mercedes",
  "localized": "Brackley, United Kingdom"
}
```

### ID inválido (`GET /drivers/abc`) — `400 Bad Request`
```json
{
  "message": "Bad request"
}
```

### Recurso não encontrado (`GET /drivers/99`) — `404 Not Found`
```json
{
  "message": "No Drivers"
}
```

## 🧪 Como Testar

Teste as rotas usando o **Thunder Client** (VS Code), **Insomnia**, **Postman** ou direto pelo terminal com `curl`:

```bash
curl http://localhost:3333/drivers
curl http://localhost:3333/drivers/1
curl http://localhost:3333/teams
curl http://localhost:3333/teams/1
```