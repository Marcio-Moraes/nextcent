# Nextcent

![Captura de tela do Nextcent](file:///C:/Users/moraes/.gemini/antigravity-ide/brain/b8fc6727-2c74-4767-8c4b-8ad104abd04c/nextcent_homepage_mockup_1783091265118.png)

## Visão Geral do Projeto

Nextcent é uma aplicação web moderna construída com **Next.js** e alimentada por uma arquitetura robusta e escalável. Fornece um painel elegante com suporte a modo escuro e conteúdo dinâmico.

## Tecnologias Utilizadas

- **Next.js** – Framework React para renderização do lado do servidor e geração de sites estáticos.
- **React** – Biblioteca de interface do usuário para construção de componentes interativos.
- **TypeScript** – Tipagem estática para código mais seguro.
- **Tailwind CSS** – Framework CSS utilitário para desenvolvimento rápido de interface.
- **Vercel** – Plataforma de implantação.
- **Node.js** – Ambiente de execução.
- **Git** – Controle de versão.

## Visão Geral da Arquitetura

O projeto segue uma estrutura de **monorepo modular**:

- **`app/`** – Contém o roteador de aplicativo Next.js com componentes de página e layout.
- **`components/`** – Componentes de interface reutilizáveis estilizados com módulos CSS.
- **`public/`** – Ativos estáticos (imagens, ícones).
- **`styles/`** – Folha de estilo global e tokens de design.
- **`api/`** – Rotas de API serverless opcionais para tratamento de busca de dados.

A aplicação utiliza **Renderização do Lado do Servidor (SSR)** para carregamento inicial da página e **Geração de Site Estático (SSG)** para desempenho otimizado. Os ativos são servidos através da rede edge da Vercel, permitindo entrega global rápida.

## Como Começar

Primeiro, execute o servidor de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
# ou
bun dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

Você pode começar a editar a página modificando `app/page.tsx`. A página é atualizada automaticamente conforme você edita o arquivo.

## Saiba Mais

Para saber mais sobre o Next.js, dê uma olhada nos seguintes recursos:

- [Documentação do Next.js](https://nextjs.org/docs) – aprenda sobre recursos e API do Next.js.
- [Aprenda Next.js](https://nextjs.org/learn) – um tutorial interativo do Next.js.

Você pode conferir [o repositório GitHub do Next.js](https://github.com/vercel/next.js) – seu feedback e contribuições são bem-vindos!

## Implantação na Vercel

A maneira mais fácil de implantar seu aplicativo Next.js é usar a [Plataforma Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) dos criadores do Next.js.

Confira nossa [documentação de implantação do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para mais detalhes.
