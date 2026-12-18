import * as React from "react";

import { BLOCK_TOKENS, THEME_BACKGROUND, THEME_PRIMARY, THEME_TEXT, withAlpha } from "../../blocks/index";
import { cn } from "../../lib/cn";
import { BadgeGroup, type BadgeItem } from "../badge-group";
import {
  BlockIcon, ElementShell, GRID_COLS, WHITE, cardStyle, clamp, colVars, targetProps, textStyle, upper, type BlockElementProps,
} from "../block-element";

export interface TimelineElementItem {
  /** Até 80 caracteres. */
  title: string;
  /** Data ou número livre. Vazio: a numeração automática (`numbering`). */
  marker?: string;
  /** Linha em caixa alta acima do título. */
  overtitle?: string;
  text?: string;
  /** Nome em `BLOCK_ICON_NAMES`. */
  icon?: string;
  /** Em todos os modelos: no topo do cartão (`vertical`, `milestones`) ou acima do título (`numbered`, `icons`). */
  image?: string;
  imageAlt?: string;
  /** Até 4. */
  badges?: BadgeItem[];
  linkLabel?: string;
  href?: string;
  target?: "_self" | "_blank";
  /** Inverte as cores do item: fundo na cor do texto, letra branca. */
  highlighted?: boolean;
  /** Só no modelo `vertical`: nome do grupo, centralizado acima deste item. */
  periodTitle?: string;
  periodRange?: string;
}

export interface TimelineElementProps extends BlockElementProps {
  /** `numbered`: etapas numeradas. `milestones`: grade de marcos. `vertical`: linha central com imagem. `icons`: etapas com ícones. */
  model?: "numbered" | "milestones" | "vertical" | "icons";
  items?: TimelineElementItem[];
  /** 2 a 5. Só no modelo `milestones`; os outros ocupam uma fileira. */
  columns?: number;
  markerStyle?: "circle" | "square" | "dot";
  lineStyle?: "solid" | "dashed" | "dotted" | "none";
  /** `newest` mostra o último item primeiro; a numeração continua pela ordem em que foram escritos. */
  order?: "oldest" | "newest";
  numbering?: "1" | "01" | "I";
}

const ROMAN: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
const roman = (n: number) => ROMAN.reduce((out, [value, sign]) => { while (n >= value) { out += sign; n -= value; } return out; }, "");
const numberOf = (index: number, numbering: TimelineElementProps["numbering"]) =>
  numbering === "01" ? String(index + 1).padStart(2, "0") : numbering === "I" ? roman(index + 1) : String(index + 1);

/** Linha do tempo (HCK-889, US-03): 4 modelos num elemento só; no celular todos viram lista vertical. */
const TimelineElement = React.forwardRef<HTMLDivElement, TimelineElementProps>(
  (
    {
      model = "numbered", items = [], columns = 3, markerStyle = "circle", lineStyle = "dashed", order = "oldest", numbering = "1",
      textColor = THEME_TEXT, accentColor = THEME_PRIMARY, itemSpacing = BLOCK_TOKENS.spacing.itemGap, ...shell
    },
    ref,
  ) => {
    const p = { textColor, accentColor, itemSpacing, ...shell };
    const entries = items.map((item, index) => ({ item, index }));
    if (order === "newest") entries.reverse();
    const line = lineStyle === "none" ? undefined : `2px ${lineStyle} ${textColor}`;
    const dark = { backgroundColor: textColor, color: WHITE } as const;

    const picture = (item: TimelineElementItem, className: string) =>
      item.image && <img src={item.image} alt={item.imageAlt ?? item.title} data-item-image className={className} />;

    const body = ({ item }: { item: TimelineElementItem }, align?: string, withImage = false) => (
      <div className={cn("min-w-0 flex-1", align)}>
        {withImage && picture(item, "mb-2 aspect-video w-full rounded-lg object-cover")}
        {item.overtitle && (
          <p style={{ ...textStyle("caption", accentColor), letterSpacing: 1, fontWeight: 600 }}>{upper(item.overtitle)}</p>
        )}
        <p style={textStyle("itemTitle", item.highlighted ? WHITE : textColor)}>{item.title}</p>
        {item.text && <p className="mt-1 whitespace-pre-line" style={textStyle("body", item.highlighted ? WHITE : textColor, !item.highlighted)}>{item.text}</p>}
        {!!item.badges?.length && (
          <BadgeGroup
            className={align?.includes("center") ? "justify-center" : undefined}
            items={item.badges.slice(0, 4)}
            variant={item.highlighted ? "dark" : "soft"}
            accentColor={accentColor}
            margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
          />
        )}
        {item.linkLabel && item.href && (
          <a href={item.href} {...targetProps(item.target)} className="mt-2 inline-block hover:underline" style={{ ...textStyle("body", accentColor), fontWeight: 600 }}>
            {item.linkLabel}
          </a>
        )}
      </div>
    );

    let content: React.ReactNode;
    if (model === "milestones") {
      content = (
        <ol className={GRID_COLS} style={colVars(clamp(columns, 2, 5, 3), 1, itemSpacing)}>
          {entries.map(({ item, index }) => (
            <li key={index} data-highlighted={item.highlighted || undefined} className="flex flex-col" style={{ ...cardStyle(p), padding: BLOCK_TOKENS.spacing.framedPadding, ...(item.highlighted && dark) }}>
              {picture(item, "mb-3 aspect-video w-full rounded-lg object-cover")}
              <div className="flex items-start justify-between gap-2">
                <p style={{ ...textStyle("featureTitle", item.highlighted ? WHITE : accentColor) }}>{item.marker || numberOf(index, numbering)}</p>
                <span style={{ color: accentColor }}><BlockIcon name={item.icon} size={24} /></span>
              </div>
              <div className="mt-2 flex">{body({ item })}</div>
            </li>
          ))}
        </ol>
      );
    } else if (model === "vertical") {
      content = (
        <ol className="relative pl-10 md:pl-0" style={{ display: "grid", gap: itemSpacing }}>
          {line && <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-0 md:left-1/2" style={{ borderLeft: line }} />}
          {entries.flatMap(({ item, index }, pos) => {
            const left = pos % 2 === 0;
            const node = (
              <li key={index} className={cn("relative md:w-1/2", left ? "md:pr-8 md:text-right" : "md:ml-auto md:pl-8")}>
                <span aria-hidden="true" className={cn("absolute top-1.5 h-3 w-3 rounded-full", "-left-[30px]", left ? "md:-right-[6px] md:left-auto" : "md:-left-[6px]")} style={{ backgroundColor: textColor }} />
                <div className="overflow-hidden" style={{ ...cardStyle(p), ...(item.highlighted && dark) }}>
                  {picture(item, "aspect-video w-full object-cover")}
                  <div className="p-4">
                    {item.marker && <p style={{ ...textStyle("caption", item.highlighted ? WHITE : accentColor), fontWeight: 600 }}>{item.marker}</p>}
                    {body({ item })}
                  </div>
                </div>
              </li>
            );
            return item.periodTitle
              ? [
                  <li key={`${index}-period`} data-period className="relative z-10 text-center">
                    <span className="inline-block px-3" style={{ backgroundColor: THEME_BACKGROUND }}>
                      <span style={textStyle("itemTitle", textColor)}>{item.periodTitle}</span>
                      {item.periodRange && <span style={textStyle("caption", textColor, true)}> · {item.periodRange}</span>}
                    </span>
                  </li>,
                  node,
                ]
              : [node];
          })}
        </ol>
      );
    } else {
      const icons = model === "icons";
      const size = icons ? 56 : markerStyle === "dot" ? 12 : 32;
      content = (
        <ol className="flex flex-col md:flex-row" style={{ gap: itemSpacing }}>
          {entries.map(({ item, index }, pos) => (
            <li key={index} className={cn("relative flex flex-1 gap-3 md:flex-col", icons && "md:items-center md:text-center")}>
              <span
                aria-hidden={icons ? "true" : undefined}
                data-marker
                className={cn("inline-flex shrink-0 items-center justify-center", (icons || markerStyle !== "square") && "rounded-full", !icons && markerStyle === "square" && "rounded-lg")}
                style={{
                  width: size, height: size, ...textStyle("itemTitle", WHITE), fontWeight: 600,
                  ...(icons ? { backgroundColor: withAlpha(accentColor, BLOCK_TOKENS.alpha.badge), color: accentColor } : dark),
                }}
              >
                {icons ? <BlockIcon name={item.icon} size={24} /> : markerStyle !== "dot" && (item.marker || numberOf(index, numbering))}
              </span>
              {line && pos < entries.length - 1 && (
                <>
                  <span aria-hidden="true" className="absolute md:hidden" style={{ left: size / 2 - 1, top: size, bottom: -itemSpacing, borderLeft: line }} />
                  <span
                    aria-hidden="true"
                    className="absolute hidden md:block"
                    style={{
                      top: size / 2 - 1,
                      ...(icons
                        ? { left: `calc(50% + ${size / 2 + 8}px)`, right: `calc(-50% - ${itemSpacing}px + ${size / 2 + 8}px)` }
                        : { left: size + 8, right: -itemSpacing + 8 }),
                      borderTop: line,
                    }}
                  />
                </>
              )}
              <div className={cn("min-w-0 flex-1 md:flex-none", item.highlighted && "rounded-[var(--hw-shape-radius,8px)] p-3")} style={item.highlighted ? dark : undefined}>
                {body({ item }, icons ? "md:text-center" : undefined, true)}
              </div>
            </li>
          ))}
        </ol>
      );
    }

    return (
      <div ref={ref}>
        <ElementShell name="TimelineElement" isEmpty={items.length === 0} emptyMessage="Adicione o primeiro item da linha do tempo." {...p}>
          <div data-model={model}>{content}</div>
        </ElementShell>
      </div>
    );
  },
);
TimelineElement.displayName = "TimelineElement";

export { TimelineElement };
