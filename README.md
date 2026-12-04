# ThawBlack — Site e plataforma de gestão para barbearia

Projeto desenvolvido em contexto real de **freelancer para uma barbearia**, com publicação do site institucional e desenvolvimento de uma experiência digital para apoiar o agendamento de serviços e a gestão do negócio.

O código disponível neste repositório corresponde a uma **versão demonstrativa** do projeto. A versão publicada para a cliente está no domínio oficial abaixo.

## Acessos

- **Site oficial em produção:** https://thawblack.com.br
- **Versão demonstrativa deste repositório:** https://thawblack-portfolio-8p2i.vercel.app/
- **Painel demonstrativo:** https://thawblack-portfolio-8p2i.vercel.app/dashboard

> O domínio oficial é a entrega publicada para a barbearia. A aplicação hospedada na Vercel é uma demonstração de portfólio e pode não refletir exatamente a versão de produção ou seus dados.

## Sobre o trabalho

O trabalho foi realizado como prestação de serviço freelancer para uma barbearia. A solução contempla a presença digital do estabelecimento e recursos para organizar a jornada de agendamento e a rotina administrativa.

### Experiência do cliente
- Apresentação da barbearia e dos serviços.
- Fluxo de agendamento dividido em etapas.
- Seleção de serviço, profissional, data e horário.
- Coleta das informações do cliente e confirmação do agendamento.

### Gestão administrativa
- Dashboard com indicadores da operação.
- Acompanhamento e gerenciamento de agendamentos.
- Área financeira para organização das informações.
- Recursos de exportação em PDF e Excel nas áreas correspondentes.

## Tecnologias

- [Next.js 16](https://nextjs.org/) — aplicação web com App Router
- [React 19](https://react.dev/) — construção da interface
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática
- [Tailwind CSS 4](https://tailwindcss.com/) — estilização
- [Supabase](https://supabase.com/) — banco de dados e autenticação
- [Lucide React](https://lucide.dev/) — ícones
- [jsPDF](https://github.com/parallax/jsPDF) e [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) — geração de documentos PDF
- [SheetJS (xlsx)](https://sheetjs.com/) — exportação de planilhas

## Executar a versão demonstrativa localmente

### Pré-requisitos
- Node.js compatível com a versão do Next.js utilizada.
- npm.
- Projeto Supabase e credenciais para os recursos que dependem do backend.

### Instalação

```bash
git clone https://github.com/wagnerRam/thawblack-portfolio.git
cd thawblack-portfolio
npm install
```

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_projeto
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sua_chave_publicavel
```

Não publique chaves privadas ou credenciais no repositório.

### Desenvolvimento

```bash
npm run dev
```

Acesse http://localhost:3000.

### Verificações

```bash
npm run lint
npm run build
```

## Estrutura técnica

A aplicação utiliza o App Router do Next.js. As páginas ficam organizadas em `app/`, os componentes reutilizáveis em `components/` e as integrações com Supabase em `utils/supabase/`.

## Observação sobre o repositório

Este repositório contém a versão demonstrativa utilizada para apresentar o trabalho no portfólio. A implantação oficial da cliente está disponível em https://thawblack.com.br. Não utilize dados, credenciais ou configurações privadas da operação real ao executar a demonstração.

## Autor

**Wagner Ramos** — desenvolvimento de software freelancer.

- GitHub: https://github.com/wagnerRam
- Portfólio: https://wlramos.dev.br
