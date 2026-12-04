# ThawBlack — Barbearia & Escola

Plataforma web demonstrativa para apresentação de uma barbearia, agendamento de serviços e apoio à gestão administrativa.

> **Demonstração online:** https://thawblack-portfolio-8p2i.vercel.app/

## Visão geral

O ThawBlack reúne duas experiências principais:

- **Área do cliente:** navegação pelo fluxo de agendamento, com seleção de serviço, profissional, data e horário, além das etapas de identificação e confirmação.
- **Painel administrativo:** interface para acompanhar a operação da barbearia, incluindo agendamentos e áreas de gestão, como financeiro.

O projeto foi desenvolvido para demonstrar como uma aplicação pode conectar a jornada de agendamento do cliente à rotina de administração do negócio.

## Tecnologias

- [Next.js 16](https://nextjs.org/) — aplicação web com App Router
- [React 19](https://react.dev/) — construção da interface
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática
- [Tailwind CSS 4](https://tailwindcss.com/) — estilização
- [Supabase](https://supabase.com/) — integração com banco de dados e autenticação
- [Lucide React](https://lucide.dev/) — ícones
- [jsPDF](https://github.com/parallax/jsPDF) e [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) — geração de documentos PDF
- [SheetJS (xlsx)](https://sheetjs.com/) — exportação de planilhas

## Funcionalidades da aplicação

### Agendamento
- Fluxo dividido em etapas para facilitar a marcação.
- Seleção de serviços e profissionais.
- Escolha de data e horário.
- Coleta de dados do cliente e confirmação do agendamento.

### Administração
- Dashboard com indicadores da operação.
- Gestão e acompanhamento de agendamentos.
- Área financeira com opções de organização de informações.
- Recursos de exportação de dados em PDF e Excel, conforme as telas e rotinas implementadas.

## Executar localmente

### Pré-requisitos
- Node.js compatível com a versão do Next.js utilizada.
- npm.
- Projeto Supabase e credenciais, caso vá executar os recursos que dependem do backend.

### Instalação

```bash
git clone https://github.com/wagnerRam/thawblack-portfolio.git
cd thawblack-portfolio
npm install
```

Crie um arquivo `.env.local` na raiz do projeto e configure as variáveis públicas do Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL= sua_url_do_projeto
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY= sua_chave_publicavel
```

Não publique chaves privadas ou credenciais no repositório.

### Desenvolvimento

```bash
npm run dev
```

Acesse http://localhost:3000.

### Verificações e build

```bash
npm run lint
npm run build
```

## Estrutura técnica

A aplicação utiliza o App Router do Next.js. As páginas ficam organizadas em `app/`, os componentes reutilizáveis em `components/` e as integrações com Supabase em `utils/supabase/`.

## Observações

Este repositório representa um projeto em evolução. Para executar todas as funcionalidades integradas, é necessário configurar o projeto Supabase correspondente e garantir que o banco de dados esteja preparado de acordo com as consultas utilizadas pela aplicação.

## Autor

**Wagner Ramos** — desenvolvimento Full Stack.

- GitHub: https://github.com/wagnerRam
- Portfólio: https://wlramos.dev.br
