import * as React from "react";

import { BLOCK_TOKENS, THEME_PRIMARY, THEME_TEXT } from "../../blocks/index";
import { cn } from "../../lib/cn";
import { ElementShell, GRID_COLS, cardStyle, clamp, colVars, targetProps, type BlockElementProps } from "../block-element";

export interface LogoItem {
  /** Endereço da imagem do logo. */
  image: string;
  /** Para leitores de tela. Obrigatório. */
  name: string;
  href?: string;
  target?: "_self" | "_blank";
}

export interface LogoGridProps extends BlockElementProps {
  items?: LogoItem[];
  /** 3 a 8. No celular, até 3. */
  columns?: number;
  /** A mesma para todos: 40, 56 ou 72. A largura se ajusta sozinha. */
  logoHeight?: 40 | 56 | 72;
  /** `gray` deixa os logos cinza e devolve a cor ao passar o mouse. */
  tone?: "original" | "gray";
  /** `card`: cada logo num card branco de canto 8. */
  background?: "none" | "card";
}

/** Grade de logos (HCK-889, US-12): marcas do grupo, parceiros, clientes e certificações, todos da mesma altura. */
const LogoGrid = React.forwardRef<HTMLDivElement, LogoGridProps>(
  (
    { items = [], columns = 4, logoHeight = 56, tone = "original", background = "none", textColor = THEME_TEXT, accentColor = THEME_PRIMARY, itemSpacing = BLOCK_TOKENS.spacing.itemGap, ...shell },
    ref,
  ) => {
    const p = { textColor, accentColor, itemSpacing, ...shell };
    const cols = clamp(columns, 3, 8, 4);
    return (
      <div ref={ref}>
        <ElementShell name="LogoGrid" isEmpty={items.length === 0} emptyMessage="Adicione o primeiro logo." {...p}>
          <ul className={GRID_COLS} style={colVars(cols, Math.min(cols, 3), itemSpacing)}>
            {items.map((item, index) => {
              const Tag: React.ElementType = item.href ? "a" : "div";
              return (
                <li key={index} className="flex">
                  <Tag
                    href={item.href}
                    {...(item.href ? targetProps(item.target) : {})}
                    aria-label={item.href ? item.name : undefined}
                    className={cn("group flex w-full items-center justify-center", tone === "gray" && "grayscale hover:grayscale-0 focus-visible:grayscale-0")}
                    style={background === "card" ? { ...cardStyle(p), padding: BLOCK_TOKENS.spacing.scale[4] } : undefined}
                  >
                    <img src={item.image} alt={item.name} className="w-auto max-w-full object-contain" style={{ height: logoHeight }} />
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
LogoGrid.displayName = "LogoGrid";

export { LogoGrid };
