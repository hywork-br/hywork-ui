/**
 * Base de padrões dos elementos do construtor de páginas (HCK-888, US-01). Um lugar só:
 * tamanho, peso, espaço, borda e cor dos elementos saem daqui. Mudar o valor aqui muda todos.
 * Valores como no card da HCK-888, salvo a borda e o fundo do elemento (PO, Luiza, 68376, 17/12/2026).
 */
const type = (fontSize: number, fontWeight: number, lineHeight: number) => ({ fontSize, fontWeight, lineHeight });

export const BLOCK_TOKENS = {
  typography: {
    /** Título de destaque (Banner, Seção Hero). */
    featureTitle: type(36, 600, 1.2),
    /** Título do elemento (h3). */
    title: type(18, 600, 1.3),
    /** Subtítulo e descrição. */
    subtitle: type(14, 400, 1.5),
    /** Título de card ou de item de lista. */
    itemTitle: type(14, 500, 1.4),
    /** Texto corrido. */
    body: type(14, 400, 1.5),
    /** Rótulos, datas, legendas e selos. */
    caption: type(12, 400, 1.4),
    /** Texto de botão. */
    button: type(14, 600, 1),
  },
  spacing: {
    scale: [0, 4, 8, 12, 16, 24, 32, 48],
    /** Elemento com fundo ou borda. PO, 18/12/2026 (HCK-888): 20 nos 4 lados em todo elemento novo. */
    framedPadding: 20,
    /** Container e demais elementos sem fundo: também 20. A coluna interna das colunas fica com 0 (column-layouts). */
    structurePadding: 20,
    margin: { top: 0, side: 0, bottom: 24 },
    titleGap: 16,
    itemGap: 16,
  },
  /** Sem borda de linha nos elementos (PO, 17/12/2026, opção A da 137). Só divisores e separadores usam este cinza. */
  divider: { width: 1, color: "#E5E7EB" },
  /** Elementos não têm borda, só o canto. */
  border: { width: 0 },
  radius: { card: 8, button: 8 },
  /** `block`: moldura do elemento, o branco da opção A da 137. `card`: superfície de card. `structure`: sem fundo. */
  background: { block: "#FFFFFF", card: "#FFFFFF", structure: "transparent" },
  shadow: "none",
  alpha: { muted: 0.6, badge: 0.1 },
  states: {
    empty: "Nenhum item para mostrar agora.",
    error: "Não foi possível carregar. Tente atualizar a página.",
  },
} as const;

/** O peso numérico como as props dos blocos o escrevem ("semibold"). */
export const weightName = (weight: number): "normal" | "medium" | "semibold" | "bold" =>
  weight >= 700 ? "bold" : weight >= 600 ? "semibold" : weight >= 500 ? "medium" : "normal";
