import * as React from "react";

import { BLOCK_TOKENS, THEME_PRIMARY, THEME_TEXT } from "../../blocks/index";
import { Avatar, AvatarFallback, AvatarImage } from "../avatar";
import { BlockIcon, ElementShell, GRID_COLS, cardStyle, clamp, colVars, textStyle, type BlockElementProps } from "../block-element";

export interface TestimonialItem {
  /** Até 300 caracteres. */
  quote: string;
  name: string;
  /** Cargo e área. */
  role?: string;
  /** Endereço da foto, redonda. O editor preenche pelo Perfil do Colaborador; sem foto, as iniciais. */
  photo?: string;
}

export interface TestimonialProps extends BlockElementProps {
  /** `highlight`: frase grande, aspas na cor principal. `cards`: depoimentos lado a lado em cards. */
  model?: "highlight" | "cards";
  items?: TestimonialItem[];
  /** 2 ou 3, só no modelo `cards`. No celular, 1 por linha. */
  columns?: number;
}

// shortcut: "frase grande" ainda não tem token (US-02, HCK-898); 24 vale até a 898 definir o estilo de texto.
const QUOTE_SIZE = 24;

/** As iniciais do nome: primeira e última palavra. */
export const initialsOf = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[words.length - 1][0] : (words[0] ?? "").slice(0, 2)).toLocaleUpperCase("pt-BR");
};

/** Depoimento (HCK-889, US-13): a fala de uma pessoa, com foto, nome e cargo. */
const Testimonial = React.forwardRef<HTMLDivElement, TestimonialProps>(
  (
    { model = "highlight", items = [], columns = 3, textColor = THEME_TEXT, accentColor = THEME_PRIMARY, itemSpacing = BLOCK_TOKENS.spacing.itemGap, ...shell },
    ref,
  ) => {
    const p = { textColor, accentColor, itemSpacing, ...shell };
    const cards = model === "cards";
    return (
      <div ref={ref}>
        <ElementShell name="Testimonial" isEmpty={items.length === 0} emptyMessage="Adicione o primeiro depoimento." {...p}>
          <ul
            data-model={model}
            className={cards ? GRID_COLS : "flex flex-col"}
            style={cards ? colVars(clamp(columns, 2, 3, 3), 1, itemSpacing) : { gap: itemSpacing * 2 }}
          >
            {items.map((item, index) => (
              <li key={index} className="flex">
                <figure className="flex w-full flex-col gap-4" style={cards ? { ...cardStyle(p), padding: BLOCK_TOKENS.spacing.framedPadding } : undefined}>
                  <span style={{ color: accentColor }}>
                    <BlockIcon name="quote" size={cards ? 24 : 40} />
                  </span>
                  <blockquote
                    className="whitespace-pre-line"
                    style={cards ? textStyle("body", textColor) : { ...textStyle("title", textColor), fontSize: QUOTE_SIZE, fontWeight: 400, lineHeight: 1.4 }}
                  >
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      {item.photo && <AvatarImage src={item.photo} alt={item.name} />}
                      <AvatarFallback>{initialsOf(item.name)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p style={textStyle("itemTitle", textColor)}>{item.name}</p>
                      {item.role && <p style={textStyle("caption", textColor, true)}>{item.role}</p>}
                    </div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </ElementShell>
      </div>
    );
  },
);
Testimonial.displayName = "Testimonial";

export { Testimonial };
