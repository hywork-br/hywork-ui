# Padrões do produto

Decisões tomadas pela PO em **23/09/2026**, a partir do catálogo comparativo
levantado sobre 63 telas e 664 arquivos do `hywork-plataform`. As escolhas para o portal, de
**16/12/2026**, estão na seção “Portal — escolhas da PO”, no fim deste documento.

**Este documento é normativo.** Antes de criar ou alterar qualquer tela, confira
aqui se o padrão já foi decidido. Divergir de uma linha desta tabela exige
decisão registrada da PO — não é escolha de quem implementa.

Status: `✅ existe` · `🔧 ajustar` · `📋 criar`

### Fonte da verdade — o artefato, não esta página

As escolhas da PO estão no artefato **Catálogo de Divergências**
(claude.ai/artifact/R3pRZxJgiZTsixNC9Jzr1U). Cada opção lá traz as classes
exatas que a amostra reproduz. **Quando esta página e o artefato divergem, vale
o artefato.** Em 29/09/2026 a PO apontou que título, rótulo, estado vazio, abas
e filtros não estavam como ela escolheu: tínhamos traduzido slate-900, slate-800
e gray-400 para os tokens neutros do tema, trocado as abas de largura igual por
abas do tamanho do texto e redesenhado os selects da barra de filtros. Tudo foi
corrigido para o valor literal da escolha.

| Elemento | Opção eleita | Classes da amostra | Componente |
|---|---|---|---|
| Filtro de listagem | A — barra com fundo suave | `flex flex-wrap gap-3 p-4 bg-muted/50 rounded-lg items-end` (fundo trocado por `#edf1f566` em 07/10/2026); campos altura 40, raio 4 | `platform/filter-bar` |
| Título de página | B — 24px · bold · slate-900 | `text-2xl font-bold text-slate-900` | `platform/page-title` |
| Card de item | A — raio 12 · respiro 24 | `Card · rounded-lg p-6` | `core/card`, `core/item-card` |
| Botão de ação principal | A — token do design system | `bg-primary`, raio 6, altura 40 | `core/button` |
| Indicador de status | D — preenchido por cor de estado | `rounded-full bg-emerald-500 px-2.5 py-1 text-white` | `core/badge` |
| Estado vazio | C — respiro 64 · cinza claro | `text-center text-sm text-gray-400 py-16` | `platform/empty-state` |
| Listagem de dados | A — Table do design system | `<Table>` | `core/table`, `platform/data-list` |
| Abas | B — sublinhado | `grid h-12 rounded-none border-b bg-transparent p-0`; abas de largura igual, nunca mais estreitas que o rótulo (quando não cabem, a lista rola — HCK-258, 03/11/2026); ativa na primária, peso 600 | `core/tabs` |
| Modal | D — largo com rolagem | `max-w-4xl max-h-[90vh] overflow-y-auto` | `core/dialog` |
| Carregamento | B — pulso escrito à mão | `bg-gray-200 rounded animate-pulse` | `core/skeleton` |
| Paginação | B — intervalo e setas | "1–20 de 143" + ‹ › | `platform/list-pagination` |
| Trilha de navegação | B — separador em seta | `flex items-center gap-2 text-sm`, separador `›` | `core/breadcrumb` |
| Ações de linha | A — menu suspenso | `<DropdownMenu>` com gatilho de 32px | `platform/row-actions` |
| Rótulo de campo | B — semibold · slate-800 | `text-sm font-semibold text-slate-800` | `core/label` |
| Mensagem de erro | B — red-500 · colado no campo | `text-sm text-red-500` | `core/form-message` |
| Campo de busca | B — arredondado → raio 4 desde 07/10/2026 (Rick) | `rounded-full px-4` → `rounded-sm` | `core/search-input` |
| Área de upload | C — borda 2px · horizontal | `border-2 border-dashed rounded-xl flex items-center gap-4`, respiro 16/32 | `platform/upload-area` |
| Carrossel | A — setas nas laterais | setas circulares de 28px, brancas, com borda, na linha do trilho | `core/carousel` |

Cor literal não entra em componente: os valores acima viram tokens
(`--hw-text-heading`, `--hw-text-label`, `--hw-text-subtle`,
`--hw-status-success-fill`) **com o valor exato da escolha**.

**Exceção registrada no indicador de status (06/10/2026, Rick):** o verde da
escolha fica, mas o texto do selo `positive`/`success` usa `--hw-on-status`
(quase preto) em vez de branco. Branco sobre emerald-500 dá 2,5:1 e reprova a
WCAG AA (4,5:1); o texto escuro dá 7:1. É a mesma correção que os botões de
status já tinham. Os selos `attention`, `negative` e `info` têm fundo escuro e
seguem com texto branco (6,5:1 ou mais).

---

## Cor e token — o design system vence (Rick, 06/10/2026)

Os usuários seguiam relatando que o produto está "tudo muito branco". Na
mesma conversa apareceu a causa de fundo: o contrato dizia que as variáveis da
aplicação venciam as do design system, e o admin mantinha a própria cópia de
`--primary`, `--background` e companhia. Nas palavras do Rick: *"Não tem essa
de 'o plataform vence do DS', isso não tem que acontecer. Se criamos o
hywork-ui pra centralizar tudo isso, ele tem que vencer em todos os pontos. O
design system precisa ser aplicado de forma correta, coerente e eficiente,
sem falhas."*

Três decisões do Rick, de 06/10/2026:

| # | Decisão | Como está no design system |
|---|---|---|
| 1 | **O design system vence.** O consumidor não redefine cor nem token: nada de chave em `theme.extend.colors`, nada de `:root` com variável que sombreia as do design system. | `tokens/core.css` declara todas as variáveis da aplicação; o preset as lê sem fallback; `@hywork/ui/consumer-check` reprova a sobrescrita no CI do consumidor |
| 2 | **Botão principal, aba ativa, anel de foco e link usam a cor do workspace.** Sem cor, ou cor inválida, vale o primário do design system (`200 57% 18%`). O texto sobre a marca é calculado sozinho — desde 07/10/2026 pelo contraste perceptual (APCA), ver "Validação do DS 2.0". | gancho `--hw-brand-primary`, escrito por `brandThemeVars(hex)`; `<BrandTheme>` e `useBrandTheme()` |
| 3 | **Tabelas e listagens são listradas por padrão.** | `Table striped` e `DataList striped`, ligados por padrão |

**O que segue a marca e o que não segue.** A marca é a única cor que o
consumidor informa. Seguem: botão `default` (preenchimento, cursor e clique),
`link`, aba ativa, anel de foco, checkbox, rádio, switch, progresso, slider,
spinner, badge `default`. **Não seguem**: os papéis de estado (sucesso,
atenção, erro, informação), o destrutivo e as escolhas literais da PO que não
eram "primária" — título slate-900, rótulo slate-800, estado vazio gray-400,
badge positivo emerald-500, esqueleto gray-200, seta branca do carrossel.

**A marca sobre o fundo branco.** Uma marca clara (amarelo, verde-limão) passa
no preenchimento — o texto do botão vira escuro — mas não serve como texto ou
linha sobre o branco: a aba ativa e o link ficariam ilegíveis. Por isso há a
tinta da marca (`--primary-ink`): é a própria marca quando ela já tem 4.5:1
sobre o branco, e a marca escurecida, mesma matiz, quando não tem. Aba, link,
anel de foco, borda do checkbox e trilho do switch usam a tinta; preenchimentos
com texto em cima usam a marca. Para o default e para marcas escuras, as duas
são a mesma cor.

**Listras, cursor e seleção.** Três degraus de cinza, cada um vencendo o
anterior: listra `#edf1f5` a 40% (`--hw-table-stripe`, gray-50 até 07/10), cursor gray-100
(`--hw-table-hover`) e linha selecionada gray-200 (`--hw-table-selected`). O
cursor era gray-50 e sumiria nas linhas listradas; a seleção era gray-100 e
empataria com o cursor novo — por isso os dois subiram um degrau.

### Validação do DS 2.0 — ajustes da PO (Luiza, 07/10/2026)

Documento "Design system v2 ajustes", sobre o preview da branch
`docs/design-system-hywork-ui` do Platform. Valores literais, como sempre:

| Ponto | Decisão | Onde está |
|---|---|---|
| Texto do botão sobre a cor do workspace | "A cor do texto do botão deve corresponder à cor de fundo": num workspace laranja o texto escuro não tinha contraste. O texto passa a ser o de **maior contraste perceptual (APCA)** entre branco e slate-900. A WCAG 2 dava escuro para laranja, vermelho e azul médio (o branco fica em 2,8:1–3,7:1 nesses tons); o APCA dá branco, que é como se lê. Amarelo, lima, âmbar e branco seguem com texto escuro. A tinta da marca sobre o branco (aba, link, foco) continua em 4.5:1 | `brandThemeVars` → `--hw-brand-primary-foreground` |
| Menu administrativo | `#edf1f5` — "está tudo muito cinza" | `--hw-color-admin-bg` = `237 241 245` (cabeçalho e menu lateral) |
| Cor de borda | `#edf1f5` | `--hw-color-border` = `210 28.6% 94.5%` |
| Fundo do filtro | `#edf1f566` (`#edf1f5` a 40%) | `--hw-filter-surface`, classe `bg-hw-filter-surface` |
| Fundo de tabela/listagem | `#edf1f566` | `--hw-table-surface` (cabeçalho e rodapé) e `--hw-table-stripe` (listra) |

Os tokens a 40% trazem o alfa no próprio valor (`237 241 245 / 0.4`): sobre o
branco dão ≈ `#f8f9fb`. Por isso as classes `bg-hw-filter-surface`,
`bg-hw-table-surface` e `bg-hw-table-stripe` não aceitam `/NN`.

Os outros pontos do documento eram de tela, não de componente, e foram
corrigidos no Platform: fundo e card cortado do Analytics, cor do workspace em
Configurações, item selecionado da troca de visualização de Campanhas em cinza
da paleta (`Button` `secondary`) e a capa do formulário de usuário.

---

## Estrutura de tela

### Título de página — 24px, bold

| | |
|---|---|
| Decisão | 24px · peso 700 · slate-900 |
| Token | `--hw-text-2xl` · `--hw-weight-bold` · `--hw-text-heading` (slate-900) |
| Componente | `platform/page-title` |
| Status | ✅ feito |

Substitui as **9 combinações** em uso, que iam de 20px/semibold a 30px/black e
incluíam uma tela com família tipográfica própria (`font-ltwave`).

### Corpo de texto — 14px no admin

| | |
|---|---|
| Decisão | todo texto sem classe de tamanho sai em 14px, altura de linha 20px |
| Token | `--hw-text-body` · `--hw-leading-body` (16px no padrão; 14px em `tokens/platform.css`) |
| Onde | regra base do `body` no `platform-preset` |
| Status | ✅ feito (Rick, 08/10/2026) |

Os controles já eram 14px, mas nada fixava o corpo: com 1rem = 16px, o conteúdo
de card, modal e popover e os textos soltos das telas saíam em 16px ao lado de
campos e botões de 14px. A escala `text-*` não muda — `text-base` continua 16px
e o rem continua 16px, para não encolher espaçamentos, alturas e os valores em
px já escritos.

Quem mostra conteúdo **da intranet** dentro do admin (canvas do Page Builder,
prévias de página) fixa `text-base` no contêiner: a intranet segue com 16px, e o
editor tem de mostrar o que o colaborador vê.

### Título de card — 18px

| | |
|---|---|
| Decisão | `CardTitle` em 18px semibold, o mesmo nível do título de modal |
| Token | `--hw-text-lg` |
| Componente | `core/card` |
| Status | ✅ feito (Rick, 08/10/2026) |

Vinha do shadcn em 24px, o mesmo tamanho do título de página: telas com cards
empilhavam vários títulos de página. Hierarquia agora: página 24, card e modal
18, corpo 14, apoio 12.

### Abas — sublinhado

| | |
|---|---|
| Decisão | altura 48 · a lista ocupa a linha e divide a largura em partes iguais · borda inferior 1px · item ativo com texto na cor primária, peso 600 e indicador de 2px na primária · inativos em cor esmaecida, peso normal · fundo transparente |
| Primária | a marca do workspace, na tinta legível sobre o fundo (`--primary-ink`) — ver "Cor e token" |
| Componente | `core/tabs` |
| Quando não cabem | nenhuma aba fica mais estreita que o próprio rótulo (`minmax(max-content,1fr)`) e a lista rola na horizontal, sem barra aparente e sem perder os 48px; a aba focada (setas, Home, End, Tab ou clique) é trazida inteira para a vista, e a ativa também, ao abrir a página e sempre que muda (por clique, por teclado ou por `value` controlado, como o `?aba=` da URL), pela rolagem da própria lista, sem rolar a página. Quando todas cabem na parte igual (rótulo + 12px de cada lado), nada muda |
| Status | ✅ feito (29/09) — até então as abas tinham o tamanho do texto e o ativo em cor de texto, fora da escolha. Rolagem quando não cabem: correção da HCK-258 (03/11/2026) — até a 0.18.1 a coluna espremia abaixo do rótulo e, com as seis abas do ciclo do DHO, os rótulos se sobrepunham a 390 e 768px |

O formato de pílula sai. 33 dos 59 arquivos que hoje montam abas à mão migram
para este componente.

Como a lista que rola recorta tudo o que passa da própria caixa de conteúdo,
duas peças mudaram de lugar sem mudar de pixel ou de medida. A borda inferior de
1px, que fica fora dessa caixa e cortaria a linha de baixo do indicador de 2px
(ele a cobre com `-mb-px`), passou a ser desenhada por dentro, na mesma cor
`--border` (`shadow-[inset_0_-1px_0_hsl(var(--border))]` no lugar de `border-b
border-border`): em repouso, a imagem é a mesma. O anel de foco (2px de folga e
2px de anel) passou para dentro da aba (`ring-inset`), porque por fora seria
cortado em cima, embaixo e nas pontas: **esta é a única diferença visível
quando as abas cabem**, e só com o foco do teclado. A vertical não muda.

### Modal — largo com rolagem

| | |
|---|---|
| Decisão | largura máxima `max-w-4xl` · altura máxima 90% da viewport · rolagem interna |
| Rodapé | **botões com o tamanho padrão** (altura 40, largura pelo conteúdo), alinhados à direita, espaçamento de 8px entre eles |
| Componente | `core/dialog` |
| Status | ✅ feito — o rodapé esticava os botões ao empilhar |

O que estava errado era o `align-items` padrão do flex em coluna: `stretch`.
Numa tela estreita os botões iam de ponta a ponta, e era esse o "enorme". O
rodapé passou a `items-end`, que devolve a largura ao conteúdo, e o `dialog`
saiu da derivação — a partir de uma decisão de produto, o original do consumidor
deixa de ser a referência.

**O rodapé nunca tem botão de largura total.** Por mais largo que seja o
diálogo, a ação principal mantém a mesma altura e o mesmo respiro horizontal de
qualquer outro botão do produto — o diálogo cresce, o botão não.

Ordem no rodapé: ação secundária (Cancelar) à esquerda da principal.

### Trilha de navegação — separador em seta

| | |
|---|---|
| Decisão | separador `›` · último item em peso 600 e cor de texto principal · demais em cor esmaecida |
| Componente | `core/breadcrumb` |
| Status | ✅ feito — 13 usos no Platform |

---

## Listagem e conteúdo

### Listagem de dados — Table do design system

| | |
|---|---|
| Decisão | tabela do design system, com cabeçalho em 11px maiúsculo e linhas divididas por borda |
| Listras | linhas pares em `#edf1f5` a 40% (PO, 07/10/2026; era gray-50), por padrão; cursor gray-100; selecionada gray-200 (Rick, 06/10/2026) |
| Componente | `core/table`, composto em `platform/data-list` |
| Status | ✅ feito — colunas declaradas, carregamento e vazio embutidos; listras desde a 0.11.0 |

**A maior migração do projeto: 44 telas.** 17 usam `<table>` cru e 27 montam a
listagem com `div` e grid.

### Card de item — raio 12, respiro 24

| | |
|---|---|
| Decisão | raio 12px · respiro interno 24px · borda 1px · **sem sombra** |
| Base | `core/card` — a moldura vale para todo cartão, não só o de listagem |
| Token | `--hw-radius-lg` · `--hw-space-6` · `--hw-color-border` |
| Componente | `core/item-card` |
| Status | ✅ feito |

Substitui **21 implementações**, com raios de 8 a 24px e respiros de 12 a 24px.
Sombra deixa de ser usada para estrutura — fica reservada a sobreposições.

### Indicador de status — preenchido por cor de estado

| | |
|---|---|
| Decisão | pílula preenchida · raio total · texto 12px peso 600 sobre o preenchimento |
| Componente | `core/badge` |
| Status | ✅ feito — componente passou a autoral |

**Os cinco papéis de estado.** Levantamos os 18 valores de status em uso nos dois
frontends e agrupamos por papel semântico. O componente expõe o papel, nunca a
cor — a tela diz `<Badge variant="positive">`, não `<Badge className="bg-green-500">`.

| Papel | Token | Estados que cobre |
|---|---|---|
| `positive` | `--hw-status-success-fill` (emerald-500, o "Ativo" da amostra) | active · published · completed · approved · finished · success |
| `attention` | `--hw-status-warning` | pending · running · scheduled · expired |
| `negative` | `--hw-status-danger` | error · failed · rejected · cancelled |
| `info` | `--hw-status-info` | estados informativos sem juízo de valor |
| `neutral` | `--hw-color-muted` | draft · inactive · archived |

Os quatro tokens de status já existem em `tokens/` e foram calibrados para
contraste: o texto sobre o preenchimento usa `--hw-on-status`, não branco puro —
branco sobre âmbar reprova em contraste, e foi uma das correções da extração.

Estado novo no produto entra em um dos cinco papéis. Se não couber em nenhum,
é sinal de que não é estado — é categoria, e categoria não usa cor de status.

**Sem ponto interno.** A cor já é o indicador; o ponto que existia antes
duplicava a informação e, como só algumas variantes o tinham, produzia dois
desenhos de badge lado a lado na mesma tabela.

**Vale para todas as variantes.** Numa primeira versão preservei `default`,
`secondary` e `outline` como estavam, para não mexer em 107 dos 124 badges.
O resultado na tela de Usuários foi "Ativo" preenchido ao lado de "Inativo"
sem cor e com ponto — a inconsistência que a decisão existia para encerrar.
Só `outline` continua vazado, porque é o que o nome descreve.

`success`, `warning`, `destructive` e `info` seguem válidos como nomes
anteriores dos mesmos papéis.

**Tom suave — para duas colunas de estado na mesma linha** (HCK-136, pedido da
PO em 05/10/2026, proposta de 06/10/2026 aguardando validação). Na tela de
Usuários, "Ativo" (a conta) e "Acesso configurado" (o convite) eram o mesmo
verde lado a lado, e a PO perguntou se a paleta tinha outra variação para
diferenciá-los. Não tinha: `positive` é um verde só. O `Badge` ganhou
`tone="subtle"`:

| Tom | Preenchimento | Texto | Contraste |
|---|---|---|---|
| `solid` (padrão) | a cor do papel (`--hw-status-success-fill` no verde) | `--hw-on-status` no verde, branco nos outros | 6,5:1 a 7:1 |
| `subtle` | a cor do papel a 15% | a tinta do papel (`--hw-status-success` = emerald-700 no verde) | 4,8:1 a 5,5:1 |

A regra: **o estado principal da linha fica no tom cheio; uma segunda coluna de
estado vai inteira no suave** — inclusive os outros papéis dela, para a coluna
não misturar os dois tons. Continua sendo o mesmo papel: o tom não cria um
sexto estado, e não serve para categoria. `neutral`, `outline` e os genéricos
não têm tom.

### Estado vazio — respiro 64, e sem moldura

| | |
|---|---|
| Decisão | centralizado · respiro vertical 64px · texto 14px em gray-400 (`--hw-text-subtle`) |
| Regra | **sem itens, a tabela inteira sai** — cabeçalho incluído |
| Componente | `platform/empty-state` |
| Status | ✅ feito |

Substitui 8 variações, com respiros de 16 a 64px e quatro tons de cinza.

### Paginação — intervalo e setas

| | |
|---|---|
| Decisão | "1–20 de 143" à esquerda, setas anterior/próxima à direita |
| Componente | `platform/list-pagination` |
| Status | ✅ feito — o `core/pagination` numerado segue disponível como primitiva |

A forma eleita é a `smart-pagination`, que hoje existe **fora** do design
system, na tela de Usuários. O `Pagination` atual (numerado) é substituído por
ela — não o contrário.

### Carrossel — setas nas laterais

| | |
|---|---|
| Decisão | setas circulares nas laterais · sem indicadores de posição |
| Decisão (forma) | círculo de 28px, fundo branco, borda do tema, na linha do trilho — não solto fora dele |
| Componente | `core/carousel` (embla) |
| Status | ✅ feito (29/09) — o componente estava registrado como feito, mas só existia dentro do `hywork-plataform` |

As outras 11 implementações escritas à mão migram para este componente.

### Carregamento — pulso

| | |
|---|---|
| Decisão | blocos que imitam o formato do conteúdo, com pulso |
| Componente | `core/skeleton` |
| Status | ✅ feito — pulso em gray-200, como a amostra |

A forma eleita é a versão escrita à mão (`bg-gray-200 rounded animate-pulse`),
não o `Skeleton` atual. O componente do design system é ajustado para entregar
esse resultado; as telas não passam a escrever à mão.

O pulso respeita `prefers-reduced-motion`.

### Ações de linha — menu suspenso

| | |
|---|---|
| Decisão | gatilho de 32px com reticências · menu suspenso |
| Componente | `core/dropdown-menu`, composto em `platform/row-actions` |
| Status | ✅ feito — 4 stories, 4 testes |

Botões soltos na linha saem de uso.

**A exceção é a ação que dá razão à listagem.** Na fila de moderação do fórum,
aprovar e rejeitar são o motivo de a tela existir; escondê-las num menu
acrescenta um clique ao único trabalho que se faz ali. O mesmo vale para um
único botão rotulado, como o "Editar" da tela de addons.

A regra prática: **duas ou mais ações acessórias viram menu; a ação principal
da linha continua botão.** O que a decisão elimina é a fileira de ícones sem
rótulo, cada um de um tamanho, que não diz o que faz até o cursor parar em cima.

---

## Entrada de dados

### Filtro de listagem — barra com fundo suave

| | |
|---|---|
| Decisão | barra horizontal · fundo `#edf1f5` a 40% (PO, 07/10/2026; era neutro a 50%) · raio 12 · respiro 16 · campos alinhados pela base · seleções com forma de campo (altura 40, raio 4) e o nome da dimensão dentro do campo · busca no mesmo raio 4 (Rick, 07/10/2026; era arredondada) |
| Componente | `platform/filter-bar` |
| Status | ✅ feito — 7 stories, 15 testes; 20 implementações migradas |

A anatomia: região de busca (0..n), região de dimensões (0..n), ação de limpar
(aparece quando há filtro ativo).

**Onde este padrão se aplica:** filtro que estreita uma **listagem** — tabela,
grade de cards ou lista — exibido acima dela. É esse o caso que o produto tinha
espalhado em nove formas diferentes.

**Doze implementações migradas:** Usuários, Administração, Lixeira, Campanhas,
Desafios, Submissões, Fontes de Dados, Fonte de Dados (registros), Documentos,
Modelos de página, Reconhecimentos e Logs do Senior (RH/HCM).

Para conferir a lista a qualquer momento, sem depender deste texto:
`grep -rln "<FilterBar" src` no `hywork-plataform`.

### Três casos que este padrão não cobre

Não são pendências nem dívida: são anatomias diferentes, e forçá-las na barra
pioraria a tela. Quem encontrar uma delas **não deve migrá-la**.

| Caso | Exemplo | Por quê |
|---|---|---|
| **Filtro de dashboard** | Analytics de Engajamento, Dashboard Conarh | alimenta gráficos e indicadores, não uma listagem; vive no cabeçalho, junto ao título, e não acima de uma tabela |
| **Busca dentro de diálogo** | inserir colaboradores, adicionar registro | é campo de um formulário modal, não filtro de tela; o padrão próprio ainda não foi decidido |
| **Busca de navegação** | hierarquia, páginas recentes, marketplace | leva a um destino em vez de estreitar um conjunto |
| **Listagem sem dimensão na API** | TV Corporativa | a tela mostra três estados e `GET /tv` só separa o booleano `is_active`: um filtro "Inativas" devolveria os rascunhos junto. Filtrar no cliente parece funcionar até a listagem paginar |

A última linha é a pergunta a fazer antes de implementar um filtro numa tela que
não tem: **a API filtra pela mesma dimensão que a tela mostra?** Se não filtra,
o filtro não entra — e a razão vai escrita no serviço, não só aqui.

### Exceções de tela registradas (Rick, 24/09/2026)

| Tela | Forma | Por quê |
|---|---|---|
| **HyStore** | painel lateral | painel lateral é a forma esperada numa loja; converter para barra reformularia a tela inteira sem ganho |
| **Dashboard Conarh** | barra com colapso | já colapsa os filtros num botão "Filtros (2)"; fica como está |

Composição por slots, nunca por props acumuladas:

```tsx
<FilterBar onClear={clearAll}>
  <FilterBar.Search placeholder="Buscar por nome" value={name} onChange={setName} />
  <FilterBar.Select label="Status" options={statusOptions} value={status} onChange={setStatus} />
</FilterBar>
```

### Paginação — duas formas, um componente

A decisão da PO (intervalo à esquerda, setas à direita) pressupõe que o servidor
saiba o total. Duas listagens do produto não sabem: Notícias só responde se
existe próxima página, e Modelos de página só devolve o número de páginas.

`ListPagination` aceita as duas formas:

| Forma | O servidor sabe | A esquerda mostra |
|---|---|---|
| Contada | `total` e `perPage` | `1–20 de 137 colaboradores` |
| Sequencial | só se há mais (`hasNext`) | `Página 3` |

Derivar um total a partir do número de páginas **não** vale: `totalPages *
perPage` erra na última página, e a listagem passa a mentir a contagem.

### Falha ao carregar uma listagem — estado próprio, ao lado do vazio

| | |
|---|---|
| Decisão | mesma caixa central do estado vazio, título no papel `danger`, detalhe em texto esmaecido, ação opcional |
| Componente | `platform/error-state`, e `DataList` recebe por `error` |
| Status | ✅ feito — 4 stories, 4 testes |

Vazio e erro ocupam o mesmo lugar na tela e dizem coisas diferentes: vazio é um
resultado, erro é uma promessa quebrada. Seis listagens escreviam a própria
linha de erro — de `text-red-500` solto num `colSpan` a um cartão de borda
vermelha — e duas chegaram a usar o estado vazio para isso, o que apaga a falha
no cinza do texto esmaecido.

No `DataList` o erro tem precedência sobre o vazio e sobre as linhas: se a carga
falhou, o que está em tela é velho e não deve ser apresentado como atual.

### Altura da linha — esqueleto e dado medem o mesmo

`DataList` aceita `rowHeight` e aplica a **mesma** classe na linha de esqueleto e
na de dados. É o que impede a listagem de pular quando os dados chegam (critério
P-14). Sem ela a altura vem do conteúdo, e o esqueleto quase sempre sai mais
baixo que a linha real.

Pela mesma razão `minWidth` existe: seis listagens declaravam largura mínima por
conta, cada uma com um valor, para rolar na horizontal em vez de espremer as
colunas.

### Aviso na tela — a forma que o componente já tinha

| | |
|---|---|
| Decisão | raio 6 · respiro 16/12 · texto 14 · ícone fixo no canto, texto recuado |
| Ação | opcional, **à direita** do texto, na mesma linha |
| Componente | `core/alert` |
| Status | ✅ feito — 5 stories, 4 testes |
| Decidido por | Rick, 25/09/2026 |

Esta família **não estava no artefato que a PO validou** — meu levantamento das
telas não a cobriu, e por isso as 18 decisões não a incluíam.

O produto tinha 52 caixas desenhadas à mão em três raios (6, 8 e 12) e cinco
espaçamentos, contra 29 telas usando o componente. E não foi por falta de
variante: as seis — `default`, `info`, `success`, `warning`, `error`,
`destructive` — já existiam e suas cores já resolviam no preset. **Foi adoção.**

`action` é o que faltava de verdade: seis caixas carregavam botão ("Baixar
erros", "Tentar novamente") e não havia onde pô-lo.

### Cor de categoria — fica como está (Rick, 25/09/2026)

Nem toda cor no produto é papel de status. Há mapas que dão uma cor fixa a cada
**categoria**, só para distinguir uma da outra:

```tsx
const TYPE_COLORS = {
  department: "bg-blue-500/10 text-blue-700 ring-blue-500/20",
  team:       "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20",
  unit:       "bg-violet-500/10 text-violet-700 ring-violet-500/20",
};
```

Azul não quer dizer "ok" nem roxo "atenção" — é a mesma função das cores de um
gráfico. São 64 casos em 18 arquivos (tipos de nó da estrutura, tipos de
documento, tipos de app na HyStore, tipos de conteúdo no Academy), mais 18
ladrilhos de ícone com fundo claro.

**Decisão: ficam como estão.** As cores já foram escolhidas e cumprem o que
precisam. Tokenizar exigiria uma paleta de categorias que o design system não
tem e que ninguém pediu.

**Não confundir com status.** Se a cor diz se algo está certo, errado, pendente
ou desligado, ela é papel semântico e usa `Badge` ou `--hw-status-*`.

### Botão de ação principal — token do design system

| | |
|---|---|
| Decisão | cor primária vinda do token · raio 6 · altura 40 |
| Token | `--primary`, derivado da marca do workspace (`--hw-brand-primary`) e, sem ela, de `--hw-color-primary-default`; cursor e clique em `--primary-hover`/`--primary-active` |
| Componente | `core/button` |
| Status | ✅ existe — segue a marca desde a 0.11.0 |

**Elimina os três hex fixos em uso** (`#143748`, `#9333ea`, `#072c66`). Botão
primário nunca carrega cor literal — a cor do workspace chega pelo gancho de
marca, e só por ele (Rick, 06/10/2026).

### Rótulo de campo — semibold

| | |
|---|---|
| Decisão | 14px · peso 600 · slate-800 (`--hw-text-label`) |
| Componente | `core/label` |
| Status | ✅ feito |

Substitui 7 combinações, incluindo um hex fixo (`#111928`) e uma versão em
caixa alta.

### Mensagem de erro — colada ao campo

| | |
|---|---|
| Decisão | 14px · vermelho de erro · sem espaçamento adicional acima |
| Token | `--hw-error-text` (valor eleito: `red-500`) |
| Componente | `core/form-message` |
| Status | ✅ feito — 3 stories, 4 testes |

A escolha visual foi o `text-red-500` literal. No design system esse valor vira
**token**, para que o componente não carregue cor literal — a aparência é a
eleita, a implementação é tokenizada.

### Campo de busca — raio 4, como os demais campos

| | |
|---|---|
| Decisão | altura 40 · **raio 4** · ícone de lupa à esquerda |
| Componente | `core/search-input` |
| Status | ✅ feito — 4 stories, 5 testes |

**Mudou em 07/10/2026 (Rick).** A escolha da PO de 23/09 era raio total, só
para a busca. Na barra de filtros, a pílula ficava ao lado de selects, gatilhos
e botões de raio 4 e destoava de tudo. Agora todo controle do filtro tem o
mesmo raio: campo de texto, busca, select, gatilho de dropdown e botão. Quem
marca o campo como busca é a lupa, não o formato.

A `FilterBar.Search` passou a usá-lo: até então a barra desenhava um `Input`
comum de raio 4, ou seja, o padrão mais visível do produto não seguia a decisão.

Dentro da barra o botão de limpar do campo fica desligado — quem desfaz é o
"Limpar" da barra. Dois botões para a mesma ação, lado a lado, é uma escolha a
mais sem ganho. Solto (num seletor, num diálogo) ele aparece.

**Dentro da barra de filtros:** busca e seleções têm a mesma forma de campo,
raio 4. As seleções seguem a amostra da Opção A do filtro, com o nome da
dimensão dentro. Chips são a Opção B do filtro, que não foi eleita: `FilterBar.Chips`
continua na API só para não quebrar quem o usa, e desenha um select.

### Área de upload — borda 2px, horizontal

| | |
|---|---|
| Decisão | borda tracejada de 2px · raio 16 · ícone à esquerda e texto à direita |
| Componente | `platform/upload-area` |
| Status | ✅ feito — 4 stories, 4 testes |

---

## Componentes novos aguardando o aval da PO

Nasceram para o módulo DHO (decisão D-16 da Fase 0: componente genérico que o
DHO precisa entra aqui, com o protótipo da PO como referência de **estrutura** e
o aval visual dela depois). O visual abaixo é proposta, não escolha: até o aval,
estes componentes não são precedente para outra tela. Quando a PO decidir, a
linha vira uma seção como as de cima, com a data.

**Lançados na 0.13.0 (14/10/2026).** `BarList`, `ProgressRing`, `RatingScale`
e os gráficos de `@hywork/ui/charts` foram lançados na 0.13.0 por decisão do
Rick em 14/10/2026, para o DHO usar a versão publicada em vez de cópias
temporárias. O aval visual da PO segue pendente: lançar não muda o status, e o
visual continua proposta até ela decidir.

| Componente | Camada | Estrutura (do protótipo) | Proposta visual | Status |
|---|---|---|---|---|
| `Banner` | `platform/banner` | HyStore do admin (pedido do Vitor, 16/10/2026): convite para o módulo People no topo da aba e na Comunicação Interna — ícone, título com selo, uma frase, até duas ações | `tone="vendor"`: fundo `vendor-surface` (o azul do guideline, `#104a74`, branco a 9,3:1), texto branco, ícone em `vendor-strong` (laranja, o detalhe), botões `inverse` e `inverse-outline`; `tone="default"`: moldura do card. Raio 12, respiro 24 (20 abaixo de 640px), ícone em quadrado de 48px | 📋 aguardando aval (16/10/2026) — 4 stories, 7 testes |
| `PromoCard` | `platform/promo-card` | Home nova do admin (pedido do Vitor, 16/10/2026): coluna "Descubra" com um convite por vez num carrossel (produto, HyTalks, blog) e o convite no pé do menu lateral — ícone e rótulo, título, uma frase, uma ação no pé | Moldura do card (raio 12, respiro 24, borda de 1px, sem sombra) ou `tone="vendor"` como no `Banner` (azul, ícone laranja); título de 16px que quebra linha, ação na largura e alinhada no pé; `size="compact"` com respiro 16 e ícone de 32px; X de 40px no canto com `onDismiss` | 📋 aguardando aval (16/10/2026) — 4 stories, 10 testes |
| `Stepper` | `core/stepper` | wizard de ciclo: 5 segmentos no topo, preenchidos até o passo atual; lista lateral com número em círculo, ✓ nos anteriores e o atual destacado | segmento de 6px na primária (trilha em `primary/20`, como o `Progress`); linha de 40px, círculo de 28px, atual com fundo `primary/10`, rótulo semibold e círculo preenchido; bloqueado com cadeado e borda tracejada | 📋 aguardando aval (07/10/2026) — 6 stories, 13 testes |
| `DatePicker` | `core/date-picker` | campos "Início" e "Encerramento" do wizard (o protótipo tem só texto dd/mm/aaaa) | campo do `Input` com o botão de calendário à direita; calendário em popover, semana de domingo a sábado, dia de 40px, escolhido na primária, hoje sublinhado | 📋 aguardando aval (07/10/2026) — 6 stories, 30 testes |
| `StatCard` | `core/stat-card` | 4 indicadores no topo da lista de ciclos e dos resultados: ícone, rótulo, valor, nota; chip de variação; um card "em destaque". Validação da PO de 19/10/2026 (HCK-255 C1, HCK-259 L5): ícones coloridos nos contadores e o cartão escuro da nota final, com o percentual, "4,2 / 5,0" ao lado e a barra | moldura do `Card` (raio 12, respiro 24); valor de 24px bold em `--hw-text-heading`; variação nos pares fundo/texto do `Alert` (sucesso, erro, neutro); atenção com fundo e borda de aviso. `iconTone` (0.16.0): quadradinho de 32px no papel de estado, fundo suave e traço — os pares suaves do `Badge` (`hw-status-*` a 15%), aviso em `warning/15`, neutro em `muted`; sem a prop, a primária. `tone="highlight"` (0.16.0): fundo na tinta do texto (`--foreground`), valor na superfície (`--background`), rótulo, detalhe e nota na superfície a 80% (APCA \|Lc\| ≥ 77 nos dois temas; no escuro o par se inverte e o cartão fica claro); ícone com papel preenchido e variação nos pares preenchidos do `Badge`. `valueDetail`: 14px semibold `muted-foreground`, pela linha de base, descendo de linha se faltar espaço. `progress`: barra de 6px, raio total, `primary-ink` sobre `muted` (aviso em `attention`; superfície sobre superfície a 20% no destaque). Com ícone (0.16.1, conferência de 20/10/2026 da HCK-255/HCK-259: em 1280px com o menu aberto, "Acima/Abaixo do esperado" quebravam em 2 linhas e o valor descia 8px): o cabeçalho tem sempre a altura de duas linhas do rótulo (`2 × --hw-leading-sm`, 40px), ícone e rótulo centralizados, e o valor começa na mesma altura em toda a fileira, em todos os tons; o rótulo nunca é cortado (sem `truncate` nem limite de linhas — com três linhas, o cabeçalho cresce); sem ícone, nada muda | 📋 aguardando aval (07/10/2026; tons, detalhe e barra de 19/10/2026) — 20 stories, 22 testes |
| `ChartFrame` | `charts/chart-frame` | moldura de cada gráfico da aba Resultados (HCK-256): título, base "N pessoas", "Como é calculado", rodapé "Baseado na nota final do ciclo", vazio "Sem dados suficientes" | moldura do `Card` (raio 12, respiro 24, sem sombra); título de 18px semibold em `--hw-text-heading`, base 14px e rodapé 12px em `muted-foreground`; "Como é calculado" é botão `ghost` com ícone que abre um popover; esqueleto de 256px; vazio centralizado em 192px | 📋 lançado na 0.13.0 por decisão do Rick em 14/10/2026; o aval visual da PO segue pendente (proposta de 13/10/2026) — 7 stories, 7 testes |
| `RadarChart` | `charts/radar-chart` | "Resultado por competência": líder × autoavaliação, pessoas e "poucos dados" por eixo, clique no eixo | contorno de 2px e preenchimento a 12% na cor da série; ponto de 8px com anel da superfície; grade em `--border`; nome do eixo em 12px medium, nota e marcador em 11px, cada um na sua linha; escala escrita só com anéis a 16px ou mais | 📋 lançado na 0.13.0 por decisão do Rick em 14/10/2026; o aval visual da PO segue pendente (proposta de 13/10/2026) — 8 stories, 10 testes |
| `GroupedBarChart` | `charts/grouped-bar-chart` | "Por pilar" (líder × autoavaliação) e "Comparar ciclos" (atual × comparado, por competência) | na horizontal; barra de 12px, 2px de vão, ponta arredondada (4px) e base reta; valor na ponta em 11px `muted-foreground`; grade vertical em `--border`; a linha inteira ganha o anel de foco | 📋 lançado na 0.13.0 por decisão do Rick em 14/10/2026; o aval visual da PO segue pendente (proposta de 13/10/2026) — 8 stories, 13 testes |
| `LineChart` | `charts/line-chart` | "Evolução": até 6 ciclos encerrados e o atual "parcial"/"provisório" tracejado; marcador de "modelos diferentes" | linha de 2px; ponto de 8px com anel da superfície; provisório vazado, com o trecho até ele tracejado (6/4); marcador em losango; só o último valor escrito; legenda só quando há provisório ou marcador | 📋 lançado na 0.13.0 por decisão do Rick em 14/10/2026; o aval visual da PO segue pendente (proposta de 13/10/2026) — 7 stories, 8 testes |
| `DistributionBar` | `charts/distribution-bar` | "Distribuição dos resultados": 4 faixas somando 100% e o "Ver" de cada faixa | barra de 24px, raio 4 nas pontas, 2px de vão entre as fatias; legenda com rótulo de 14px e, embaixo, "25% · 1 pessoa"; numa linha, em duas ou em uma coluna, nunca 3 + 1; cores das faixas: ver abaixo | 📋 lançado na 0.13.0 por decisão do Rick em 14/10/2026; o aval visual da PO segue pendente (proposta de 13/10/2026) — 9 stories, 15 testes |
| `DistributionBar` com `legend="list"` | `charts/distribution-bar` | "Distribuição dos resultados" do protótipo da HCK-256 (ajuste R7 da validação da PO de 15/10/2026: "Os graficos não ficaram alinhados, sobrando muitos espaços em branco"): a barra e, embaixo, uma linha por faixa com cor, faixa, pessoas, percentual e "Ver"; a linha abre as pessoas da faixa | barra de 12px, raio total, 2px de vão; linha com borda superior em `--border` e 10px de respiro vertical; quadrado de 10px na cor da faixa, rótulo de 14px no espaço livre, nota (`note`, "1 pessoa") em 14px semibold, percentual em 12px `muted-foreground` numa coluna de 44px, alinhado à direita; com `onSelect`, a linha inteira é botão, com `selectLabel` (padrão "Ver", traduzido pelo consumidor) em 12px semibold na tinta da marca (`--primary-ink`), fundo `accent` no hover e o anel de foco; `legend="auto"` segue o padrão | 📋 lançado na 0.15.0 (16/10/2026); aval visual da PO pendente — 2 stories, 5 testes (incluídos na linha de cima) |
| `DonutChart` | `charts/donut-chart` | "Por estrutura organizacional" (HCK-256, ajuste R6 da validação da PO de 15/10/2026: "eu deixaria bem mais próximo do protótipo"): rosca com um segmento por área e, no centro, a média geral com o rótulo "MÉDIA GERAL"; ao lado, a lista de áreas — montada pela tela, com as cores de `donutColors` | SVG puro, viewBox 140, raio 54, traço de 18 (do protótipo), 140px por padrão (`size`); fatias do topo, no sentido horário, separadas por 2px da superfície; trilho neutro (`--muted`) só com soma zero; centro com o valor em 20px extrabold `--hw-text-heading` e o rótulo em 9px (mínimo 10px) bold, caixa alta, `muted-foreground`, crescendo com o `size`; cores pela ordem das séries (`chart-1`, `chart-5`, `chart-2..4`) e, do sexto segmento em diante, a mesma ordem a 55%; com `onSegmentClick`, cada fatia é botão, com o anel de foco em dois arcos de 2px nas bordas da fatia | 📋 lançado na 0.14.0 (15/10/2026); aval visual da PO pendente — 8 stories, 12 testes |
| `BarList` | `core/bar-list` | Etapa 2 do DHO (HCK-255, D1-23 do Rick, 08/10/2026): uma linha por item com rótulo, texto à direita ("92% · 78 de 85") e barra proporcional; linha clicável quando a tela passa `onSelect` | linha de 14px, rótulo em `foreground` e valor em `muted-foreground` com algarismos tabulares; barra de 8px, raio total, na tinta da marca (`--primary-ink`) sobre trilha neutra (`--muted`); linha clicável com cursor `accent` e o anel de foco. Por item (0.16.0, HCK-259 L4, "Média por competência · time vs. empresa"): `marker` é uma marca de 2px na tinta do texto (`--foreground`), 4px acima e abaixo da barra, com contorno de 1px da superfície, na unidade e no denominador do `value`; `tone="attention"` pinta a barra em `--warning` | 📋 lançado na 0.13.0 por decisão do Rick em 14/10/2026; o aval visual da PO segue pendente (proposta de 08/10/2026; marca e atenção de 19/10/2026) — 12 stories, 24 testes |
| `ProgressRing` | `core/progress-ring` | Etapa 2 do DHO (HCK-255, D1-23): o `Progress` em forma de anel, para espaço quadrado — ao lado de um título, dentro de um card | SVG de 48/72/96px, traço de 4/6/8px; arco na tinta da marca (`--primary-ink`), trilha neutra (`--muted`), ponta reta para não exagerar o valor; centro em semibold `--hw-text-heading`, 12/14/18px | 📋 lançado na 0.13.0 por decisão do Rick em 14/10/2026; o aval visual da PO segue pendente (proposta de 08/10/2026) — 8 stories, 11 testes |
| `RatingScale` | `core/rating-scale` | formulário de avaliação do líder (DHO, Etapa 6): uma escala por pergunta, de 1 a 5 ou de 1 a 10 — o RH escolhe no modelo (HCK-235, M1, validação da PO de 19/10/2026) —, com um rótulo por nota e um segundo valor de referência ao lado | notas em linha, cada uma com o número (16px semibold) e o rótulo (12px) dentro; moldura do campo (`hw-field-border`, fundo `hw-field`), raio 8; escolhida preenchida na primária com `primary-foreground` (segue a marca); referência como ponto de 8px no canto da nota; abaixo de 640px só o número, alvo de 44px, e legenda dos extremos; erro na borda das notas, com o `FormMessage` embaixo. Com mais de 5 notas (`labelDisplay="auto"`, 0.16.0; decisão do Rick de 19/10/2026: "as notas de 1 a 10 ficam numa linha, e o rótulo aparece embaixo da nota escolhida, porque os 10 rótulos não cabem lado a lado"): só o número na nota (14px abaixo de 640px, 16px acima), vão de 4px (8px a partir de 640px), alvo de 44px de altura e pelo menos 24px de largura em 320px; embaixo, "N · rótulo" em 14px — da nota sob o cursor ou em foco em `muted-foreground`, da escolhida em `foreground` medium — e, sem nenhuma das duas, a legenda dos extremos | 📋 lançado na 0.13.0 por decisão do Rick em 14/10/2026; o aval visual da PO segue pendente (proposta de 07/10/2026; escala de 10 de 19/10/2026) — 20 stories, 42 testes |
| `Tabs` com `orientation="vertical"` | `core/tabs` | navegação do perfil da pessoa (HCK-308, protótipo de 26/10/2026): abas à esquerda — Perfil & assessment, PDI, Avaliações com o selo "N pendente", Feedbacks —, conteúdo à direita | coluna de 240px e 32px até o conteúdo a partir de 768px; abaixo, a lista vem acima do conteúdo; linha de 44px, raio 4, rótulo à esquerda e o selo à direita; inativa como na horizontal (esmaecida, peso normal), fundo `muted` no cursor; ativa no par suave da marca (`primary-soft`: a marca a 95% de luminosidade, a mesma do `primary-50` do protótipo, e o texto calculado com 4.5:1 sobre ela) e peso 600; setas para cima e para baixo. A horizontal não muda | 📋 aguardando aval (26/10/2026) — 4 stories, 11 testes, 11 de navegador (`tests/fixtures/profile.html`) |
| `DescriptionList` | `core/description-list` | campos de leitura da aba "Perfil & assessment" (HCK-308): rótulo em cima, valor embaixo, grade de 3 colunas com `span` por campo; campo sem valor mostra "—"; o líder só lê | `<dl>`; rótulo de 14px em peso normal na cor secundária (`muted-foreground`) e valor de 14px semibold em `foreground` — validação da PO de 03/11/2026 (Luiza Vieira, HCK-360): "Atualmente o nome do campo e a informação dele ta com o mesmo tipo de fonte (negrito). Precisa diferenciar"; até então o rótulo era semibold em `--hw-text-label`. O rótulo de campo de formulário (`core/label`) não muda. 24px entre colunas e 20px entre linhas; uma coluna abaixo de 640px e, com 3 colunas, duas até 1024px | 📋 peso de rótulo e valor com aval da PO (03/11/2026); grade e espaços aguardando aval (26/10/2026) — 9 stories, 19 testes, 4 de navegador |
| `FileThumbnail` | `core/file-thumbnail` | evidência do PDI na visão do líder e do RH (HCK-360, validação da PO de 03/11/2026: "Incluir a evidência como miniatura"); o card não linka protótipo. O produto mostra arquivo de quatro formas, em 9 telas: **A** — foto grande, sem nome (`h-40` ou `aspect-[4/3]`, `max-w-xs`, `object-cover`): evidências de Campanhas, 1 no admin e 2 na intranet; **B** — linha com quadrado de 40 a 48px, nome e tamanho: `FileUploadZone` de Bases de dados e anexos da Dora; **C** — botão com ícone de 16px, nome e tamanho, sem miniatura: evidência do PDI hoje, 1 no admin e 2 na intranet; **D** — primeira página do documento, por pdf.js: Hydrive | botão com borda de 1px, raio 8, 160px de largura sem passar da largura disponível, fundo `card`, `accent/40` no cursor e o anel de foco; quadro de 4:3 em `muted`; imagem em `object-cover` (forma A); ícone de 32px em `muted-foreground`, por tipo — imagem, PDF, vídeo e clipe nos demais (os da forma C); nome de 14px medium em uma linha com reticências e tamanho de 12px em `muted-foreground` (forma B); esqueleto do `core/skeleton` enquanto a imagem espera | 📋 aguardando aval (03/11/2026) — 17 stories, 44 testes, 16 de navegador (`tests/fixtures/file-thumbnail.html`) |
| `ItemCard` com `orientation="vertical"` | `core/item-card` | grade de cards da lista de Pessoas (HCK-308, protótipo de 26/10/2026): grade `auto-fill` de no mínimo 232px; card com mídia redonda grande, nome numa linha com reticências, descrição, uma linha de estado e o botão de largura total no fim | a moldura do card de item (raio 12, respiro 24, sem sombra — a decisão da PO vence o 24/20/20 do protótipo); coluna centralizada com 14px entre blocos; mídia num quadro de 108px que o `Avatar` preenche, iniciais em 24px semibold; título de 16px semibold numa linha (como o horizontal; o protótipo usa 700); descrição de 14px em `muted-foreground` (o protótipo usa 13px, fora da escala); ações em largura total presas ao pé, alinhadas na fileira. A horizontal não muda (HTML gravado em snapshot) | 📋 aguardando aval (26/10/2026) — 4 stories, 10 testes, 6 de navegador (`tests/fixtures/people.html`) |
| `DataList` com `selection` | `platform/data-list` | aba Pendências do ciclo (HCK-258): pela decisão da PO de 03/11/2026, o RH marca as pessoas na lista e clica em "Enviar lembrete", e "selecionar todas" respeita o filtro de situação. O protótipo não tem seleção. A caixa do cabeçalho cuida só das linhas visíveis; "todas as N" (todas as do filtro, em todas as páginas) é da tela | coluna de 40px à esquerda (o respiro de 24px da célula e a `Checkbox` de 16px, sem respiro à direita), e a célula inteira é o alvo; caixa do cabeçalho com estado misto; linha marcada no cinza de seleção da tabela (`--hw-table-selected`, Rick, 06/10/2026), acima da listra e do cursor, sem mudar a altura da linha; a linha não selecionável mostra a caixa desabilitada; no carregamento, a caixa do cabeçalho fica desabilitada e as linhas ficam sem caixa; vazio e erro não montam a tabela. A ação em massa sobre a seleção é o `SelectionBar` (linha abaixo) | 📋 aguardando aval (03/11/2026) — 6 stories, 21 testes, 9 de navegador (`tests/fixtures/selection.html`) |
| `SelectionBar` | `platform/selection-bar` | ação em massa sobre a seleção de uma listagem (HCK-258; o Rick decidiu centralizar em 03/11/2026): a contagem escrita pela tela ("3 selecionadas", "Todas as 57 pendências selecionadas"), "Selecionar todas as N" ao lado dela, as ações e "Limpar seleção". O produto tinha quatro formas: **A** — aviso informativo (`Alert` `info`) acima da lista, com a contagem, "Limpar seleção" e a ação (Usuários, em Configurações; avaliadores do assistente do ciclo, no DHO); **B** — barra própria com borda na marca a 30% e fundo na marca a 5%, contagem à esquerda, ações `outline` e "Limpar seleção" `ghost` com ×, no lugar da busca (Bases de dados); **C** — botão com a contagem nas ações da tela, só com seleção: "Remover (N)", "Alocar (N)" (pessoas da Estrutura organizacional); **D** — linha de seleção sempre à vista, sem moldura, com a contagem, "Selecionar todas as N" e "Limpar seleção" em link, e a ação à direita desabilitada sem seleção (resultados individuais do ciclo, no DHO: "Exportar selecionados") | a forma **B**, só com tokens: `border-primary/30`, `bg-primary/5`, raio `rounded-md`, respiro 12/8, contagem em 14px medium, ações `size="sm"` com 8px entre elas, "Limpar seleção" `ghost` com × no fim; 16px até a listagem. Sem seleção, a barra fica invisível no lugar dela (a listagem não pula) ou, com `persistent`, à vista sem a moldura da marca, com as ações desabilitadas e "Limpar seleção" invisível no lugar (as ações não mudam de largura ao marcar) — o que cobre a forma D. Abaixo de 640px, a contagem tem uma faixa de duas linhas e as ações descem para a linha de baixo, para a altura não depender do texto. A contagem é anunciada numa região viva educada; ao limpar, o foco fica na barra | ✅ forma B escolhida (Rick, 03/11/2026) — 10 stories (com *Opções*, as quatro formas lado a lado), 15 testes, 5 de navegador (`tests/fixtures/selection.html`) |
| `ChoiceCard` | `core/choice-card` | janela "Adicionar quiz ao módulo" do Academy (HCK-390, protótipo de 11/11/2026): dois cartões de origem ("Criar um quiz novo", "Usar um quiz da biblioteca") e a lista de quizzes da biblioteca, com "em quantas trilhas" à direita e o rascunho desabilitado com "Publique o quiz para vincular". O admin faz o cartão de escolha de três formas, em 8 grupos de 6 arquivos: **A** — cartão de 1px, raio 8, respiro 16, rádio no topo à esquerda, título e descrição, marcado com `border-primary bg-primary/5`, travado a 70%: assistente de ciclo do DHO, 5 grupos (avaliadores, público, modelo, tipo de avaliação, fórmula da nota); **B** — cartão de 2px: a janela do quiz, em linha de lista (raio 8, 16/12, centralizada, texto à direita) e em cartão grande (raio 12, respiro 20, título de 16px bold); **C** — botão sem rádio, borda tracejada de 2px, raio 16, respiro 48, ícone de 64px e título de 24px centralizados: tipo de conteúdo do Academy (Curso ou Trilha) | a forma **A**, a mais comum: `RadioGroupItem` dentro de um `<label>` com borda de 1px em `border`, raio 8 (`rounded-lg`), respiro 16, 12px entre rádio e texto; título de 14px semibold em `foreground`, descrição de 14px em `muted-foreground`, `meta` (linha extra: resumo ou `Badge`) em 14px `foreground`, `aside` em 12px `muted-foreground` numa linha à direita, `icon` de 20px num quadrado de 40px em `muted` com a tinta da marca. Marcado: borda na tinta da marca (`primary-ink`, que mantém 3:1 sobre o branco com marca clara; as telas usam `primary`) e fundo da marca a 5%. Cursor: `accent/40` fora do marcado. Foco: o anel de foco no cartão inteiro. Desabilitado (a opção ou o grupo): 60% e cursor bloqueado. Os estados saem do próprio rádio por CSS (`has-[…]`): a tela não passa `isSelected` | 📋 aguardando aval (11/11/2026) — 7 stories, 8 testes |
| `SearchCombobox` | `platform/search-combobox` | busca do elemento Organograma do Page Builder (HCK-435, protótipo v3 de 17/11/2026): por nome, cargo ou área, com sugestões abaixo do campo — pessoa com avatar, nome e "cargo, área"; área com ícone, nome e "tipo, N pessoas" — que levam até a pessoa ou a área. É a "busca de navegação" das exceções da `FilterBar`: leva a um destino, não estreita um conjunto. Entrou no design system por decisão do Rick (17/11/2026: "siga o design system") | o `SearchInput` do core, sem mudança (lupa, altura 40, raio 4); lista 6px abaixo, na largura do campo (mínimo 300px), raio 8, borda, `bg-popover`, `shadow-md`, respiro 4, até 340px com rolagem; linha de 44px de altura mínima, respiro 8, raio 4, `muted` na ativa e no cursor, com o conteúdo desenhado pela tela; sem resultado, "Nada encontrado para “…”." em 14px `muted-foreground` | 📋 aguardando aval (17/11/2026) — 5 stories, 11 testes, 1 de navegador (`tests/fixtures/contained-sheet.html`) |
| `ContainedSheet` | `platform/contained-sheet` | painel da pessoa e folha de filtros do celular do elemento Organograma (HCK-435, protótipo v3 de 17/11/2026, validado: no computador e no tablet o painel não escurece a página; no celular, painel inferior com fundo escurecido). O `Sheet` do core abre em portal no `<body>`: no editor do Page Builder, cobriria o editor | abre dentro do elemento (o primeiro ancestral `relative`), sem portal. Ao lado: altura do elemento, até 480px, borda à esquerda, `shadow-lg`, sem fundo e não modal — o resto segue clicável e não fecha o painel. Embaixo: largura do elemento, até 88% dele e da tela, raio 16 em cima, alça de 40×4 em `muted-foreground/30`, fundo `hw-overlay/80` (o do `Sheet`) só sobre o elemento, modal, preso ao pé da tela enquanto o elemento está à vista. Botão Fechar fantasma de 40px (44px embaixo) no canto, sobre `background/90`; entrada de 200ms, desligada com movimento reduzido | 📋 aguardando aval (17/11/2026) — 4 stories, 14 testes, 3 de navegador (`tests/fixtures/contained-sheet.html`) |

`DatePicker` entra em `core` porque os dois consumidores têm campo de data (34
arquivos do Platform e 8 do Builder com `type="date"`, levantados em 07/10). `Stepper`, `BarList` e `DescriptionList` nasceram em
`platform` e subiram para `core` na 0.27.0, quando o People do portal passou a
usá-los (HCK-137). `ProgressRing` entra em `core` ao lado do `Progress`, de que é a
forma em anel: é primitiva, sem noção de tarefa.

A orientação vertical entra no `core/tabs` existente, sem export novo: a API e
a anatomia são as das abas, e o Radix já tem `orientation`. Todo estilo dela vive
sob `data-[orientation=vertical]:`, e um teste prova que nenhuma classe nova
alcança a horizontal. A `DescriptionList` (o plataform escreve `<dl>` à mão em 15 arquivos, em três formas — rótulo em
cima, rótulo à esquerda com valor à direita, e em linha) substitui as três.

Ficam fora do `ChoiceCard` o rádio solto, sem cartão (modo do MFA em Segurança, visibilidade do resultado no
assistente de ciclo, tipo e unidade-pai na Estrutura organizacional), os métodos
do MFA, que são caixas de seleção, e a escala da prévia do formulário de
avaliação do DHO, que é o `RatingScale`. **Perguntas para a PO:** (1) a forma A
vale como padrão do cartão de escolha, com borda de 1px, ou o 2px da janela do
quiz? (2) No protótipo, os cartões de origem do quiz não têm o rádio (é um botão
pressionado) e a lista da biblioteca tem: a proposta põe o rádio nos dois, para
que todo cartão de escolha diga que é uma escolha única. (3) A escolha de Curso ou
Trilha do Academy deixa o cartão grande, tracejado e centralizado e passa ao
cartão com ícone; manter a forma C seria uma variante só para ela.

`SearchCombobox` e `ContainedSheet` ficam em `platform`: o primeiro uso é o
elemento Organograma, no admin. O `ContainedSheet` não estende o `Sheet`: o
`Sheet` é derivado da captura e a anatomia é outra — sem portal, ao lado sem
fundo e sem fechar ao clicar fora, embaixo preso ao pé da tela, com alça. Os dois
usam o mesmo Radix Dialog, e o `SheetTitle` serve de título nos dois. A busca
compõe o `SearchInput` em vez do `Command` (cmdk), que filtra sozinho, não fecha
e desenha outro campo. Um Esc numa busca com sugestões abertas fecha as sugestões,
não o painel.

`BarList` e `ProgressRing` seguem a marca como o `Progress` (ver "O que segue a
marca"), pela tinta, porque são linha sobre o fundo. A trilha é neutra
(`--muted`), como pedido na D1-23, e não `primary/20` como a do `Progress`.

O `Progress` ganhou na 0.16.0 a mesma marca de referência do `BarList`
(`marker`, `markerLabel`) e `tone="attention"` (preenchimento em `--warning`,
trilha em `warning/20`), para a barra por competência do resultado individual
(HCK-259, L6: "a barra mostra a nota final da competência, e uma marca mostra a
autoavaliação"). Por isso deixou de ser derivado e passou a autoral
(`authoredNames`): a captura corta tudo o que passa da barra. Sem `marker` e sem
`tone`, a barra é a mesma da captura. A marca é proposta, como a do `BarList`.

### Gráficos — `@hywork/ui/charts` (D1-23, Rick, 13/10/2026)

Os gráficos da Etapa 3 do DHO nascem aqui, por decisão do Rick, e não no
plataform. Na época era uma exceção consciente à "regra do segundo consumidor" do
`AGENTS.md` §2, porque hoje só o admin os usa. Desde 26/10/2026 a regra decide só
a subida para `core/`, e componente genérico de um só consumidor já nasce aqui:
deixou de ser exceção. Para não impor o `recharts` a quem não
desenha gráfico, eles vivem numa **entrada própria**, `@hywork/ui/charts`, a
única que importa o `recharts` (peer opcional, `>=3.1 <4`). `platform` e
`builder` não o carregam — o `smoke:consumer` e `scripts/charts-entry.test.mjs`
conferem. Barras horizontais de uma série só não entram aqui: são o `BarList`.

A API é genérica: séries, categorias, valores **já arredondados**, textos
prontos ("4 pessoas", "poucos dados", "Provisório") e `onSelect(id)`. O
gráfico não sabe o que é ciclo, pessoa ou competência. O formatador vem por
prop (padrão `Intl` pt-BR). Cada gráfico tem a tabela do leitor de tela, o
desenho fica fora da árvore de acessibilidade, o que se escolhe tem botão de
teclado com anel de foco, e `prefers-reduced-motion` desliga a animação (de
400ms). Com `width` fixo, o gráfico não mede nem anima: é o modo de impressão
(o PDF da HCK-257 sai pela impressão do navegador).

O **radar vira barras agrupadas** com menos de três eixos (a história pede) e
abaixo de 360px de largura, onde os nomes dos eixos espremem o desenho até ele
não se ler. É decisão de comportamento do componente, não da tela.

**Pendências para o aval da PO:**

| Ponto | Proposta | Por quê |
|---|---|---|
| Cores das duas séries | `--chart-1` (azul-marinho, o primário) e `--chart-5` (azul-claro); `--chart-2..4` vêm depois | `--chart-2`, `--chart-3` e `--chart-4` são verde, âmbar e vermelho e, ao lado de um resultado, parecem estado. O validador de paleta aprova o par (ΔE 36 em deuteranopia, 37 em visão normal), mas aponta `--chart-1` fora da faixa de luminosidade e abaixo do croma mínimo (lê como quase cinza-escuro) e `--chart-5` a 2,79:1 sobre o branco, abaixo de 3:1. O alívio exigido está lá: legenda, valor escrito e tabela. A paleta de gráficos em si é decisão da PO |
| **Cor de cada faixa** da distribuição | rampa de `--chart-1`, da faixa mais baixa (40%) à mais alta (100%) | É decisão de produto. A rampa passa nos checks de rampa ordinal (luminosidade monotônica, degraus visíveis, a mais clara a 2,19:1) e não usa verde, âmbar nem vermelho que leiam como "ruim" e "bom". `color` aceita um token `chart-1..5` por faixa, nunca uma cor livre: é a porta para a escolha da PO e cai quando ela virar o padrão (o `AGENTS.md` §8 proíbe cor escolhida pela tela) |
| A marca do workspace | os gráficos **não** seguem a marca | Cor de série é identidade, não ação; como os papéis de estado, fica igual em todo workspace. A tinta da marca segue só no anel de foco |

`RatingScale` entra em `core` porque o Builder vai usá-la na fase da intranet do
DHO, com a mesma anatomia. É um grupo de rádio com teclado próprio (setas mudam
e marcam, Home/End), não o `RadioGroup` do Radix: a escala precisa de
`readOnly` focável e de marcar na tecla rápida, e o Radix não tem nem um nem
outro. O `RadioGroup` recebeu a correção das setas na mesma entrega.

---

## Espaçamento entre os padrões

Os padrões que emolduram uma listagem carregam o próprio respiro, para não
depender de a tela lembrar:

| Padrão | Respiro | Por quê |
|---|---|---|
| `FilterBar` | `mb-6` (24px) | precede a listagem |
| `ListPagination` | `mt-6` (24px) | sucede a listagem |
| `PageTitle` | `mb-6` (24px) | precede o conteúdo |

Sobrescrevível por `className` quando o layout já cuida do espaçamento —
`<FilterBar className="mb-0">`.

**Por que no componente e não na tela:** a barra de filtros sem respiro cola na
tabela, e foi exatamente o que aconteceu na primeira tela migrada. Espaçamento
que depende de cada tela lembrar é espaçamento que diverge.

## Definições de responsividade

Não são escolha entre opções existentes: são regras a definir uma vez e aplicar
ao componente. **A página nunca decide** — se decidir, a divergência volta.

| Componente | A definir |
|---|---|
| `data-list` | abaixo de qual largura a tabela vira lista e quais colunas sobrevivem |
| `filter-bar` | se colapsa em "Filtros (2)" e a partir de qual largura |
| `dialog` | se ocupa a tela inteira em telas estreitas |
| `tabs` | rolam na horizontal desde a correção da sobreposição (HCK-258, 03/11/2026), com a aba focada e a ativa trazidas à vista; virar seletor em tela estreita segue a definir |
| `carousel` | quantos itens por largura e se os controles mudam |
| `row-actions` | se o menu vira folha inferior em telas estreitas |

---

## Regras de uso

Casos em que mais de uma forma continua válida, mas a escolha deixa de ser da
página e passa a ter regra escrita.

| Tema | Regra a definir |
|---|---|
| Carregamento | quando usar skeleton (formato conhecido) e quando usar spinner (ação pontual) |
| Paginação | a partir de quantos itens a listagem pagina |
| Estado vazio | quando basta a frase e quando cabe ação sugerida |

---

## Histórico

| Data | O que mudou |
|---|---|
| 23/09/2026 | 18 padrões decididos pela PO a partir do catálogo comparativo |
| 06/10/2026 | Rick: o design system vence em cor e token; a marca do workspace é a única entrada de cor; tabelas listradas por padrão |
| 06/10/2026 | HCK-136: `Badge` com tom suave para a segunda coluna de estado da linha (pedido da PO de 05/10; aguardando validação) |
| 07/10/2026 | `Stepper`, `DatePicker` e `StatCard` entram como proposta para o DHO, aguardando o aval visual da PO |
| 07/10/2026 | Rick: o campo de busca deixa o raio total e passa ao raio 4 dos campos, selects e botões do filtro |
| 07/10/2026 | Validação do DS 2.0 pela PO: texto sobre a marca pelo contraste perceptual (APCA); `#edf1f5` no cabeçalho e menu do admin e na borda; `#edf1f5` a 40% no filtro e no cabeçalho/listra da tabela |
| 07/10/2026 | `RatingScale` entra como proposta para o formulário de avaliação do DHO, aguardando o aval visual da PO |
| 08/10/2026 | `BarList` e `ProgressRing` entram como proposta para a Etapa 2 do DHO (HCK-255, D1-23), aguardando o aval visual da PO; o `Progress` passa a expor `aria-valuenow` |
| 13/10/2026 | Gráficos da Etapa 3 do DHO (HCK-256, D1-23) em `@hywork/ui/charts`: `ChartFrame`, `RadarChart`, `GroupedBarChart`, `LineChart` e `DistributionBar`, aguardando o aval visual da PO e a escolha das cores das faixas |
| 14/10/2026 | 0.13.0: `BarList`, `ProgressRing`, `RatingScale` e os gráficos de `@hywork/ui/charts` lançados por decisão do Rick; o aval visual da PO segue pendente. O botão de fechar do `Sheet` e do `Dialog` passa a se chamar "Fechar" (`closeLabel`) |
| 15/10/2026 | `DonutChart` entra em `@hywork/ui/charts` (lançado na 0.14.0) como proposta para o bloco "Por estrutura organizacional" da HCK-256 (ajuste R6 da validação da PO: mais próximo do protótipo), aguardando o aval visual da PO |
| 16/10/2026 | `DistributionBar` ganha `legend="list"` (com `selectLabel`) como proposta para o bloco "Distribuição dos resultados" da HCK-256 (ajuste R7 da validação da PO: a legenda em 2×2 deixava o card ~128px mais baixo que "Evolução"); `legend="auto"` segue o padrão; aguardando o aval visual da PO |
| 19/10/2026 | Validação da PO do DHO (HCK-255, HCK-259, HCK-235), decisões do Rick: `StatCard` com `iconTone`, `tone="highlight"`, `valueDetail` e `progress`; `Progress` e `BarList` com marca de referência (`marker`) e `tone="attention"` — o `Progress` passa a autoral; `RatingScale` com `labelDisplay` para a escala de 1 a 10. Propostas, aguardando o aval visual da PO |
| 03/11/2026 | HCK-258, decisões do Rick: a ação em massa sobre a seleção vira componente do design system (`SelectionBar`), com a forma B (Bases de dados) como proposta, aguardando o aval da PO; o estado misto da `Checkbox` passa a ser preenchido como o marcado, com um traço no lugar do ✓. O `DataList` ganha `selection` (proposta) |
| 03/11/2026 | HCK-258: o Rick escolheu a forma B (barra com a moldura da marca, de Bases de dados) como padrão da `SelectionBar`, sem esperar a PO. A barra à vista sem seleção (`persistent`) segue a sugestão até a PO dizer outra coisa; a barra presa no topo ao rolar ainda não existe e espera a PO |
| 11/11/2026 | HCK-388 (quizzes do Academy): o `Textarea` ganha o contador de caracteres, pedido no card da PO para o enunciado ("até 1.000 caracteres, com contador"). Com `showCount` e `maxLength`, mostra "N / 1.000 caracteres" abaixo do campo, alinhado ao fim, com o texto auxiliar do `FormDescription`; `countLabel` troca "caracteres". O `Textarea` passa a autoral. Sem `showCount`, ele é o mesmo da captura |
| 11/11/2026 | HCK-390 (janela de vínculo do quiz): o `Stepper` horizontal ganha `showLabels` — número (✓ quando concluído) e nome sob cada segmento, para janelas sem a lista lateral que nomeia os passos, como no protótipo ("1 Origem › 2 Escolher quiz › 3 Regras no módulo"). Sem `showLabels`, a trilha segue igual. Proposta, como o resto do `Stepper` |
| 11/11/2026 | HCK-390 (quiz no módulo da trilha): `ChoiceCard` entra como proposta para o cartão de escolha (rádio), na forma mais comum do admin (a do assistente de ciclo do DHO), para substituir 8 grupos montados à mão em 6 arquivos; aguardando o aval visual da PO |
| 18/12/2026 | HCK-917 (enquete e quiz no portal e no construtor): entram como proposta, com a estrutura do protótipo do épico HCK-565, o `InteractionCard` (tipo, selos, título, capa, botões e rodapé depois de um filete) e o `AnswerOptions` (opção única ou múltipla, a linha inteira marca), em `builder/`. O `RowListItem` ganha `icon`, `iconTone`, `eyebrow` e `wrapTitle`; o `BarList`, `detail` abaixo da barra. Moldura, borda, selo e cor são os da HCK-137. Aguardando o aval visual da PO |

---

## Portal — escolhas da PO (Luiza, 16/12/2026, HCK-137)

Valem para o `hw-cloud-builder`. Saíram da votação **Catálogo de divergências do portal**
(claude.ai/artifact/Aepupoymaj5uSWrbpp4We9): 60 elementos, 46 com um visual do próprio portal e 14
com o componente já existente aqui. Nos 16 marcados com ≠, o portal fica diferente do que a PO
escolheu para o admin: o comportamento é o mesmo e o visual do portal nasce em `src/builder/`.

Status de todos: ✅ em `@hywork/ui/builder` desde a 0.27.0. `ItemCard`, `StatCard`, `Podium`,
`ChoiceCard` e `FileThumbnail` subiram para `core/`: o portal é o segundo consumidor.

**Regras que valem para a tabela inteira**

- **Cor fixa da amostra vira a cor do cliente** (Rick, 16/12/2026): barra preta, destaque laranja,
  botão rosa. Vale o formato. Erro, estado e cor de categoria não mudam.
- **Janela tem duas formas** (Rick, 16/12/2026): aviso e confirmação usam a opção E; formulário e
  lista usam o mesmo fundo, canto e botões, com título no topo, botão de fechar, rolagem por dentro,
  Cancelar e Salvar no rodapé e largura conforme o conteúdo.
- **O padrão é o ponto de partida; a configuração do administrador no construtor de páginas fica por
  cima** (Rick, 16/12/2026). Quem junta os dois é `@hywork/ui/blocks`.
- As classes são da amostra votada. Cor literal vira token ao criar o componente.


### Portal: listas e busca

| Elemento | Escolha | Observação | Classes da amostra | Base |
|---|---|---|---|---|
| Filtro de listagem ≠ | E: Caixa cinza com o nome em cima de cada campo |  | `rounded-xl border border-slate-100 bg-slate-50 p-4 > grid gap-4 lg:grid-cols-2 xl:grid-cols-4; select h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700` | `platform/filter-bar` |
| Campo de busca ≠ | A: Pílula com lupa e borda cinza |  | `h-10 rounded-full border-slate-200 pl-9 text-sm (Documentos); Academy h-9 rounded-full border-border/70 pl-9 w-64; Galeria h-10 w-[280px] rounded-full pl-9` | `core/search-input` |
| Listagem em tabela ≠ | E: Linhas altas, sem colunas de verdade | campo do tipo pessoa mostra a foto, como na opção A | `overflow-x-auto rounded-xl border border-slate-100 bg-white; cabeçalho grid min-w-[900px] grid-cols-[190px_210px_1fr_260px] gap-4 bg-slate-50 px-4 py-4 text-xs font-semibold text-slate-500; linhas divide-y divide-slate-100 px-4 py-4` | `core/table` |
| Listagem em linhas | A: Só um filete entre as linhas |  | `divide-y; item flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between (título text-sm font-bold, apoio text-xs text-[#64748B])` | novo |
| Paginação ≠ | C: Botões Anterior e Próxima com texto |  | `flex flex-col gap-3 border-t border-slate-100 px-5 py-4 text-xs font-semibold text-slate-500 sm:flex-row sm:items-center sm:justify-between; botões outline sm h-8 rounded-lg px-3 text-xs; página atual rounded-lg bg-slate-50 px-3 py-1` | `platform/list-pagination` |
| Seletor de visualização | B: Trilho cinza só com ícones |  | `flex h-10 shrink-0 items-center gap-1 rounded-xl bg-gray-100 p-1; botão h-8 w-8 rounded-lg; ativo bg-white text-gray-900 shadow-sm` | `platform/icon-radio-group` |
| Estado vazio ≠ | D: Caixa com borda e ícone apagado |  | `flex min-h-[190px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center; título text-sm font-bold text-slate-800; apoio text-xs text-slate-400` | `platform/empty-state` |
| Carregamento ≠ | B: Blocos bem claros, com borda |  | `animate-pulse rounded bg-slate-100 (Documentos admin); h-24 animate-pulse rounded-lg border border-[#EEF2F6] bg-[#F8FAFC] (Documentos colaborador); h-12 animate-pulse rounded-lg bg-muted (Ranking); rounded-md bg-gray-200 animate-pulse (Hydrive)` | `core/skeleton` |
| Falha ao carregar | F: Ícone em quadrado rosa de vidro |  | `td p-16 text-center; ícone num quadrado w-14 h-14 rounded-2xl bg-red-50/60 backdrop-blur-sm border border-red-100/40; título text-sm font-semibold text-gray-700; botão Button outline sm h-9 text-xs rounded-xl bg-white/50` | `platform/error-state` |

### Portal: cards

| Elemento | Escolha | Observação | Classes da amostra | Base |
|---|---|---|---|---|
| Moldura do card ≠ | C: Canto de 16, sem borda, sombra leve |  | `rounded-2xl border-0 shadow-sm (sobre o Card: bg-card text-card-foreground) + CardContent p-6` | `core/card` |
| Card de notícia | B: Capa grande, categoria sobre a foto | a opção A é o formato de lista e fica | `flex flex-col overflow-hidden cursor-pointer shadow-sm; raio 8px, borda 0, capa de 200px com categoria em pílula branca sobre a foto, p-4, título 16px semibold` | novo |
| Card com capa | A: Foto no card todo, texto branco por cima |  | `Card group aspect-[16/9] overflow-hidden rounded-2xl border border-border/60 shadow-sm; degradê from-black/75 via-black/40 to-black/10; selos brancos rounded-full; barra de progresso h-2` | novo |
| Card de pessoa | design system: Foto redonda grande, nome e botão de contorno |  | — | `core/item-card` |
| Pessoa em lista | A: Foto de 32, botão rosa pequeno | botão na cor do cliente (Rick, 16/12/2026) | `flex items-center gap-2 py-2 px-1 rounded-lg hover:bg-gray-50; foto size-8; fallback bg-pink-600; botão rounded-md bg-pink-600 px-2 py-1 text-xs` | novo |
| Card de número | design system: Ícone e nome em cima, número embaixo |  | — | `core/stat-card` |
| Ranking e pódio | design system: Pódio com o primeiro na cor do cliente, os outros em cinza |  | — | `core/podium` |
| Card de documento | A: Prévia grande em fundo creme | em lista ou visualização menor, opção C (`layout="list"`: ícone à esquerda, nome, contagem e selo) | `group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white hover:border-orange-200 hover:shadow-xl; prévia aspect-[4/3] rounded-md bg-[#FFF9F0]; rodapé min-h-[60px] border-t px-3 py-2.5; nome text-[13px] font-bold` | `core/file-thumbnail` |
| Card de reconhecimento | D: Foto em estilo polaroid |  | `p-4 bg-white shadow-sm rounded-md ring-1 ring-gray-100; polaroid bg-white p-2 shadow-lg rotate-1 border border-gray-200 rounded-sm com foto w-32 h-32 rounded-sm` | novo |
| Card de evento | A: Barra colorida, com categoria e data em selos |  | `group flex items-start gap-x-3 rounded-xl px-3 py-3.5 (sm: rounded-2xl px-4 py-3); fundo hoverColor #f3f4f6; barra w-1 rounded-full na cor da categoria; título text-sm font-semibold; categoria e data em pílulas text-[11px]` | novo |
| Foto de perfil | C: Borda branca grossa, iniciais em fundo escuro |  | `UserAvatar size 144 border-[6px] border-white shadow-[0_18px_40px_rgba(15,23,42,0.16)]; fallback com fundo na cor primária do workspace e texto branco` | `core/avatar` |

### Portal: blocos da página e interação

| Elemento | Escolha | Observação | Classes da amostra | Base |
|---|---|---|---|---|
| Moldura do bloco | A: Fundo branco, canto de 8, sem borda, respiro de 24 |  | `style: background #ffffff; border-radius 8px; padding 24px; sem borda, sem sombra` | `core/card` |
| Cabeçalho do bloco | C: Título de 20 com linha de apoio e link com seta |  | `flex items-center justify-between gap-3; h2 text-xl font-bold tracking-tight; link min-h-11 font-semibold` | novo |
| Carrossel ≠ | A: Setas sobre o conteúdo, indicador embaixo |  | `seta: absolute left-2/right-2 z-10 flex h-8 w-8 rounded-full bg-white/55 shadow-md, ícone 18px; indicador: h 8px, ativo 24px na cor de destaque (#ec4899), inativo 8px #d1d5db, gap-1.5 mt-4` | `core/carousel` |
| Curtir e reagir | D: Coração sobre a foto, em fundo escuro |  | `cartão: h-8 bg-black/50 texto branco 10px; pasta: h-7 w-7 bg-slate-50; visualização: h-10 w-10 bg-slate-100, curtido bg-red-50 text-red-500` | novo |
| Comentário | A: Cartão cinza com Gostei e Responder |  | `item: rounded-lg bg-gray-50 p-3, avatar 36px (resposta 30px, sem fundo), nome text-sm semibold, tempo text-xs text-gray-500; campo: rounded-2xl border border-gray-200 bg-gray-50 py-1 pl-4 pr-1, enviar ícone azul 20px` | novo |
| Lista de quem curtiu | A: Janela com abas por reação |  | `popover w-96 (no celular, folha de baixo); abas h-11 text-sm semibold com sublinhado; linha flex items-center gap-3 rounded-lg p-1.5; avatar 40px com ícone da reação 18px` | novo |
| Formato da data | C: 12 de mar. 2026 às 14:30 | data sem hora usa o mesmo formato, sem “às” | `date-fns formatDate(..., "d 'de' MMM'.' yyyy 'às' HH:mm"), text-[13px] sm:text-xs text-gray-500` | `core/date-picker` |
| Conteúdo sem capa | A: Foto genérica de banco de imagens |  | `getImageWithFallback: URL fixa do Unsplash (escritório/notícia) para qualquer notícia sem capa` | novo |
| Foto em tela cheia | D: Fundo claro, atividade ao lado |  | `fixed inset-0 bg-slate-100/95 backdrop-blur-sm; cartão rounded-2xl border bg-white shadow-2xl, grade [imagem / 390px]; setas brancas com anel p-2 shadow-md` | novo |

### Portal: estrutura da tela

| Elemento | Escolha | Observação | Classes da amostra | Base |
|---|---|---|---|---|
| Título da página ≠ | D: 24, com uma linha embaixo |  | `wrapper: mb-6 border-b border-slate-100 pb-5; título: text-2xl font-bold tracking-normal text-slate-900; subtítulo: mt-1 text-sm font-medium text-slate-500` | `platform/page-title` |
| Trilha de navegação ≠ | D: Seta redonda e nome em cinza-azulado |  | `flex min-w-0 items-center gap-2 text-sm font-semibold text-slate-400; voltar: rounded-full p-1 text-slate-500 hover:bg-slate-100; último nível: font-bold text-slate-700` | `core/breadcrumb` |
| Voltar | E: Texto escuro em negrito, com seta |  | `flex items-center gap-1 text-sm font-semibold text-foreground hover:underline` | `core/button` |
| Abas ≠ | C: Pílulas soltas |  | `busca: px-5 py-2 rounded-full text-sm font-semibold transition-all; ativa bg-gray-900 text-white; inativa border border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-800. Fonte de dados: rounded-full px-3 py-1 text-sm font-medium, inativa bg-gray-100 text-gray-600 (ativa com cor do bloco). Quiz: ativa border-orange-200 bg-orange-50 text-orange-500.` | `core/tabs` |
| Janela (modal) ≠ | E: Pequena, ícone no centro e botão largo | duas formas (Rick, 16/12/2026): ver as regras acima | `bg-white rounded-lg max-w-md w-full p-6 (sem borda; botão com a cor da marca em style)` | `core/dialog` |
| Painel lateral | C: À direita, título maior |  | `organograma: fixed z-50 flex flex-col overflow-hidden bg-white text-slate-800 inset-y-0 right-0 w-[min(480px,100%)] border-l border-gray-200 shadow-[-12px_0_32px_rgba(15,23,42,0.12)]; notícia: fixed right-0 top-0 bottom-0 w-full md:w-[45%] bg-white shadow-2xl; galeria: absolute right-0 top-0 flex h-full w-full max-w-[430px] flex-col bg-white shadow-2xl` | `core/sheet` |
| Confirmar exclusão | design system: Botão em vermelho fechado |  | — | `core/alert-dialog` |
| Ações do item ≠ | C: Botão redondo sobre a imagem |  | `colaboradores: w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full shadow-sm; campanhas: h-8 w-8 bg-white/95 text-slate-700 shadow-sm; Drive: h-7 w-7 rounded-lg bg-white/95 text-gray-600 shadow-sm ring-1 ring-gray-200/80; galeria: h-9 w-9 rounded-full bg-black/45 text-white backdrop-blur` | `platform/row-actions` |
| Menu que abre | B: Canto de 12, negrito, destaque laranja | destaque na cor do cliente (Rick, 16/12/2026) | `w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-2xl shadow-gray-950/15 (barra lateral/árvore: p-1.5); item: flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-[13px] font-bold text-gray-700 focus:bg-orange-50 focus:text-orange-600` | `core/dropdown-menu` |
| Aviso rápido | A: Cartão menor, uma linha, com ícone |  | `Sonner sem opções (<SonnerToaster />): o CSS é o da biblioteca: caixa de 356px, fundo branco, borda cinza-clara, cantos 8px, sombra suave, fonte 13px, canto inferior direito. As classes da amostra reproduzem esses valores; não existem no código do portal.` | `core/toast` |
| Aviso na tela | B: Caixas claras, cada tela com o seu tom | um tom só por tipo; a opção reunia variações | `rounded-xl border border-red-100 bg-red-50 p-5 text-sm text-red-700 (Painel); rounded-lg border border-red-200 bg-red-50 px-4 py-6 text-center text-red-800 (Galeria); rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600 (Top); rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-[12px] font-semibold text-red-600 (Drive); rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700 (Documentos)` | `core/alert` |
| Dica ao passar o mouse | design system: Caixa clara com borda |  | — | `core/tooltip` |
| Seção que abre e fecha | B: Bloco com cabeçalho cinza |  | `overflow-hidden rounded-xl border border-border/70 bg-background; cabeçalho: flex w-full items-center gap-3 bg-muted/40 px-4 py-4 text-left transition-colors hover:bg-muted/50; título text-sm font-semibold leading-tight text-foreground` | `core/accordion` |
| Menu lateral de uma área | A: Ícone e texto, item ativo em azul claro |  | `grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)]; botão: flex min-h-11 w-full items-center gap-3 rounded-md py-2 pl-4 pr-3 text-left text-sm font-semibold leading-tight transition-colors; ativo: fundo #F7F9FC (style) e cor primária; inativo: #64748B; título de grupo: mb-2 px-4 text-[11px] font-bold uppercase tracking-wide text-[#123043]` | novo |

### Portal: botões e selos

| Elemento | Escolha | Observação | Classes da amostra | Base |
|---|---|---|---|---|
| Botão de ação principal ≠ | C: Cantos arredondados |  | `h-10 gap-2 rounded-xl px-4 (variações: h-11/h-12, w-full, font-semibold; raio 2xl com texto em caixa-alta no modal de reconhecimento)` | `core/button` |
| Botão secundário | C: Contorno com cantos arredondados, negrito |  | `h-10 rounded-xl font-semibold border border-input bg-background hover:bg-accent` | `core/button` |
| Botão só com ícone | A: Sem fundo, 32 |  | `h-8 w-8 hover:bg-accent hover:text-accent-foreground rounded-md (Button ghost size=icon; há também h-7 w-7 em 10 botões do HyDrive e da tabela)` | `core/button` |
| Link de ação | design system: Texto na cor do cliente, sem seta |  | — | `core/button` |
| Indicador de status ≠ | B: Pílula em tom suave |  | `gap-1.5 rounded-full px-2.5 py-1 + border-transparent bg-yellow-800/15 text-yellow-800 / bg-blue-700/15 text-blue-700 / bg-emerald-500/15 text-emerald-700` | `core/badge` |
| Etiqueta de categoria | design system: Pílula cinza neutra | “Opção A porém colorido”: pílula clara na cor da categoria | — | `core/badge` |
| Contador | B: Círculo vermelho pequeno sobre o ícone |  | `absolute -top-1 -right-1 bg-red-500 rounded-full text-xs text-white flex items-center justify-center h-4 w-4 (azul: bg-blue-500)` | `core/badge` |

### Portal: formulários

| Elemento | Escolha | Observação | Classes da amostra | Base |
|---|---|---|---|---|
| Campo de texto | design system: Canto de 4, os dois campos iguais |  | — | `core/input` |
| Rótulo de campo | design system: Semibold, cinza-azulado escuro |  | — | `core/label` |
| Mensagem de erro | design system: 14, vermelho, colado ao campo |  | — | `core/form-message` |
| Seleção | design system: Canto de 4, igual ao campo de texto |  | — | `core/select` |
| Seleção de vários itens | A: Etiquetas cinza dentro do campo |  | `w-full justify-between items-center gap-2 h-auto min-h-[40px] (Button outline) + chips Badge secondary px-1 text-gray-700 text-xs` | `platform/multi-select` |
| Escolha de data | design system: Campo com calendário próprio, sempre em dd/mm/aaaa | “Opção A porém com opção de horas”: calendário do design system com hora opcional | — | `core/date-picker` |
| Marcar e ligar | design system: Os três na cor do cliente |  | — | `core/checkbox`, `radio-group`, `switch` |
| Cartão de opção | design system: Bolinha à esquerda, título e descrição |  | — | `core/choice-card` |
| Área de upload ≠ | B: Vertical, link laranja | link na cor do cliente (Rick, 16/12/2026) | `border-2 border-dashed rounded-lg p-5 transition-colors border-gray-200 hover:border-gray-300 (arrastando: border-[#E9501B] bg-orange-50)` | `platform/upload-area` |
| Progresso | A: Barra de 8, preta | na cor do cliente (Rick, 16/12/2026) | `relative h-2 w-full overflow-hidden rounded-full bg-secondary > h-full bg-primary (rewards: h-1.5)` | `core/progress` |


## Elementos do construtor — base de padrões (HCK-888, PO: Luiza, 17/12/2026)

Um lugar só: `BLOCK_TOKENS` (`@hywork/ui/blocks`). Tipografia, espaço, borda e cor dos elementos saem dele, com os
valores exatamente como no card da HCK-888; trocar o valor lá muda todos os elementos.

- Títulos dos elementos são h3; nenhum elemento gera h1 ou h2. Peso padrão máximo 600.
- Cores do tema (`THEME_PRIMARY`, `THEME_TEXT`, `THEME_SECONDARY`, `THEME_BACKGROUND`): hoje a secundária não é usada por nenhum
  padrão; existe para o seletor de cor. Texto sobre a cor principal: `BRAND_FOREGROUND` (branco ou escuro, o de maior contraste APCA).
- Estados padrão de todo elemento que carrega dados: `BlockLoading`, `BlockEmpty`, `BlockError` (`core/block-states`).
- Página já publicada segue a regra da HCK-137: elemento que ninguém personalizou recebe o padrão novo (o valor antigo vai para
  `legacy`); o personalizado fica. Isto substitui a regra 8 e o critério 7 da US-01 do card.
- Piloto: `BirthdayCarousel`, `BirthdayDisplay` e `BirthdayList`.
- Título do elemento: h3 de 18 seminegrito, como no card (Luiza, 68376, 17/12/2026).
- Borda: os elementos não têm borda de linha, só o canto de 8, como na opção A da 137 (fundo branco, canto 8, sem borda, sem
  sombra). Substitui "borda suave 1px" e "fundo transparente" do card. Divisores e separadores seguem no cinza claro da base
  (`BLOCK_TOKENS.divider`). `BlockFrame variant="element"` é a moldura da opção A; a estrutura (container, colunas) fica sem fundo.
- Item dentro da moldura branca: sem fundo nem borda, como em "Listagem em linhas" da 137 (opção A).
- Onda 2 (HCK-896): padrões de Vídeo, Arquivo e Mídia, Embed, Breadcrumb, Desafios e Ranking da Campanha, Galeria de Imagens, Carrossel, Hydrive, Perfil do Colaborador, Destaque de colaboradores, Pessoas, Organograma, Calendário de Eventos, Tab de Conteúdo, FAQ, Divisor, Contagem Regressiva, Feed e Rodapé na base: título 18/600, textos 14, sem borda de linha, divisor no cinza da base, cores só do tema. Barra de Navegação (Navbar Global) e Fórum não têm prop visual de padrão.
- Onda 3 (HCK-897): padrões de Mural de Reconhecimentos, Reconhecimentos, Top Reconhecimentos, Rankings de Embaixadores e de Engajados, Academy, Meus desafios, Ranking do mês, Página de Notícias e Página de Colaboradores: mesma base da onda 2 (moldura branca, cards sem fundo nem borda, laranja e azul fixos viram cor principal). O Agente da intranet não tem componente no construtor, então não tem padrão.
