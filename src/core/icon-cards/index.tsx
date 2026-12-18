import * as React from "react";

import { BLOCK_TOKENS, THEME_PRIMARY, THEME_TEXT, withAlpha } from "../../blocks/index";
import { cn } from "../../lib/cn";
import {
  BlockIcon, ElementShell, WHITE, cardStyle, clamp, targetProps, textStyle, upper, type BlockElementProps,
} from "../block-element";

export interface IconCardItem {
  /** Nome em `BLOCK_ICON_NAMES`. */
  icon?: string;
  /** Imagem pequena enviada, no lugar do ícone. */
  iconImage?: string;
  /** `light`: círculo da cor principal a 10%. `dark`: círculo na cor do texto. */
  iconBackground?: "none" | "light" | "dark";
  /** Caixa alta ("MÓDULO 01"). */
  overtitle?: string;
  /** Até 60 caracteres. */
  title: string;
  /** Até 60 caracteres. Em itálico. */
  subtitle?: string;
  /** Até 200 caracteres. */
  text?: string;
  /** Preenchido, o card inteiro é um link. */
  href?: string;
  target?: "_self" | "_blank";
  /** Fundo na cor do texto, letra branca. */
  highlighted?: boolean;
}

export interface IconCardsProps extends BlockElementProps {
  /** `side`: ícone ao lado. `top`: ícone em cima. `subtitle`: ícone e subtítulo. `modules`: sem ícone, com sobretítulo e borda. */
  model?: "side" | "top" | "subtitle" | "modules";
  items?: IconCardItem[];
  /** 2 a 5. */
  columns?: number;
  align?: "left" | "center";
  /** A última linha, se incompleta, fica no centro. */
  centerLastRow?: boolean;
}

// Largura de cada card: a linha dividida em `--hw-cols`, descontados os vãos. Celular: 1 por linha (2 no `top`).
const WIDTH = "w-full sm:w-[calc((100%_-_(var(--hw-cols)_-_1)_*_var(--hw-gap))_/_var(--hw-cols))]";
const WIDTH_TOP = "w-[calc((100%_-_var(--hw-gap))_/_2)] sm:w-[calc((100%_-_(var(--hw-cols)_-_1)_*_var(--hw-gap))_/_var(--hw-cols))]";

/** Cards com ícone (HCK-889, US-04): cards só informativos, de conteúdo digitado no painel. */
const IconCards = React.forwardRef<HTMLDivElement, IconCardsProps>(
  (
    {
      model = "side", items = [], columns = 3, align = "left", centerLastRow = false, textColor = THEME_TEXT,
      accentColor = THEME_PRIMARY, itemSpacing = BLOCK_TOKENS.spacing.itemGap, ...shell
    },
    ref,
  ) => {
    const p = { textColor, accentColor, itemSpacing, ...shell };
    const center = align === "center";
    return (
      <div ref={ref}>
        <ElementShell name="IconCards" isEmpty={items.length === 0} emptyMessage="Adicione o primeiro card." {...p}>
          <ul
            data-model={model}
            className={cn("flex flex-wrap", centerLastRow ? "justify-center" : "justify-start")}
            style={{ gap: itemSpacing, "--hw-cols": clamp(columns, 2, 5, 3), "--hw-gap": `${itemSpacing}px` } as React.CSSProperties}
          >
            {items.map((item, index) => {
              const Tag: React.ElementType = item.href ? "a" : "div";
              const on = item.highlighted;
              const fg = on ? WHITE : textColor;
              const stacked = model === "top" || center;
              const circle = item.iconBackground ?? "none";
              const hasIcon = model !== "modules" && (item.icon || item.iconImage);
              return (
                <li key={index} className={cn("flex", model === "top" ? WIDTH_TOP : WIDTH)}>
                  <Tag
                    href={item.href}
                    {...(item.href ? targetProps(item.target) : {})}
                    className={cn("flex w-full gap-4", stacked ? "flex-col" : "flex-row", center && "items-center text-center")}
                    style={{
                      ...cardStyle(p),
                      padding: BLOCK_TOKENS.spacing.framedPadding,
                      ...(model === "modules" && { border: `${BLOCK_TOKENS.divider.width}px solid ${BLOCK_TOKENS.divider.color}` }),
                      ...(on && { backgroundColor: textColor, color: WHITE }),
                    }}
                  >
                    {hasIcon && (
                      <span
                        data-icon
                        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                        style={{
                          color: circle === "dark" ? WHITE : accentColor,
                          ...(circle === "light" && { backgroundColor: withAlpha(accentColor, BLOCK_TOKENS.alpha.badge) }),
                          ...(circle === "dark" && { backgroundColor: textColor }),
                        }}
                      >
                        {item.iconImage ? <img src={item.iconImage} alt="" className="h-6 w-6 object-contain" /> : <BlockIcon name={item.icon} size={24} />}
                      </span>
                    )}
                    <div className="min-w-0">
                      {item.overtitle && (
                        <p style={{ ...textStyle("caption", accentColor), fontWeight: 600, letterSpacing: 1 }}>{upper(item.overtitle)}</p>
                      )}
                      <p style={textStyle("itemTitle", fg)}>{item.title}</p>
                      {item.subtitle && <p className="italic" style={textStyle("body", fg, !on)}>{item.subtitle}</p>}
                      {item.text && <p className="mt-1 whitespace-pre-line" style={textStyle("body", fg, !on)}>{item.text}</p>}
                    </div>
                  </Tag>
                </li>
              );
            })}
          </ul>
        </ElementShell>
      </div>
    );
  },
);
IconCards.displayName = "IconCards";

export { IconCards };
