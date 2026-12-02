# Página de Login — Code Connect (apps/web)

## Context
O `apps/web` ainda é o template do Vite (App.tsx/App.css/index.css de exemplo, sem Tailwind, sem router). Vamos criar a página de Login conforme o layout anexado, usando Atomic Design e Tailwind (convenções do CLAUDE.md). A página de Cadastro virá depois com o **mesmo layout base** (card escuro, banner à esquerda, conteúdo à direita, decoração de “correntes” no fundo), mas com outro banner e outros campos — então o layout e as peças do formulário devem ser genéricos e reutilizáveis.

Assets em `public/`:
- `banner-login.png` (407×636, já contém o logo “code connect” embutido)
- `github.png` / `gmail.png` (ícone + rótulo “Github”/“Gmail” já embutidos na imagem → não renderizar texto extra, só `alt`)

## Setup
1. Instalar Tailwind v4 + plugin Vite: `pnpm --filter web add -D tailwindcss @tailwindcss/vite`; adicionar `tailwindcss()` em [vite.config.ts](apps/web/vite.config.ts).
2. Instalar `react-router` (rotas `/login`, e `/` → redirect para `/login`; `/cadastro` fica pronta para entrar depois).
3. Substituir [src/index.css](apps/web/src/index.css) por:
   ```css
   @import "tailwindcss";
   @theme {
     --font-sans: "Prompt", sans-serif;
     --color-page: #01080E;      /* fundo */
     --color-surface: #171D1F;   /* card */
     --color-field: #888888;     /* inputs */
     --color-primary: #81FE88;   /* botão/links verdes */
     --color-offwhite: #E1E1E1;  /* textos */
     --color-chain: #0B1418;     /* decoração de fundo */
   }
   ```
   e carregar a fonte Prompt (Google Fonts, pesos 400/600) em [index.html](apps/web/index.html); ajustar `<title>` e `lang="pt-BR"`.
4. Remover `App.css`, `src/assets/*` do template e reescrever [App.tsx](apps/web/src/App.tsx) apenas com as rotas.

## Componentes (`src/components/`)

**atoms/**
- `Button` — `variant: 'primary'`, `fullWidth`, aceita `icon` à direita; repassa props nativas (`type`, `onClick`…).
- `Input` — input estilizado (fundo `field`, texto escuro, rounded), repassa props nativas + `ref`.
- `Label` — `<label>` com `htmlFor`.
- `Checkbox` — checkbox estilizado (borda verde/check) + texto.
- `TextLink` — link sublinhado (variantes `default` e `primary`), suporta `icon`.
- `Heading` / `Text` — tipografia (título “Login”, subtítulo, textos menores).
- `Icon` — SVGs inline: `ArrowRightIcon`, `ClipboardIcon`.
- `ChainDecoration` — SVG da “corrente” do fundo (dois elos arredondados), cor `chain`.

**molecules/**
- `FormField` — `Label` + `Input` (com `id` via `useId`), genérico para qualquer campo (usado no cadastro com nome/email/senha).
- `TextDivider` — linha — texto — linha (“ou entre com outras contas”).
- `SocialButton` — botão com `<img>` do provedor (`src`, `alt`, `onClick`).

**organisms/**
- `AuthHeader` — título + subtítulo (props `title`, `subtitle`) — reutilizável (“Cadastro”, “Olá! Preencha seus dados.”).
- `LoginForm` — campos “Email ou usuário” e “Senha”, linha “Lembrar-me” / “Esqueci a senha”, botão “Login →”. Estado local, recebe `onSubmit({ identifier, password, remember })`.
- `SocialLogin` — `TextDivider` + lista de `SocialButton` (array de provedores via props, default GitHub/Gmail).
- `AuthRedirect` — “Ainda não tem conta?” + link verde com ícone (props `question`, `linkLabel`, `to`, `icon`) → no cadastro vira “Já tem conta? Faça seu login!”.

**templates/**
- `AuthTemplate` — props `banner: { src, alt }` e `children`. Renderiza fundo `page` com `ChainDecoration` (canto superior esquerdo e inferior direito, `aria-hidden`, `pointer-events-none`), card `surface` arredondado centralizado, banner à esquerda e slot de conteúdo à direita. Responsivo: abaixo de `md` o banner some e o card ocupa a largura.

**pages/**
- `LoginPage` — `AuthTemplate` com `banner-login.png` + `AuthHeader` + `LoginForm` + `SocialLogin` + `AuthRedirect` (`to="/cadastro"`). Por enquanto `onSubmit` e os botões sociais só fazem `console.log` (não há API de auth ainda).

Reuso futuro do cadastro: `CadastroPage` = `AuthTemplate(banner-cadastro)` + `AuthHeader` + novo `SignupForm` (feito de `FormField`/`Checkbox`/`Button`) + `SocialLogin` + `AuthRedirect` — sem tocar no template.

## Verificação
- `pnpm lint:web` e `pnpm build:web` (tsc + vite) sem erros.
- `pnpm dev:web`, abrir `/login` (e `/` redirecionando) e comparar visualmente com o layout: card, banner, inputs cinza, botão verde, divisor, logos sociais, link de cadastro, correntes no fundo; checar viewport mobile (banner oculto) e foco/teclado nos campos.
- Submeter o formulário e confirmar o `console.log` com os valores.
