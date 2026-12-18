import { expect } from "vitest";
import { BLOCK_TOKENS, blockCraftDefaults, resolveBlocks } from "./index";

/** Peças dos testes das ondas 2 e 3 da HCK-888: o padrão do bloco, a página resolvida e as três regras que valem para todos. */
export const props = (name: string) => blockCraftDefaults(name)!.props as Record<string, any>;
export const resolved = (name: string, saved: object) =>
  resolveBlocks({ a: { type: { resolvedName: name }, props: saved } }).a.props as Record<string, any>;

const borderWidths = (value: unknown, path = ""): [string, unknown][] =>
  typeof value !== "object" || value === null
    ? []
    : Object.entries(value).flatMap(([key, inner]) =>
        /width$/i.test(key) && typeof inner === "number" ? [[`${path}.${key}`, inner] as [string, unknown]] : borderWidths(inner, `${path}.${key}`),
      ).filter(([p]) => /border/i.test(p));

/** Todo elemento da onda tem padrão, sem cor secundária, sem hex além do cinza dos divisores, do branco e da película preta, e sem borda de linha. */
export const expectWaveRules = (names: readonly string[]) => {
  const allowed = new Set([BLOCK_TOKENS.divider.color, BLOCK_TOKENS.background.card, BLOCK_TOKENS.background.card.toLowerCase(), "#000000"]);
  for (const name of names) {
    expect(blockCraftDefaults(name), name).toBeDefined();
    const json = JSON.stringify(props(name));
    expect(json, name).not.toContain("theme-secondary");
    expect((json.match(/#[\da-f]{3,8}\b/gi) ?? []).filter((hex) => !allowed.has(hex)), name).toEqual([]);
    for (const [path, width] of borderWidths(props(name))) expect(width, `${name}${path}`).toBe(0);
    for (const key of ["showShadow", "cardShadow"]) expect([false, "none", undefined], `${name}.${key}`).toContain(props(name)[key]);
  }
};
