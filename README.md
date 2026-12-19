# 💼 Gestão Financeira (Frontend Angular)

[![Angular 21](https://img.shields.io/badge/Angular-21-DD0031.svg)](https://angular.dev/)
[![PrimeNG 21](https://img.shields.io/badge/PrimeNG-21-blue.svg)](https://primeng.org/)
[![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9-3178C6.svg)](https://www.typescriptlang.org/)

Interface web de gestão financeira desenvolvida com **Angular 21** e **PrimeNG**, integrada à API REST do projeto. Oferece autenticação, dashboard, gestão de lançamentos e pessoas e emissão de relatórios.

---

## 🌐 Ecossistema do Projeto

- **Backend:** [Gestão Financeira API](https://github.com/TiagoTSR/gestao-financeira-api), desenvolvido com Java e Spring Boot.
- **Frontend Angular:** esta aplicação.
- **Frontend React:** implementação alternativa da interface, integrada à mesma API.

O endereço da API anteriormente hospedada no Railway expirou. Configure uma API disponível antes de gerar uma versão de produção.

---

## 📌 Sumário

- [Tecnologias Utilizadas](#️-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Módulos e Recursos](#-módulos-e-recursos)
- [Autenticação e Segurança](#️-autenticação-e-segurança)
- [Configuração de Ambientes](#️-configuração-de-ambientes)
- [Como Executar Localmente](#-como-executar-localmente)
- [Compilação de Produção](#-compilação-de-produção)
- [Testes](#-testes)
- [Padrão de Commits](#️-padrão-de-commits)
- [Autor](#-autor)

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| Angular 21 e TypeScript 5.9 | Componentes standalone, rotas e serviços |
| Angular Signals e RxJS | Estado e operações assíncronas |
| PrimeNG, PrimeFlex e PrimeIcons | Componentes e estilos da interface |
| Vitest e jsdom | Execução dos testes de unidade |

---

## 📂 Estrutura do Projeto

```text
src/
├── app/
│   ├── core/          # Autenticação, guard e interceptor HTTP
│   ├── categorias/    # Serviço de categorias
│   ├── dashboard/     # Visão geral financeira
│   ├── lancamentos/   # Pesquisa e cadastro de lançamentos
│   ├── login/         # Login e cadastro de usuário
│   ├── pessoas/       # Pesquisa e cadastro de pessoas
│   ├── relatorios/    # Relatórios de lançamentos
│   ├── shared/        # Diretivas compartilhadas
│   └── app.routes.ts  # Rotas da aplicação
└── environments/      # Endereços da API por configuração de build
public/                # Arquivos estáticos
```

---

## 🚀 Módulos e Recursos

- **Autenticação:** login, cadastro de usuário e proteção das rotas privadas.
- **Dashboard:** indicadores e gráficos financeiros.
- **Lançamentos:** pesquisa, cadastro e edição de receitas e despesas.
- **Pessoas:** pesquisa, cadastro e edição de pessoas.
- **Relatórios:** emissão de relatórios de lançamentos em PDF e Excel pela API.

As rotas principais são `/login`, `/dashboard`, `/lancamentos`, `/pessoas` e `/relatorios/lancamentos`.

---

## 🛡️ Autenticação e Segurança

O `AuthService` mantém o estado da sessão e armazena os tokens e os dados do usuário no `localStorage`. O `authGuard` protege as rotas privadas. O interceptor adiciona o token Bearer às requisições aplicáveis, envia credenciais e o token CSRF nas operações pertinentes e tenta renovar a sessão em respostas 401.

O frontend obtém o token CSRF em `/auth/csrf`. Para acesso entre origens, a API precisa permitir a origem exata da interface no CORS e aceitar credenciais. Em produção, ajuste também os atributos dos cookies conforme o protocolo e os domínios usados.

---

## ⚙️ Configuração de Ambientes

| Configuração | Arquivo | Endereço atual |
|---|---|---|
| Desenvolvimento (`npm start`) | `src/environments/environment.development.ts` | `http://localhost:8081` |
| Produção (`npm run build`) | `src/environments/environment.ts` | URL antiga do Railway, expirada |

O `angular.json` substitui o arquivo de produção pelo de desenvolvimento na configuração `development`. Altere `apiUrl` no arquivo correspondente ao ambiente. Para produção, informe a URL pública atual da API **antes do build**; ela é incorporada aos arquivos gerados.

---

## 💻 Como Executar Localmente

### Pré-requisitos

- Node.js compatível com o Angular CLI: `^20.19.0`, `^22.12.0` ou `>=24.0.0`, e npm.
- API e suas dependências em execução. No Docker Compose da API, a porta publicada é `8081`; consulte o README da API para configurar o `.env` e iniciar os serviços.

### Instalação e execução

No diretório do frontend Angular:

```bash
npm ci
npm start
```

Acesse [http://localhost:4200](http://localhost:4200). Se a API estiver em outra porta ou endereço, ajuste `apiUrl` em `src/environments/environment.development.ts`.

---

## 📦 Compilação de Produção

Depois de configurar a URL da API em `src/environments/environment.ts`:

```bash
npm run build
```

Os arquivos são gerados em `dist/gestao-financeira-frontAngular/`. Ao publicar a aplicação, configure o servidor para encaminhar rotas da aplicação ao `index.html` e autorize a origem publicada no CORS da API.

---

## 🧪 Testes

```bash
# Executar uma vez
npm test -- --watch=false

# Executar em modo de observação
npm test
```

Os arquivos `*.spec.ts` ficam próximos aos componentes, serviços e diretivas testados.

---

## 🏷️ Padrão de Commits

O projeto segue Conventional Commits: `feat:` para funcionalidades, `fix:` para correções, `refactor:` para refatorações, `test:` para testes, `docs:` para documentação e `ci:` para integração contínua.

---

## 👨‍💻 Autor

Desenvolvido por **Tiago Silva Rufiniano** — [@TiagoTSR](https://github.com/TiagoTSR).
