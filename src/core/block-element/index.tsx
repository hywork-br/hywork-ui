import * as React from "react";
import { Layers } from "lucide-react";

import { BLOCK_TOKENS, THEME_TEXT, textStyleClassName, weightName, withAlpha } from "../../blocks/index";
import { cardRadius } from "../../blocks/frame";
import { BlockFrame } from "../../builder/block-frame";
import { BlockHeader } from "../../builder/block-header";
import { BlockEmpty } from "../block-states";

export { BLOCK_ICON_NAMES, BLOCK_ICONS, BlockIcon, isSvgIconUrl } from "./icons";
export type { BlockIconProps } from "./icons";

export type Sides = { top: number; right: number; bottom: number; left: number };
export type BlockWeight = ReturnType<typeof weightName>;
export interface BlockBorder {
  width: number;
  style: string;
  color: string;
  radius: { topLeft: number; topRight: number; bottomRight: number; bottomLeft: number };
}

/**
 * As props de aparência de todo elemento novo do construtor: as seções Tipografia, Cores, Fundo, Borda e
 * Espaçamento do painel. Tudo serializável; `editing` é a única exceção, e não se grava na página.
 */
export interface BlockElementProps {
  /** Título do elemento (h3). Vazio, sem título. */
  title?: string;
  /** Estilo de texto do tema (HCK-898): display, title_large, title, subtitle, body, overline ou caption. */
  titleTextStyle?: string;
  titleColor?: string;
  titleSize?: number;
  titleWeight?: BlockWeight;
  /** Cor dos textos. Os de apoio usam a mesma, a 60%. */
  textColor?: string;
  /** Links, ícones, selos e destaques (a cor principal do tema). */
  accentColor?: string;
  padding?: Sides;
  margin?: Sides;
  border?: BlockBorder;
  backgroundColor?: string;
  /** Espaço entre os itens, em px. */
  itemSpacing?: number;
  /** Borda dos cards de dentro do elemento. */
  itemBorderWidth?: number;
  itemBorderColor?: string;
  /** Só no editor: elemento vazio mostra a dica em vez de sumir. O portal nunca passa. */
  editing?: boolean;
}

export const WEIGHT: Record<BlockWeight, number> = { normal: 400, medium: 500, semibold: 600, bold: 700 };
/** O "branco" da base: texto sobre fundo escuro e fundo de card. */
export const WHITE = BLOCK_TOKENS.background.card;

const px = (s: Sides) => `${s.top}px ${s.right}px ${s.bottom}px ${s.left}px`;

/** Fundo, borda, raio e espaços do elemento como estilo. */
export const boxStyle = (p: BlockElementProps): React.CSSProperties => ({
  ...(p.padding && { padding: px(p.padding) }),
  ...(p.margin && { margin: px(p.margin) }),
  ...(p.backgroundColor && { backgroundColor: p.backgroundColor }),
  ...(p.border && {
    border: p.border.width > 0 ? `${p.border.width}px ${p.border.style} ${p.border.color}` : "0",
    borderRadius: [p.border.radius.topLeft, p.border.radius.topRight, p.border.radius.bottomRight, p.border.radius.bottomLeft].map(cardRadius).join(" "),
  }),
});

/** Estilo de um texto da base (`BLOCK_TOKENS.typography`), na cor dada. */
export const textStyle = (
  kind: keyof typeof BLOCK_TOKENS.typography,
  color: string = THEME_TEXT,
  muted = false,
): React.CSSProperties => {
  const { fontSize, fontWeight, lineHeight } = BLOCK_TOKENS.typography[kind];
  return { color: muted ? withAlpha(color, BLOCK_TOKENS.alpha.muted) : color, fontSize, fontWeight, lineHeight };
};

/** Legenda em caixa alta com espaço entre as letras (sobretítulos, etiquetas). */
export const upper = (text: string) => text.toLocaleUpperCase("pt-BR");

/** Estilo de um card de dentro do elemento: fundo branco, canto de 8, sem sombra, sem borda (largura 0) salvo se as props pedirem. */
export const cardStyle = (p: BlockElementProps): React.CSSProperties => ({
  backgroundColor: WHITE,
  color: p.textColor ?? THEME_TEXT,
  borderRadius: cardRadius(BLOCK_TOKENS.radius.card),
  boxShadow: BLOCK_TOKENS.shadow,
  border: `${p.itemBorderWidth ?? 0}px solid ${p.itemBorderColor ?? BLOCK_TOKENS.divider.color}`,
});

export const targetProps = (target?: string) => ({
  target,
  rel: target === "_blank" ? "noopener noreferrer" : undefined,
});

/** Colunas por linha no desktop e no celular, lidas pelas classes `grid-cols-[...]` (variáveis, não valores). */
export const colVars = (cols: number, mobile: number, gap: number) =>
  ({ "--hw-cols": cols, "--hw-cols-m": mobile, "--hw-gap": `${gap}px`, gap } as React.CSSProperties);
export const GRID_COLS =
  "grid grid-cols-[repeat(var(--hw-cols-m),minmax(0,1fr))] sm:grid-cols-[repeat(var(--hw-cols),minmax(0,1fr))]";

export const clamp = (value: number | undefined, min: number, max: number, fallback: number) =>
  Math.min(max, Math.max(min, Math.round(value ?? fallback)));

export interface ElementShellProps extends BlockElementProps {
  /** Nome do elemento, em `data-element`. */
  name: string;
  /** Sem itens: no editor mostra `emptyMessage`; no portal, nada. */
  isEmpty?: boolean;
  emptyMessage?: string;
  className?: string;
  children?: React.ReactNode;
}

/** A moldura comum: BlockFrame do elemento, título h3 do BlockHeader e o estado vazio. */
export function ElementShell({ name, isEmpty, emptyMessage, editing, className, children, ...p }: ElementShellProps) {
  if (isEmpty && !editing) return null;
  const themeClass = textStyleClassName(p.titleTextStyle);
  const std = BLOCK_TOKENS.typography.title;
  // Valor igual ao padrão do standard não é personalização: o estilo do tema manda (HCK-898).
  const custom = {
    color: p.titleColor !== undefined && p.titleColor !== THEME_TEXT ? p.titleColor : undefined,
    size: p.titleSize !== undefined && p.titleSize !== std.fontSize ? p.titleSize : undefined,
    weight: p.titleWeight !== undefined && WEIGHT[p.titleWeight] !== std.fontWeight ? p.titleWeight : undefined,
  };
  return (
    <BlockFrame
      variant="element"
      data-element={name}
      className={className}
      style={{ color: p.textColor ?? THEME_TEXT, fontFamily: "inherit", ...boxStyle(p) }}
    >
      {p.title && (
        <BlockHeader
          variant="element"
          title={p.title}
          themed={!!themeClass}
          classNames={{ title: themeClass }}
          style={{ marginBottom: BLOCK_TOKENS.spacing.titleGap }}
          styles={{
            // Com estilo do tema, só o que o elemento personalizou vai inline; o resto vem da classe.
            title: themeClass
              ? {
                  ...(custom.color && { color: custom.color }),
                  ...(custom.size && { fontSize: custom.size }),
                  ...(custom.weight && { fontWeight: WEIGHT[custom.weight] }),
                }
              : {
                  color: p.titleColor ?? THEME_TEXT,
                  fontSize: p.titleSize ?? BLOCK_TOKENS.typography.title.fontSize,
                  fontWeight: WEIGHT[p.titleWeight ?? weightName(BLOCK_TOKENS.typography.title.fontWeight)],
                },
          }}
        />
      )}
      {isEmpty ? <BlockEmpty icon={<Layers />} message={emptyMessage} /> : children}
    </BlockFrame>
  );
}
