// Entrada pura — sem "use client" e sem CSS — para o padrão visual dos blocos do
// construtor de páginas. O editor (hywork-plataform) e o portal (hw-cloud-builder)
// usam as mesmas funções, para os dois lerem a página do mesmo jeito.
//   import { packBlocks, resolveBlocks } from "@hywork/ui/blocks";

export { blockCraftDefaults, blockStandards, packBlocks, resolveBlocks } from "./blocks/index";
export type { BlockStandard } from "./blocks/index";
