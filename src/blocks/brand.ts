/**
 * A cor do cliente como valor de uma prop de bloco (HCK-137). Editor e portal escrevem a marca do
 * workspace em `--primary`, então o valor gravado é sempre este texto e segue a marca quando ela muda.
 */
export const BRAND_COLOR = "hsl(var(--primary))";

/**
 * As quatro cores do tema da intranet como valor de prop (HCK-888, US-03). `THEME_PRIMARY` é a marca.
 * As outras leem `--theme-*`, que o tokens/core.css resolve a partir do gancho `--hw-theme-*`
 * escrito por `themeVars()`. A secundária existe para o seletor; nenhum padrão a usa (PO, 17/12/2026).
 */
export const THEME_PRIMARY = BRAND_COLOR;
export const THEME_TEXT = "hsl(var(--theme-text))";
export const THEME_SECONDARY = "hsl(var(--theme-secondary))";
export const THEME_BACKGROUND = "hsl(var(--theme-background))";

export type ThemeColorKey = "primary" | "secondary" | "text" | "background";

export const THEME_COLORS: readonly { key: ThemeColorKey; label: string; value: string }[] = [
  { key: "primary", label: "Cor principal", value: THEME_PRIMARY },
  { key: "secondary", label: "Cor secundária", value: THEME_SECONDARY },
  { key: "text", label: "Cor do texto", value: THEME_TEXT },
  { key: "background", label: "Cor de fundo", value: THEME_BACKGROUND },
];

/** Qual cor do tema é o valor gravado numa prop; `null` para cor personalizada. */
export const themeColorKeyOf = (value: string): ThemeColorKey | null =>
  THEME_COLORS.find((color) => color.value === value)?.key ?? null;

/** Texto e ícone sobre a cor do cliente: branco ou escuro, o que se lê melhor. */
export const BRAND_FOREGROUND = "hsl(var(--primary-foreground))";

/**
 * A cor de um bloco com transparência, seja ela `#rrggbb` escolhido pelo administrador ou a cor do
 * cliente. Substitui o `${cor}15`, que só funciona com hexadecimal.
 */
export const withAlpha = (color: string, alpha: number): string => {
  const variable = /^hsl\((var\(--[\w-]+\))\)$/.exec(color);
  if (variable) return `hsl(${variable[1]} / ${alpha})`;
  const hex = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(color)?.[1];
  if (!hex) return color;
  const full = hex.length === 3 ? hex.replace(/./g, "$&$&") : hex;
  const channels = [0, 2, 4].map((start) => Number.parseInt(full.slice(start, start + 2), 16));
  return `rgba(${channels.join(", ")}, ${alpha})`;
};
