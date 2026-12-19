import * as React from "react";

import { BLOCK_TOKENS, THEME_PRIMARY, THEME_TEXT, textStyleClassName, withAlpha } from "../../blocks/index";
import { cn } from "../../lib/cn";
import { ElementShell, GRID_COLS, cardStyle, clamp, colVars, textStyle, upper, type BlockElementProps } from "../block-element";

export interface FeaturedNumber {
  /** Texto livre, até 12 caracteres: "60", "+162%", "2 marcas". Sai exatamente como digitado. */
  value: string;
  /** Até 80 caracteres. */
  caption: string;
  /** Caixa alta ("NPS ACIMA DE"). */
  overtitle?: string;
}

export interface FeaturedNumbersProps extends BlockElementProps {
  /** `inline`: em linha, com divisória. `boxed`: em caixa de fundo suave. `side`: número ao lado da legenda. */
  model?: "inline" | "boxed" | "side";
  items?: FeaturedNumber[];
  /** 2 a 5. No celular, sempre 2. */
  columns?: number;
  /** Estilo de texto do tema do valor (US-02). `title` é legado: vale `title_large`. */
  valueSize?: "display" | "title_large" | "title";
  /** Cor do valor. Padrão: a cor principal do tema. */
  valueColor?: string;
}

/** Números em destaque (HCK-889, US-06): números grandes, digitados, com uma legenda curta. */
const FeaturedNumbers = React.forwardRef<HTMLDivElement, FeaturedNumbersProps>(
  (
    {
      model = "inline", items = [], columns = 3, valueSize = "display", valueColor = THEME_PRIMARY, textColor = THEME_TEXT,
      accentColor = THEME_PRIMARY, itemSpacing = BLOCK_TOKENS.spacing.itemGap, ...shell
    },
    ref,
  ) => {
    const p = { textColor, accentColor, itemSpacing, ...shell };
    const cols = clamp(columns, 2, 5, 3);
    return (
      <div ref={ref}>
        <ElementShell name="FeaturedNumbers" isEmpty={items.length === 0} emptyMessage="Adicione o primeiro número." {...p}>
          <ul data-model={model} className={GRID_COLS} style={colVars(cols, 2, itemSpacing)}>
            {items.map((item, index) => (
              <li
                key={index}
                className={cn(
                  model === "side" ? "flex flex-wrap items-baseline gap-x-3" : "text-center",
                  // Divisória entre um número e outro, nunca antes do primeiro da linha (desktop e celular contam à parte).
                  model === "inline" && index % cols !== 0 && "sm:border-l",
                  model === "inline" && index % 2 !== 0 && "max-sm:border-l",
                )}
                style={{
                  ...(model === "inline" && { borderColor: BLOCK_TOKENS.divider.color }),
                  ...(model === "boxed" && { ...cardStyle(p), backgroundColor: withAlpha(accentColor, BLOCK_TOKENS.alpha.badge), padding: BLOCK_TOKENS.spacing.framedPadding }),
                }}
              >
                {item.overtitle && (
                  <p style={{ ...textStyle("caption", textColor, true), letterSpacing: 1 }}>{upper(item.overtitle)}</p>
                )}
                <p className={cn(textStyleClassName(valueSize === "display" ? "display" : "title_large"), "[overflow-wrap:anywhere]")} style={{ color: valueColor }}>
                  {item.value}
                </p>
                <p style={textStyle("body", textColor)}>{item.caption}</p>
              </li>
            ))}
          </ul>
        </ElementShell>
      </div>
    );
  },
);
FeaturedNumbers.displayName = "FeaturedNumbers";

export { FeaturedNumbers };
