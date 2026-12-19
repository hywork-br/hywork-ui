import * as React from "react";

import { BLOCK_TOKENS, THEME_PRIMARY, THEME_TEXT, withAlpha } from "../../blocks/index";
import { BlockIcon, WEIGHT, WHITE, boxStyle, targetProps, type BlockElementProps } from "../block-element";

export interface BadgeItem {
  /** Até 40 caracteres. */
  text: string;
  icon?: string;
  href?: string;
  target?: "_self" | "_blank";
}

export interface BadgeGroupProps
  extends Pick<BlockElementProps, "textColor" | "accentColor" | "margin" | "itemSpacing">,
    Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  items?: BadgeItem[];
  /** `soft`: cor principal a 10%. `outline`: borda na cor principal. `dark`: para fundo escuro, letra branca. */
  variant?: "soft" | "outline" | "dark";
  shape?: "rounded" | "square";
  fontSize?: number;
  fontWeight?: keyof typeof WEIGHT;
}

/** Selos (HCK-889, US-05): grupo de selos lado a lado, que quebra linha sem cortar texto. */
const BadgeGroup = React.forwardRef<HTMLDivElement, BadgeGroupProps>(
  (
    {
      items = [], variant = "soft", shape = "rounded", fontSize = 12, fontWeight = "medium", textColor = THEME_TEXT,
      accentColor = THEME_PRIMARY, itemSpacing = BLOCK_TOKENS.spacing.scale[2], margin, style, ...props
    },
    ref,
  ) => {
    if (items.length === 0) return null;
    const look: React.CSSProperties =
      variant === "soft"
        ? { backgroundColor: withAlpha(accentColor, BLOCK_TOKENS.alpha.badge), color: accentColor }
        : variant === "outline"
          ? { border: `${BLOCK_TOKENS.divider.width}px solid ${accentColor}`, color: accentColor }
          : { backgroundColor: withAlpha(WHITE, 0.15), color: WHITE };
    return (
      <div
        ref={ref}
        data-element="BadgeGroup"
        className="flex flex-wrap"
        style={{ gap: itemSpacing, ...boxStyle({ margin }), ...style }}
        {...props}
      >
        {items.map((item, index) => {
          const Tag: React.ElementType = item.href ? "a" : "span";
          return (
            <Tag
              key={index}
              data-variant={variant}
              href={item.href}
              {...(item.href ? targetProps(item.target) : {})}
              className="inline-flex max-w-full items-center gap-1.5"
              style={{
                fontSize,
                fontWeight: WEIGHT[fontWeight],
                lineHeight: 1.4,
                padding: "4px 12px",
                borderRadius: shape === "rounded" ? 9999 : 4,
                ...look,
              }}
            >
              <BlockIcon name={item.icon} size={fontSize + 2} />
              {item.text}
            </Tag>
          );
        })}
      </div>
    );
  },
);
BadgeGroup.displayName = "BadgeGroup";

export { BadgeGroup };
