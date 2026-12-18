import * as React from "react";

import { THEME_PRIMARY, THEME_TEXT, withAlpha, BLOCK_TOKENS } from "../../blocks/index";
import { BlockIcon, WHITE, WEIGHT, boxStyle, upper, type BlockElementProps } from "../block-element";

export interface SectionLabelProps
  extends Pick<BlockElementProps, "textColor" | "accentColor" | "margin">,
    Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  /** Até 40 caracteres. Sai sempre em caixa alta. */
  text: string;
  /** `filled`: fundo na cor do texto, letra branca. `outline`: borda e letra na cor principal. `soft`: cor principal a 10%. */
  variant?: "filled" | "outline" | "soft";
  /** Nome em `BLOCK_ICON_NAMES`, antes do texto. */
  icon?: string;
  /** `sm`: 11px. `md`: 12px. */
  size?: "sm" | "md";
  align?: "left" | "center" | "right";
}

const SIZE = { sm: 11, md: 12 } as const;
const JUSTIFY = { left: "flex-start", center: "center", right: "flex-end" } as const;

/** Etiqueta de seção (HCK-889, US-05): uma palavra ou duas em caixa alta que marcam o assunto do bloco. */
const SectionLabel = React.forwardRef<HTMLDivElement, SectionLabelProps>(
  ({ text, variant = "filled", icon, size = "sm", align = "left", textColor = THEME_TEXT, accentColor = THEME_PRIMARY, margin, style, ...props }, ref) => {
    const look: React.CSSProperties =
      variant === "filled"
        ? { backgroundColor: textColor, color: WHITE }
        : variant === "outline"
          ? { border: `${BLOCK_TOKENS.divider.width}px solid ${accentColor}`, color: accentColor }
          : { backgroundColor: withAlpha(accentColor, BLOCK_TOKENS.alpha.badge), color: accentColor };
    return (
      <div
        ref={ref}
        data-element="SectionLabel"
        className="flex"
        style={{ justifyContent: JUSTIFY[align], ...boxStyle({ margin }), ...style }}
        {...props}
      >
        <span
          data-variant={variant}
          className="inline-flex items-center gap-1.5 whitespace-nowrap"
          style={{
            fontSize: SIZE[size],
            fontWeight: WEIGHT.semibold,
            lineHeight: 1.4,
            letterSpacing: 2,
            padding: "4px 12px",
            borderRadius: 4,
            ...look,
          }}
        >
          <BlockIcon name={icon} size={SIZE[size] + 2} />
          {upper(text)}
        </span>
      </div>
    );
  },
);
SectionLabel.displayName = "SectionLabel";

export { SectionLabel };
