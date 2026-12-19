import { describe, expect, it } from "vitest";
import { BLOCK_TOKENS, blockCraftDefaults, blockStandards, BRAND_FOREGROUND, resolveBlocks, THEME_PRIMARY, THEME_TEXT } from "./index";

/** Os elementos da onda 1 da HCK-888, pelo nome no resolver do Craft (os Aniversariantes são da HCK-894). */
const wave1 = [
  "Banner", "RichText", "Button", "Image", "HeroSection",
  "Container", "TwoEqualColumns", "ThreeEqualColumns", "SidebarMainLayout", "ThreeColumnsWideCenter",
  "NewHiresCarousel", "CompanyTimeCarousel", "Campaigns", "MediaGalleryElement", "HighlightedLinks", "QuickLinks",
  "NewsWebpart", "DocumentManagement", "MyPendingActions", "SourceBlock",
];
const props = (name: string) => blockCraftDefaults(name)!.props as Record<string, any>;
const page = (name: string, saved: object) => ({ a: { type: { resolvedName: name }, props: saved } });
const resolved = (name: string, saved: object) => resolveBlocks(page(name, saved)).a.props as Record<string, any>;

describe("padrões da onda 1 (HCK-895)", () => {
  it("todo elemento da onda tem padrão, e nenhum usa a cor secundária", () => {
    for (const name of wave1) {
      expect(blockCraftDefaults(name), name).toBeDefined();
      expect(JSON.stringify(props(name)), name).not.toContain("theme-secondary");
    }
  });

  it("nenhum hex fixo além do cinza dos divisores, do branco dos cards e da película preta", () => {
    const allowed = new Set([BLOCK_TOKENS.divider.color, BLOCK_TOKENS.background.card, BLOCK_TOKENS.background.card.toLowerCase(), "#000000"]);
    for (const name of wave1) {
      const hexes = JSON.stringify(props(name)).match(/#[\da-f]{3,8}\b/gi) ?? [];
      expect(hexes.filter((hex) => !allowed.has(hex)), name).toEqual([]);
    }
  });

  it("nenhuma borda de linha e nenhuma sombra (PO, 68376)", () => {
    const widths = (value: unknown, path = ""): [string, unknown][] =>
      typeof value !== "object" || value === null
        ? []
        : Object.entries(value).flatMap(([key, inner]) =>
            /width$/i.test(key) && typeof inner === "number" ? [[`${path}.${key}`, inner] as [string, unknown]] : widths(inner, `${path}.${key}`),
          ).filter(([p]) => /border/i.test(p));
    for (const name of wave1) {
      for (const [path, width] of widths(props(name))) expect(width, `${name}${path}`).toBe(0);
    }
    expect(props("NewsWebpart").cardShadow).toBe("none");
    expect(props("SourceBlock").items).toMatchObject({ shadow: "none", borderWidth: 0, radius: 8 });
    expect(props("Image").shadow).toBe("none");
  });

  it("todo elemento novo nasce com 20 nos 4 lados; a coluna interna fica com 0 (HCK-888, 18/12)", () => {
    expect(props("Container").padding).toEqual({ top: 20, right: 20, bottom: 20, left: 20 });
    for (const name of ["TwoEqualColumns", "ThreeEqualColumns", "SidebarMainLayout", "ThreeColumnsWideCenter"]) {
      expect(props(name)).toMatchObject({ padding: 0, gap: 16 });
    }
  });

  it("título do elemento 18px seminegrito e texto 14px, nos elementos que têm a prop", () => {
    expect(props("Banner")).toMatchObject({ titleFontSize: 36, subtitleFontSize: 14 });
    expect(props("Image")).toMatchObject({ headerSize: 18, fontSize: 14, headerColor: THEME_TEXT });
    expect(props("MediaGalleryElement")).toMatchObject({ titleSize: 18, titleFontWeight: "semibold" });
    expect(props("HighlightedLinks")).toMatchObject({ titleSize: 18, cardTitleSize: 14, gap: 16 });
    expect(props("QuickLinks")).toMatchObject({ titleFontSize: 18, linkFontSize: 14, descriptionFontSize: 12 });
    expect(props("NewsWebpart")).toMatchObject({ titleSize: 14, excerptSize: 14, dateSize: 12 });
    expect(props("MyPendingActions")).toMatchObject({ titleFontSize: 18, subtitleFontSize: 14, descriptionFontSize: 14 });
    expect(props("SourceBlock")).toMatchObject({ titleFontSize: 18, subtitleFontSize: 14, descriptionFontSize: 14 });
    for (const name of ["NewHiresCarousel", "CompanyTimeCarousel"]) {
      expect(props(name)).toMatchObject({ headerSize: 18, fontSize: 14, nameSize: 16, cardSpacing: 16 });
    }
  });

  it("cores seguem a tabela da US-03", () => {
    for (const name of ["NewHiresCarousel", "CompanyTimeCarousel"]) {
      expect(props(name)).toMatchObject({
        accentColor: THEME_PRIMARY, dateColor: THEME_PRIMARY, buttonColor: THEME_PRIMARY, buttonTextColor: BRAND_FOREGROUND,
        headerColor: THEME_TEXT, textColor: THEME_TEXT,
      });
    }
    expect(props("Button")).toMatchObject({ backgroundColor: THEME_PRIMARY, textColor: BRAND_FOREGROUND, borderRadius: 8 });
    expect(props("Banner")).toMatchObject({ backgroundColor: THEME_PRIMARY, textColor: BRAND_FOREGROUND, buttonColor: BRAND_FOREGROUND, buttonTextColor: THEME_PRIMARY });
    expect(props("Banner").background).toMatchObject({ color: THEME_PRIMARY });
    expect(props("HeroSection")).toMatchObject({ backgroundColor: THEME_PRIMARY, textColor: BRAND_FOREGROUND });
    expect(props("Campaigns")).toMatchObject({ accentColor: THEME_PRIMARY, textColor: THEME_TEXT });
    expect(props("QuickLinks")).toMatchObject({ accentColor: THEME_PRIMARY, titleColor: THEME_TEXT, textColor: THEME_TEXT });
    expect(props("NewsWebpart")).toMatchObject({ accentColor: THEME_PRIMARY, titleColor: THEME_TEXT, textColor: THEME_TEXT });
  });

  it("o card de Campanhas continua branco em minúsculas, que o componente compara para usar o degradê", () => {
    expect(props("Campaigns").cardBackgroundColor).toBe("#ffffff");
  });

  it("margem externa 0 nos lados e no topo e 24 embaixo", () => {
    for (const name of wave1.filter((n) => !["TwoEqualColumns", "ThreeEqualColumns", "SidebarMainLayout", "ThreeColumnsWideCenter"].includes(n))) {
      expect(props(name).margin, name).toEqual({ top: 0, right: 0, bottom: 24, left: 0 });
    }
  });

  it("página com o que o componente gravava passa ao padrão novo, e o escolhido fica", () => {
    expect(resolved("Banner", { titleFontSize: 36, subtitleFontSize: 18, backgroundColor: "#014973", textColor: "#ffffff", margin: { top: 0, right: 20, bottom: 0, left: 20 } })).toMatchObject({
      subtitleFontSize: 14, backgroundColor: THEME_PRIMARY, textColor: BRAND_FOREGROUND, margin: { top: 0, right: 0, bottom: 24, left: 0 },
    });
    expect(resolved("Container", { padding: { top: 16, right: 16, bottom: 16, left: 16 } }).padding).toEqual({ top: 20, right: 20, bottom: 20, left: 20 });
    expect(resolved("Container", { padding: { top: 40, right: 40, bottom: 40, left: 40 } }).padding).toEqual({ top: 40, right: 40, bottom: 40, left: 40 });
    expect(resolved("TwoEqualColumns", { padding: 16, gap: 24 })).toMatchObject({ padding: 0, gap: 24 });
    expect(resolved("Button", { backgroundColor: "#ff0000" })).toMatchObject({ backgroundColor: "#ff0000", borderRadius: 8 });
    expect(resolved("NewHiresCarousel", { buttonColor: "#10b981", accentColor: "#10b981" })).toMatchObject({ buttonColor: THEME_PRIMARY, accentColor: THEME_PRIMARY });
  });

  it("o padrão da 137 vai para o legado: página com ele segue o padrão novo", () => {
    expect(resolved("HighlightedLinks", { titleSize: 20, titleColor: "#111827", cardBorderRadius: 16 })).toMatchObject({ titleSize: 18, titleColor: THEME_TEXT, cardBorderRadius: 8 });
    expect(resolved("MediaGalleryElement", { titleSize: 20, titleFontWeight: "bold" })).toMatchObject({ titleSize: 18, titleFontWeight: "semibold" });
    expect(blockStandards.find(({ names }) => names.includes("Button"))!.legacy.borderRadius).toEqual(expect.arrayContaining([4, 12]));
  });

  it("no Banner, texto escolhido mantém o fundo antigo para não perder o contraste", () => {
    expect(resolved("Banner", { backgroundColor: "#014973", textColor: "#111111" })).toMatchObject({ textColor: "#111111", backgroundColor: "#014973" });
  });
});
