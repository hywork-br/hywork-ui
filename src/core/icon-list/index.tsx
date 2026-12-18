import * as React from "react";

import { BLOCK_TOKENS, THEME_PRIMARY, THEME_TEXT, withAlpha } from "../../blocks/index";
import { cn } from "../../lib/cn";
import { Button } from "../button";
import { BlockIcon, ElementShell, targetProps, textStyle, type BlockElementProps } from "../block-element";

export interface IconListItem {
  /** Até 120 caracteres. */
  title: string;
  /** Só no modelo `materials`. */
  description?: string;
  /** Nome em `BLOCK_ICON_NAMES`. Vazio: o ícone da lista toda (`icon`). */
  icon?: string;
  buttonLabel?: string;
  /** Endereço ou arquivo do Hydrive (a URL que o seletor devolve). */
  buttonHref?: string;
  buttonTarget?: "_self" | "_blank";
  /** `download` baixa o arquivo ao clicar. */
  buttonIcon?: "none" | "arrow-right" | "download";
}

export interface IconListProps extends BlockElementProps {
  /** `simple`: ícone pequeno e texto. `materials`: ícone grande, título, descrição e botão à direita. */
  model?: "simple" | "materials";
  /** O ícone de todos os itens. */
  icon?: string;
  items?: IconListItem[];
}

/** Lista com ícones (HCK-889, US-07): regras, critérios e materiais para baixar. */
const IconList = React.forwardRef<HTMLDivElement, IconListProps>(
  (
    { model = "simple", icon = "check", items = [], textColor = THEME_TEXT, accentColor = THEME_PRIMARY, itemSpacing = BLOCK_TOKENS.spacing.itemGap, ...shell },
    ref,
  ) => {
    const p = { textColor, accentColor, itemSpacing, ...shell };
    const materials = model === "materials";
    return (
      <div ref={ref}>
        <ElementShell name="IconList" isEmpty={items.length === 0} emptyMessage="Adicione o primeiro item da lista." {...p}>
          <ul data-model={model} className="flex flex-col" style={{ gap: materials ? 0 : itemSpacing }}>
            {items.map((item, index) => (
              <li
                key={index}
                className={cn(
                  "flex gap-3",
                  materials ? "flex-col py-4 sm:flex-row sm:items-center" : item.description ? "items-start" : "items-center",
                  materials && index > 0 && "border-t",
                )}
                style={materials ? { borderColor: BLOCK_TOKENS.divider.color, gap: itemSpacing } : undefined}
              >
                <span
                  className={cn("inline-flex shrink-0 items-center justify-center", materials && "h-10 w-10 rounded-full")}
                  style={{ color: accentColor, ...(materials && { backgroundColor: withAlpha(accentColor, BLOCK_TOKENS.alpha.badge) }) }}
                >
                  <BlockIcon name={item.icon || icon} size={materials ? 20 : 18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p style={textStyle(materials ? "itemTitle" : "body", textColor)}>{item.title}</p>
                  {materials && item.description && <p style={textStyle("body", textColor, true)}>{item.description}</p>}
                </div>
                {item.buttonLabel && item.buttonHref && (
                  <Button asChild size="sm" className="shrink-0 gap-2 self-start rounded-lg sm:self-center" style={{ borderRadius: "var(--hw-btn-radius, 0.5rem)" }}>
                    <a href={item.buttonHref} {...targetProps(item.buttonTarget)} download={item.buttonIcon === "download" ? "" : undefined}>
                      {item.buttonLabel}
                      {item.buttonIcon && item.buttonIcon !== "none" && <BlockIcon name={item.buttonIcon} size={16} />}
                    </a>
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </ElementShell>
      </div>
    );
  },
);
IconList.displayName = "IconList";

export { IconList };
