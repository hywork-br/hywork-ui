import * as React from "react";
import { ImageIcon } from "lucide-react";

import { BLOCK_TOKENS, THEME_PRIMARY, THEME_TEXT } from "../../blocks/index";
import { cn } from "../../lib/cn";
import { Button } from "../button";
import { ElementShell, GRID_COLS, WHITE, cardStyle, clamp, colVars, targetProps, textStyle, type BlockElementProps } from "../block-element";
import { SectionLabel } from "../section-label";

export interface ImageCardItem {
  /** Endereço da imagem. Obrigatória: o editor não salva card sem ela (`validateImageCards`). */
  image?: string;
  /** Texto alternativo. Vazio: o título. */
  imageAlt?: string;
  /** Etiqueta sobre a imagem. */
  label?: string;
  /** Até 60 caracteres. */
  title: string;
  /** Até 200 caracteres. */
  text?: string;
  href?: string;
  target?: "_self" | "_blank";
  /** Texto do botão no rodapé (`linkMode="button"`). */
  linkLabel?: string;
}

export interface ImageCardsProps extends BlockElementProps {
  /** `top`: imagem em cima. `side`: imagem ao lado. `overlay`: texto claro sobre a imagem, com camada escura. */
  model?: "top" | "side" | "overlay";
  items?: ImageCardItem[];
  /** 2 a 4. No celular, 1 por linha. */
  columns?: number;
  /** A mesma para todos os cards; a imagem é cortada pelo centro. */
  aspect?: "16:9" | "4:3" | "1:1";
  /** `card`: o card inteiro é o link. `button`: botão no rodapé. */
  linkMode?: "card" | "button";
}

export const IMAGE_REQUIRED = "Adicione uma imagem ao card.";

/** A mensagem de erro de quem tenta salvar, ou `null`: o editor chama isto antes de gravar a página. */
export const validateImageCards = (items: readonly ImageCardItem[] = []): string | null =>
  items.some((item) => !item.image) ? IMAGE_REQUIRED : null;

const ASPECT = { "16:9": "aspect-[16/9]", "4:3": "aspect-[4/3]", "1:1": "aspect-square" } as const;

/** Cards com imagem (HCK-889, US-11): benefícios, programas e campanhas de conteúdo fixo, sem fonte de dados. */
const ImageCards = React.forwardRef<HTMLDivElement, ImageCardsProps>(
  (
    {
      model = "top", items = [], columns = 3, aspect = "16:9", linkMode = "card", textColor = THEME_TEXT,
      accentColor = THEME_PRIMARY, itemSpacing = BLOCK_TOKENS.spacing.itemGap, editing, ...shell
    },
    ref,
  ) => {
    const p = { textColor, accentColor, itemSpacing, editing, ...shell };
    const overlay = model === "overlay";
    return (
      <div ref={ref}>
        <ElementShell name="ImageCards" isEmpty={items.length === 0} emptyMessage="Adicione o primeiro card." {...p}>
          <ul data-model={model} className={GRID_COLS} style={colVars(clamp(columns, 2, 4, 3), 1, itemSpacing)}>
            {items.map((item, index) => {
              const wholeCard = !!item.href && linkMode === "card";
              const Tag: React.ElementType = wholeCard ? "a" : "div";
              const picture = item.image ? (
                <img src={item.image} alt={item.imageAlt || item.title} className="h-full w-full object-cover object-center" />
              ) : (
                <div className="flex h-full w-full items-center justify-center gap-2 bg-muted text-muted-foreground" style={textStyle("caption", textColor, true)}>
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                  {editing && IMAGE_REQUIRED}
                </div>
              );
              return (
                <li key={index} className="flex">
                  <Tag
                    href={wholeCard ? item.href : undefined}
                    {...(wholeCard ? targetProps(item.target) : {})}
                    className={cn("relative flex w-full overflow-hidden", model === "side" ? "flex-col sm:flex-row" : "flex-col", overlay && ASPECT[aspect])}
                    style={cardStyle(p)}
                  >
                    <div className={cn("relative shrink-0 overflow-hidden", overlay ? "absolute inset-0" : ASPECT[aspect], model === "side" && "sm:w-2/5")}>
                      {picture}
                      {item.label && (
                        <div className="absolute left-3 top-3">
                          <SectionLabel text={item.label} variant="filled" textColor={textColor} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} />
                        </div>
                      )}
                    </div>
                    {overlay && <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/10" />}
                    <div
                      className={cn("flex min-w-0 flex-1 flex-col", overlay && "relative mt-auto")}
                      style={{ padding: BLOCK_TOKENS.spacing.scale[4], gap: BLOCK_TOKENS.spacing.scale[1] }}
                    >
                      <p style={textStyle("itemTitle", overlay ? WHITE : textColor)}>{item.title}</p>
                      {item.text && <p className="whitespace-pre-line" style={textStyle("body", overlay ? WHITE : textColor, !overlay)}>{item.text}</p>}
                      {item.href && linkMode === "button" && (
                        <Button asChild size="sm" className="mt-3 self-start rounded-lg" style={{ borderRadius: "var(--hw-btn-radius, 0.5rem)" }}>
                          <a href={item.href} {...targetProps(item.target)}>{item.linkLabel || "Saiba mais"}</a>
                        </Button>
                      )}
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
ImageCards.displayName = "ImageCards";

export { ImageCards };
