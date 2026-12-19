/** As chaves dos estilos de texto do tema (HCK-898, US-02); cada uma tem a classe `hw-text-<chave-com-hífen>` nos fronts. */
export const TEXT_STYLE_KEYS = ["display", "title_large", "title", "subtitle", "body", "overline", "caption"] as const;
export type TextStyleKey = (typeof TEXT_STYLE_KEYS)[number];

/** A classe CSS do estilo, ou undefined se a chave não é do tema. */
export const textStyleClassName = (key?: string): string | undefined =>
  (TEXT_STYLE_KEYS as readonly string[]).includes(key ?? "") ? `hw-text-${key!.replace(/_/g, "-")}` : undefined;
