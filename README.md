# Voarix

Plataforma SaaS para gestão de turismo corporativo e lazer.

## Tecnologias

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma
- Banco de dados configurável
- BrasilAPI para consulta de CNPJ e CEP

## Requisitos

- Node.js 20 ou superior
- npm
- Banco de dados configurado
- Variáveis de ambiente definidas

## Instalação

```bash
npm install
```

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="sua_url_do_banco"
```

Nunca publique o arquivo `.env`. Ele já está protegido pelo `.gitignore`.

## Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

## Validação do projeto

```bash
npm run lint
npm run build
```

## Funcionalidades atuais

- Cadastro corporativo;
- Validação de CNPJ;
- Suporte a CNPJ alfanumérico;
- Consulta automática de dados empresariais;
- Consulta automática de endereço por CEP;
- Cadastro de responsável;
- Rotas de login e primeiro acesso;
- Estrutura inicial para solicitações de acesso.

## Rotas principais

| Rota | Descrição |
|---|---|
| `/` | Página inicial |
| `/login` | Login |
| `/primeiro-acesso` | Primeiro acesso |
| `/solicitar-acesso` | Cadastro de empresa |
| `/api/cnpj/[cnpj]` | Consulta de empresa por CNPJ |
| `/api/cep/[cep]` | Consulta de endereço por CEP |
| `/api/solicitacoes` | Registro da solicitação corporativa |

## Git

Branch atual:

```text
fase-2-homepage-institucional
```

## Status

Projeto em desenvolvimento.