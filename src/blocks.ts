// Entrada pura — sem "use client" e sem CSS — para o padrão visual dos blocos do
// construtor de páginas. O editor (hywork-plataform) e o portal (hw-cloud-builder)
// usam as mesmas funções, para os dois lerem a página do mesmo jeito.
//   import { packBlocks, resolveBlocks } from "@hywork/ui/blocks";

export {
  BLOCK_TOKENS, BRAND_COLOR, BRAND_FOREGROUND, THEME_BACKGROUND, THEME_COLORS, THEME_PRIMARY, THEME_SECONDARY, THEME_TEXT,
  blockCraftDefaults, blockStandards, isCustomized, packBlocks, resolveBlocks, themeColorKeyOf, weightName, withAlpha,
} from "./blocks/index";
export type { BlockStandard, ThemeColorKey } from "./blocks/index";
