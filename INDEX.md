# Hywork UI — Mapa do Repositório

## Visão Geral

**hywork-ui** é o design system do produto HyCloud: primitivas de interface,
padrões de tarefa, tokens e dois catálogos Storybook. Consumido por
`hywork-plataform` (admin) e `hw-cloud-builder` (intranet do colaborador).

Distribuído como pacote `@hywork/ui`, instalado por versão fixa. Não vai para o
npm (`private: true`); o release por tag gera o tarball como asset do GitHub.

---

## Stack

| Tecnologia | Uso |
|---|---|
| React 18 | biblioteca alvo (peer dependency) |
| TypeScript 5.9 | tipagem e declarações `.d.ts` |
| Radix UI | primitivos de acessibilidade |
| Tailwind CSS 3.4 | estilização via preset e tokens |
| CVA + tailwind-merge | variantes de componente |
| tsup | bundler da biblioteca (ESM + dts) |
| Storybook 10 | catálogos, com `addon-a11y` e `addon-docs` |
| Vitest | testes unitários |
| Playwright | testes de comportamento em Chromium e Firefox |
| Lucide | ícones |
| Recharts 3 | radar, barras agrupadas e linha — só na entrada `charts`, como peer opcional |

---

## Estrutura de Diretórios

> **A estrutura abaixo já existe.** As primitivas estão em `src/core/`, uma
> pasta por componente: as 28 derivadas do Platform e as nativas listadas em
> `nativeNames` (`scripts/derive-platform.mjs`). Os padrões do admin estão em
> `src/platform/` e os da intranet em `src/builder/` —
> ver [PLANO_DESIGN_SYSTEM.md](PLANO_DESIGN_SYSTEM.md).
>
> Em `src/builder/`, o componente tem o mesmo nome e a mesma API do core ou do platform;
> só o visual é o que a PO escolheu para o portal (HCK-137).

```
src/
├── core/                  Primitivas comuns aos dois consumidores
│   ├── button/            index.tsx · button.stories.tsx · button.test.tsx
│   ├── input/
│   ├── select/
│   ├── table/
│   ├── dialog/            ✅  botão de fechar "Fechar" (`closeLabel`), como o `Sheet`
│   ├── badge/
│   ├── tabs/              ✅  sublinhado (PO); quando as abas não cabem, nenhuma fica mais estreita que o rótulo e a lista rola na horizontal, com a aba focada e a ativa trazidas à vista (HCK-258); 📋 `orientation="vertical"` — lista à esquerda em 240px, selo à direita, ativa no par suave da marca (HCK-308) — aval da PO pendente
│   ├── breadcrumb/        ✅  níveis ocultos "Mais" (`label`), como o `closeLabel` do `Dialog`
│   ├── pagination/
│   ├── skeleton/
│   ├── carousel/
│   ├── label/
│   ├── search-input/      ✅  raio 4, o mesmo dos campos e botões do filtro
│   ├── form-message/      ✅  token --hw-error-text
│   ├── textarea/          ✅  `showCount` + `maxLength`: "N / 1.000 caracteres" (pt-BR), ligado por aria-describedby; `countLabel` (i18n)
│   ├── block-states/      ✅  BlockLoading, BlockEmpty, BlockError — os 3 estados dos elementos do construtor (HCK-888)
│   ├── block-element/     ✅  base dos elementos novos do construtor (HCK-889): `ElementShell` (BlockFrame + título h3 + estado vazio), `BlockIcon`/`BLOCK_ICON_NAMES` (lista fechada de ícones; `icon` também aceita URL de SVG próprio, `https://…svg` ou `/…svg`, desenhado por máscara em `currentColor`; `isSvgIconUrl`), `boxStyle`, `standardProps`
│   ├── section-label/     ✅  `SectionLabel` — etiqueta de seção em caixa alta (Preenchida, Contorno, Suave) — HCK-889 US-05, aval da PO pendente
│   ├── badge-group/       ✅  `BadgeGroup` — selos com ícone e link que quebram linha (Suave, Contorno, Escuro) — HCK-889 US-05, aval da PO pendente
│   ├── timeline-element/  ✅  `TimelineElement` — linha do tempo em 4 modelos (etapas numeradas, grade de marcos, vertical com imagem, etapas com ícones) — HCK-889 US-03, aval da PO pendente
│   ├── icon-cards/        ✅  `IconCards` — cards informativos com ícone, de conteúdo digitado (ao lado, em cima, subtítulo, módulos) — HCK-889 US-04, aval da PO pendente
│   ├── featured-numbers/  ✅  `FeaturedNumbers` — números grandes com legenda (em linha, em caixa, ao lado) — HCK-889 US-06, aval da PO pendente
│   ├── icon-list/         ✅  `IconList` — lista com ícones; modelo de materiais com botão e download — HCK-889 US-07, aval da PO pendente
│   ├── highlight-card/    ✅  `HighlightCard` — card de destaque (escuro, claro) e nota com barra lateral — HCK-889 US-08, aval da PO pendente
│   ├── image-cards/       ✅  `ImageCards`, `validateImageCards` — cards com imagem, título, texto e link, de conteúdo fixo (em cima, ao lado, texto sobre a imagem) — HCK-889 US-11, aval da PO pendente
│   ├── logo-grid/         ✅  `LogoGrid` — grade de logos de mesma altura, original ou em cinza — HCK-889 US-12, aval da PO pendente
│   ├── testimonial/       ✅  `Testimonial`, `initialsOf` — depoimento com foto (ou iniciais), nome e cargo; destaque e cards — HCK-889 US-13, aval da PO pendente
│   ├── brand-theme/       ✅  <BrandTheme> e useBrandTheme — cor do workspace; par suave `primary-soft` (fundo/texto do item selecionado, 4.5:1) desde a HCK-308
│   ├── date-picker/       📋  data única, calendário próprio — aguarda aval da PO
│   ├── progress/          📋  autoral desde a 0.16.0: marca de referência (`marker`, `markerLabel`) e `tone="attention"` (HCK-259) — aval da PO pendente
│   ├── progress-ring/     📋  anel de progresso, SVG — lançado na 0.13.0, aval da PO pendente
│   ├── rating-scale/      📋  escala de resposta 1–N com rótulos — lançado na 0.13.0; `labelDisplay` (rótulo embaixo, escala de 1 a 10, HCK-235) na 0.16.0 — aval da PO pendente
│   ├── radio-group/       ✅  setas mudam e marcam, também na tecla rápida
│   ├── checkbox/          ✅  estado misto preenchido, com traço no lugar do ✓ (Rick, 03/11/2026, HCK-258) — derivada: a troca vive em `scripts/derive-platform.mjs`
│   ├── item-card/         ✅  substitui 21 implementações; 📋 `orientation="vertical"` — coluna centralizada para grade, mídia em 108px, ações no pé (HCK-308) — aval da PO pendente; na forma horizontal, ações no pé alinhadas entre os cards da grade (16/10) — subiu para o core na 0.27.0 (segundo consumidor, HCK-137)
│   ├── choice-card/       📋  cartão de escolha (rádio): título, descrição, `meta`, `aside`, `icon`; estados pelo próprio rádio — HCK-390, aval da PO pendente — subiu para o core na 0.27.0 (segundo consumidor, HCK-137)
│   ├── stat-card/         📋  cartão de indicador; `iconTone`, `tone="highlight"`, `valueDetail` e `progress` na 0.16.0 (HCK-255, HCK-259); cabeçalho de 2 linhas com ícone na 0.16.1 — aguarda aval da PO — subiu para o core na 0.27.0 (segundo consumidor, HCK-137)
│   ├── file-thumbnail/    📋  arquivo como miniatura clicável: imagem ou ícone do tipo, nome e tamanho; `src` opcional para URL que chega depois, imagem que falha cai no ícone — HCK-360, aval da PO pendente — subiu para o core na 0.27.0 (segundo consumidor, HCK-137)
│   ├── podium/            📋  pódio 2º-1º-3º (1º em `primary`, com coroa), avatar com iniciais — HCK-382 (Rewards), aval da PO pendente — subiu para o core na 0.27.0 (segundo consumidor, HCK-137)
│   ├── stepper/           📋  trilha de passos de wizard — aguarda aval da PO — subiu para o core na 0.27.0 (segundo consumidor, HCK-137)
│   ├── bar-list/          📋  lista de barras proporcionais — lançado na 0.13.0; `marker`, `markerLabel` e `tone` por item na 0.16.0 (HCK-259) — aval da PO pendente — subiu para o core na 0.27.0 (segundo consumidor, HCK-137)
│   ├── description-list/  📋  lista de leitura rótulo/valor (`<dl>`), 1 a 3 colunas com `span`, "—" no valor vazio — HCK-308; rótulo em peso normal e cor secundária, valor semibold (aval da PO, 03/11/2026, HCK-360); o resto do visual, aval da PO pendente — subiu para o core na 0.27.0 (segundo consumidor, HCK-137)
│   └── …                  demais primitivas — todas com story
│
├── platform/              Padrões do admin (hywork-plataform)
│   ├── filter-bar/        ✅  substitui 9 implementações; `clearLabel` (texto do "Limpar", HCK-308)
│   ├── data-list/         ✅  substitui 44 telas; 📋 `selection` — coluna de caixas e "selecionar as linhas visíveis" no cabeçalho, controlada pela tela (HCK-258) — aval da PO pendente
│   ├── selection-bar/     📋  ação em massa sobre a seleção: contagem, "Selecionar todas as N", ações, "Limpar seleção"; some guardando o lugar ou fica à vista (`persistent`) — forma B, proposta (HCK-258), aval da PO pendente
│   ├── select-all-row/    📋  "Selecionar tudo" das listas de escolha: age só sobre os `ids` visíveis (marca une, desmarca tira só eles), estado misto no parcial — HCK-138, aval da PO pendente
│   ├── setting-row/       📋  `SettingRowList` + `SettingRow`: linha de configuração com liga/desliga (ícone, selo, descrição, ação, `Switch` do core); desabilitada esmaece mas o selo fica legível — HCK-543, aval da PO pendente
│   ├── tree-select/       📋  `TreeSelect`: árvore com caixas de marcar (pai marca os filhos, desmarcar um filho deixa o pai indeterminado), setas, busca embutida, rodapé configurável; role tree/treeitem, `aria-checked="mixed"`, teclado — HCK-501, aval da PO pendente
│   ├── icon-radio-group/  📋  `IconRadioGroup`: escolha única só com ícones (radios nativos com nome acessível e tooltip) — HCK-501, aval da PO pendente
│   ├── color-picker/      📋  `ColorPicker`: amostras (radios redondos, a escolhida com anel) + campo hexadecimal com prévia; aceita com/sem `#`, normaliza `#rrggbb`, hex inválido mostra erro e não chama `onChange` — HCK-501, aval da PO pendente
│   ├── avatar-badge/      📋  `AvatarBadge` (foto com moldura de selo: faixa colorida na metade inferior com texto curvo em maiúsculas, a partir de 64px; abaixo, só o anel) + `BadgeIcon` (círculo de 16px com ícone e tooltip, ao lado do nome) — decisão visual da PO, protótipo HCK-503; HCK-501, aval pendente
│   ├── banner/            📋  faixa de destaque, voz da Hywork — aguarda aval da PO
│   ├── promo-card/        📋  card de convite em pé (Descubra, pé do menu) — aguarda aval da PO
│   ├── list-pagination/   ✅  substitui 3
│   ├── empty-state/       ✅  substitui 8 variações
│   ├── error-state/       ✅  substitui 6 linhas de erro escritas à mão
│   ├── page-title/        ✅  substitui 9 combinações
│   ├── row-actions/       ✅  substitui botões soltos em 15 telas
│   ├── upload-area/       ✅
│   ├── search-combobox/   📋  busca com sugestões: o `SearchInput` com uma lista abaixo (combobox/listbox), itens filtrados e desenhados pela tela; ↑/↓, Enter, Esc fecha só a lista — HCK-435, aval da PO pendente
│   ├── contained-sheet/   📋  painel que abre dentro do elemento, sem portal: ao lado (até 480px, não modal, sem fundo, o resto clicável) ou embaixo (modal, fundo só no elemento, alça, preso ao pé da tela); o `Sheet` não muda — HCK-435, aval da PO pendente
│   ├── timeline/          📋  histórico em `<ol>` com ponto por tom — HCK-382, aval da PO pendente
│   ├── image-picker/      📋  galeria + envio próprio com prévia, valida tipo/tamanho, `max` 1 substitui (usa `UploadArea` e `FileThumbnail`) — HCK-382, aval da PO pendente
│   ├── sortable-list/     📋  lista reordenável por botões e Alt+↑/↓, anúncio aria-live, sem arrastar — HCK-382, aval da PO pendente
│   └── …                  multi-select, icon-select, rich-text-editor (com `textStyles` liga a barra de texto da HCK-889 US-02: estilo do tema `hw-text-<estilo>`, destaque `hw-text-accent`, tamanho 10–120 e `--hw-fs-m`, colar sem formatação)
│
├── builder/               Padrões da intranet (hw-cloud-builder), escolhas da PO na HCK-137
│   ├── button · badge · counter · date-picker · multi-select · progress · upload-area
│   ├── search-input · filter-bar · table · row-list · list-pagination · icon-radio-group
│   ├── empty-state · skeleton · error-state · page-title · breadcrumb · back-button · tabs · area-menu
│   ├── dialog (`compact`: aviso curto) · sheet · dropdown-menu · toast · alert · accordion
│   ├── confirmacao-destrutiva · row-actions
│   ├── card · block-frame · block-header · avatar · carousel · news-card · cover-card · document-card
│   ├── person-row · recognition-card · event-card · like-button · comment · reactions-list
│   ├── interaction-card · answer-options   📋  cartão e opções de resposta da enquete e do quiz — HCK-917, aval da PO pendente
│   └── image-with-fallback · image-viewer · date-format (`formatDateTime`)
│
├── charts/                Gráficos — entrada própria, @hywork/ui/charts (D1-23, DHO)
│   ├── chart-frame/       📋  moldura: título, base, "Como é calculado", rodapé, vazio — lançado na 0.13.0, aval da PO pendente
│   ├── radar-chart/       📋  radar; vira barras com < 3 eixos ou < 360px — lançado na 0.13.0, aval da PO pendente
│   ├── grouped-bar-chart/ 📋  barras agrupadas na horizontal — lançado na 0.13.0, aval da PO pendente
│   ├── line-chart/        📋  linha com ponto provisório e marcador — lançado na 0.13.0, aval da PO pendente
│   ├── distribution-bar/  📋  barra empilhada 100%, só CSS — lançado na 0.13.0, aval da PO pendente; legend="list" (HCK-256, R7) lançado na 0.15.0
│   ├── donut-chart/       📋  rosca com valor e rótulo no centro, SVG — HCK-256 (R6), lançado na 0.14.0
│   └── shared/            cores por token, escala, quebra de rótulo, tabela do leitor de tela
│
├── lib/
│   └── cn.ts              merge de classes (clsx + tailwind-merge)
│
├── theme/
│   └── brand.ts           brandThemeVars(hex), themeVars(tema) — puro, sem React
│
├── blocks/
│   ├── index.ts           resolveBlocks, packBlocks, blockCraftDefaults, isCustomized — puro, sem React
│   ├── standards.ts       a lista dos 65 blocos; um arquivo por bloco em standards/ (padrão novo e antigos)
│   ├── brand.ts           BRAND_COLOR, BRAND_FOREGROUND, THEME_*, THEME_COLORS, themeColorKeyOf, withAlpha — as cores do tema como valor
│   ├── tokens.ts          BLOCK_TOKENS — a base de padrões dos elementos do construtor (HCK-888)
│   ├── frame.ts           margem, espaço interno, borda sem linha, fundo e carrosséis de gente — peças das ondas 1 a 3 (HCK-895, 896, 897)
│   └── legacy.ts          withHistory — passa os valores do padrão que sai para `legacy`
│
├── platform.ts            entrada pública → core + platform
├── builder.ts             entrada pública → core + builder
├── charts.ts              entrada pública → gráficos; a única que importa o recharts
├── theme.ts               entrada pura (sem "use client") → brandThemeVars, themeVars
├── blocks.ts              entrada pura → padrão + escolhas do administrador nos blocos do construtor
└── consumer-check.ts      entrada pura → trava contra sobrescrita de token

tokens/
├── core.css               escala, espaçamento, raio e o contrato das
│                          variáveis da aplicação (--primary, --background…)
├── platform.css           cores e tipografia do admin
└── builder.css            cores e tipografia da intranet

tailwind/
├── platform-preset.cjs
└── builder-preset.cjs

.storybook/
├── platform/              config e stories do admin      → 6006
└── builder/               config e stories da intranet   → 6007
```


---

## Entry Points

| Entry Point | Descrição |
|---|---|
| `src/platform.ts` | API pública para o `hywork-plataform` |
| `src/builder.ts` | API pública para o `hw-cloud-builder` |
| `src/charts.ts` | `@hywork/ui/charts` — gráficos; exige `recharts` (`>=3.1 <4`) no consumidor, e só esta entrada o importa |
| `src/theme.ts` | `@hywork/ui/theme` — `brandThemeVars`, sem "use client" (Server Component, Node) |
| `src/blocks.ts` | `@hywork/ui/blocks` — padrão dos blocos do construtor com as escolhas do administrador por cima, sem "use client" |
| `src/consumer-check.ts` | `@hywork/ui/consumer-check` — `assertNoTokenOverrides`, para o teste do consumidor |
| `tokens/core.css` | tokens comuns e as variáveis da aplicação — obrigatório nos dois consumidores, que não declaram cor própria |
| `tailwind/<produto>-preset.cjs` | preset Tailwind por consumidor |
| `.storybook/<produto>/` | configuração de cada catálogo |

---

## Padrão de Componente

```
<nome>/
├── index.tsx              implementação e variantes (CVA)
├── <nome>.stories.tsx     story com TODOS os estados previstos
├── <nome>.test.tsx        comportamento, foco e acessibilidade
└── <nome>.types.ts        contratos exportados (quando não cabem no index)
```

Estados obrigatórios na story: repouso, foco, erro, carregando, desabilitado e
vazio — quando aplicáveis ao componente.

---

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev:platform` | Storybook do admin na porta 6006 |
| `npm run dev:builder` | Storybook da intranet na porta 6007 |
| `npm run check` | integridade + TypeScript + bundle + Vitest |
| `npm run build` | biblioteca + CSS + os dois Storybooks |
| `npm run test:browser` | Playwright em Chromium e Firefox |
| `npm run smoke:consumer` | instala o tarball num consumidor limpo e valida exports |
| `npm run audit:gate` | `npm audit` alto/crítico, com exceções datadas em `scripts/audit-gate.mjs` |
| `npm run derive` | regenera a partir de `provenance/` (extração original) |

---

## Testes

- **Vitest** — comportamento de componente, colocalizado (`<nome>.test.tsx`)
- **Playwright** — interação real em dois navegadores, em `tests/browser/`
  (os gráficos têm página própria, `tests/fixtures/charts.html`, com os números
  do exemplo da HCK-256; os indicadores do DHO — `StatCard`, marcas do
  `Progress` e do `BarList`, escala de 1 a 10 — têm `tests/fixtures/indicators.html`,
  com contraste APCA do destaque nos temas claro e escuro, a escala em 320/360px e,
  com `?cards=226` ou `?cards=266`, fileiras de 4 `StatCard` com o valor na mesma altura;
  o perfil da pessoa da HCK-308 tem `tests/fixtures/profile.html` — abas verticais ao lado
  e acima do conteúdo, a horizontal intacta, a `DescriptionList` em 3, 2 e 1 colunas e o
  contraste da aba ativa com marcas claras, por `?brand=f97316`; a grade de `ItemCard`
  verticais e o "Limpar filtros" da `FilterBar` têm `tests/fixtures/people.html` — avatar
  no quadro de 108px, título com reticências, ações alinhadas no pé da fileira; a seleção
  de linhas do `DataList` tem `tests/fixtures/selection.html` — a linha marcada mantém a
  altura com listra, `rowHeight` e `minWidth`, a coluna de seleção mede 40px também no
  carregamento, o fundo `--hw-table-selected` vence listra e cursor, Tab/Espaço com o
  anel de foco e axe com a marca do workspace por `?brand=f97316`; o `SelectionBar` acima
  da lista — a tabela não se move quando a barra aparece, muda de texto e some, em 1280 e
  390px, o foco fica na barra ao limpar e a forma `persistent`; as abas horizontais que
  não cabem têm `tests/fixtures/tabs.html` — as seis abas da página do ciclo do DHO
  (HCK-258) sem sobreposição a 390 e 768px e rolando a 390px, partes iguais a 1440px,
  o indicador de 2px, a linha de 1px e o anel de foco inteiros no pixel enquanto a lista
  rola, setas/Home/End trazendo a aba focada à vista, a ativa à vista ao abrir (`?ativa=`) e
  ao mudar o valor de fora, sem rolar a página, e a vertical sem mudança, com o CSS do
  admin e, por `?product=builder`, o da intranet; a miniatura de arquivo tem
  `tests/fixtures/file-thumbnail.html` — imagem real que carrega e que falha, quadro que não
  muda de tamanho do esqueleto à imagem, nome longo em uma linha sem alargar nada, coluna
  estreita, grade, sem rolagem lateral de 320 a 768px, Tab/Enter/Espaço com o anel de foco
  e axe com contraste, com a marca do workspace por `?brand=f97316` e no tema escuro por
  `?theme=dark`; o painel contido e a busca com sugestões têm
  `tests/fixtures/contained-sheet.html` — o painel ao lado dentro do elemento, com 480px e
  sem fundo, a pessoa à esquerda dele ainda clicável; por `?side=bottom&tall=1`, o de baixo
  preso ao pé da tela num elemento mais alto que ela, com o fundo só sobre o elemento, a
  página sem crescer e o foco de volta à pessoa; por `?long=1`, no máximo 88% do elemento;
  e as sugestões sob o campo, na largura dele, com a ativa à vista)
- **axe-core** — auditoria de acessibilidade, via `@storybook/addon-a11y` e nos testes
- **smoke-consumer** — instala o tarball num projeto limpo e valida exports,
  declarações, diretiva de cliente e preset

O catálogo verde não prova cobertura de produto: cada fluxo migrado no consumidor
exige evidência própria.

---

## Documentação

| Arquivo | Conteúdo |
|---|---|
| [CLAUDE.md](CLAUDE.md) | diretrizes para agentes, comandos e arquitetura |
| [AGENTS.md](AGENTS.md) | contrato normativo: escopo, fronteiras, proibições |
| [DOMAIN_MODEL.md](DOMAIN_MODEL.md) | **padrões decididos pela PO** — consulta obrigatória |
| [CROSS_STACK_CONVENTIONS.md](CROSS_STACK_CONVENTIONS.md) | instalação, migração e ciclo de versão |
| [docs/design-guide.md](docs/design-guide.md) | critérios visuais |
| [CONTRIBUTING.md](CONTRIBUTING.md) | branches, gates e versionamento |
| [CHANGELOG.md](CHANGELOG.md) | histórico de versões |
| [PLANO_DESIGN_SYSTEM.md](PLANO_DESIGN_SYSTEM.md) | status vivo da adoção nos fronts |
| [MEMORY.md](MEMORY.md) | decisões e armadilhas já encerradas |
| [.claude/skills/release-ds/SKILL.md](.claude/skills/release-ds/SKILL.md) | release (tag `v*`) e consumo nos fronts |

---

## Consumidores

| Repositório | Entrada | Papel |
|---|---|---|
| `hywork-plataform` | `@hywork/ui/platform`, `@hywork/ui/blocks` | admin, configurações, Page Builder |
| `hw-cloud-builder` | `@hywork/ui/builder`, `@hywork/ui/blocks` | intranet vista pelo colaborador (desde a 0.27.0) |

Os demais repositórios do workspace (`hywork-cloud-core-api`, `hycloud-academy`,
`hywork-cloud-autenticator`, `hywork-dora-ai`) são backends, e `hycloud-community`
é um fork do NodeBB — nenhum consome este pacote.
