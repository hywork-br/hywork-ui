import type * as React from "react";

/**
 * Partes que o administrador configura no bloco do construtor (fundo, borda,
 * raio, sombra, cor e tamanho de título e texto). Cada parte aceita `className`
 * e `style`; o `style` vence a classe do padrão.
 */
export interface PartProps<K extends string> {
  classNames?: Partial<Record<K, string>>;
  styles?: Partial<Record<K, React.CSSProperties>>;
}
