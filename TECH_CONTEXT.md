# Contexto Técnico

## Stack

| Camada | Tecnologia | Versão |
|---|---|---|
| Biblioteca alvo | React (peer dependency) | >=18.3 <20 |
| Linguagem | TypeScript | 5.9 |
| Primitivos acessíveis | Radix UI | conforme `package.json` |
| Estilização | Tailwind CSS (via preset) | 3.4 |
| Variantes | class-variance-authority + tailwind-merge | 0.7 / 2.6 |
| Bundler | tsup (ESM + dts) | 8.5 |
| Catálogo | Storybook + addon-a11y + addon-docs | 10.5 |
| Testes unitários | Vitest + Testing Library | 4.1 |
| Testes de navegador | Playwright (Chromium, Firefox) | 1.63 |
| Ícones | lucide-react | 0.454 |

As versões do React, Tailwind, Radix e lucide acompanham as dos consumidores.
Subir qualquer uma delas aqui exige subir nos dois fronts na mesma sprint.

## Build e distribuição

```
src/platform.ts ─┐
src/builder.ts  ─┴─ tsup ──► dist/  (ESM + .d.ts + sourcemap)
                             │
                             └─ npm pack ──► tarball no GitHub Release (tag v*)
```

Configuração relevante do `tsup`:

| Opção | Valor | Por quê |
|---|---|---|
| `format` | `["esm"]` | permite tree-shaking no consumidor |
| `external` | `react`, `react-dom` | evita dois Reacts no bundle (erro de hooks) |
| `dts` | `true` | gera as declarações consumidas pelo editor |
| `banner` | `"use client"` | o App Router exige para componente com estado |
| `splitting` | `true` | separa em chunks por entrada |

**Consequência do banner:** todo componente vindo do pacote é client component,
inclusive os que hoje renderizam no servidor nos consumidores. Não quebra;
aumenta o JS enviado. Se virar problema, criar entradas separadas para os
componentes server-safe.

## O pacote não vai para o npm

`private: true` bloqueia `npm publish`. O consumo é por versão fixa:

```jsonc
"@hywork/ui": "https://github.com/hywork-br/hywork-ui/releases/download/vX.Y.Z/hywork-ui-X.Y.Z.tgz"
```

O tarball é o asset que o `release.yml` anexa a cada tag; o repositório é
público, então não precisa de token. Não use `github:hywork-br/hywork-ui#vX.Y.Z`:
via git o npm clona o repositório e roda o `prepare` (build da lib) a cada
instalação, ~40s em todo deploy da Vercel (hywork-plataform#749).

## Tokens e Tailwind

O pacote entrega **JavaScript com strings de classe**, não CSS. Quem gera o CSS
é o Tailwind do consumidor, e ele não varre `node_modules` por padrão:

```ts
content: [..., "./node_modules/@hywork/ui/dist/**/*.js"]   // sem isto: sem estilo
```

O design system é a única autoridade de cor (Rick, 06/10/2026): `tokens/core.css`
declara as variáveis da aplicação e os presets as leem sem fallback —
`hsl(var(--primary) / <alpha-value>)`. A cor do workspace entra pelo gancho
`--hw-brand-primary` (`brandThemeVars`, em `@hywork/ui/theme`, sem
"use client"). A trava do consumidor é `@hywork/ui/consumer-check`.

## CI

`.github/workflows/ci.yml` em cada PR para a `develop` e para a `main`:

| Job | O que roda |
|---|---|
| `quality` | `npm run check` · `smoke:consumer` · `build` · `npm audit --audit-level=high` |
| `browser` | Playwright em Chromium e Firefox, com artefatos de evidência |

`pr-regras.yml`, no PR: para a `develop`, o título cita o card (`HCK-n`) ou o PR tem o
rótulo `sem-card`; para a `main`, a `main` não tem mudança que a `develop` não tenha.

`release.yml` dispara em tag `v*` (posta no commit da `main` depois do PR `develop` →
`main`): roda os gates, `npm pack` e cria o Release.

## Ambientes

Os dois Storybooks são publicados pela Vercel a partir de `storybook-static/`,
em `/platform` e `/builder`. Não há backend, banco nem variável de ambiente
secreta neste repositório.
