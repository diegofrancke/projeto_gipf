# Gestão Inteligente de Pneus da Frota

Sistema de gestão de pneus para frotas de veículos desenvolvido com Angular e Tailwind CSS.

## Sobre o Projeto

Este é um sistema de gerenciamento de pneus para empresas de transporte com frotas de veículos. O sistema permite:

- Cadastro e autenticação de usuários
- Controle de pneus (número de fogo, pressão, profundidade)
- Gerenciamento de manutenções (rodízio, conserto, recapagem)
- Cadastro de veículos
- Geração de relatórios

## Tecnologias Utilizadas

- **Angular 17** - Framework frontend
- **Tailwind CSS** - Framework CSS para estilização
- **TypeScript** - Linguagem de programação
- **RxJS** - Programação reativa

## Requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) (geralmente vem com Node.js)

## Instalação

1. Clone o repositório ou baixe os arquivos

2. Instale as dependências:
```bash
npm install
```

## Executando o Projeto

Para iniciar o servidor de desenvolvimento:

```bash
npm start
```

O aplicativo estará disponível em `http://localhost:4200`

## Credenciais de Teste

Para testar a aplicação, use as seguintes credenciais:

- **Usuário:** admin
- **Senha:** admin123

## Estrutura do Projeto

```
src/
├── app/
│   ├── guards/          # Guards de autenticação
│   ├── pages/           # Componentes de páginas
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   └── home/
│   ├── services/        # Serviços (auth, etc)
│   ├── app.component.ts
│   └── app.routes.ts
├── styles.css           # Estilos globais com Tailwind
└── index.html
```

## Funcionalidades Implementadas

- ✅ Tela de Login
- ✅ Tela de Cadastro de Usuário
- ✅ Tela de Alteração de Senha
- ✅ Tela Home com menu principal
- ✅ Autenticação com dados mockados
- ✅ Guard de rotas protegidas
- ✅ Design responsivo

## Próximas Funcionalidades

- [ ] Cadastro de veículos
- [ ] Gestão de pneus
- [ ] Sistema de manutenção
- [ ] Geração de relatórios
- [ ] Dashboard com estatísticas

## Build para Produção

Para gerar uma build de produção:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`

## Autor

Projeto desenvolvido para a disciplina de Simulação e Prototipagem - ULBRA 2025/2
