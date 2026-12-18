import { describe, expect, it } from "vitest";
import { blockStandards, BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT } from "./index";
import { expectWaveRules, props, resolved } from "./onda-helpers";

/** Os elementos da onda 2 da HCK-888 (HCK-896), pelo nome no resolver do Craft. Barra de Navegação e Fórum não têm prop visual de padrão. */
const wave2 = [
  "Video", "FileMedia", "EmbedElement", "Breadcrumb", "CampaignChallenges", "CampaignRanking", "EnhancedImageGallery", "CardCarousel",
  "Hydrive", "CollaboratorProfile", "DestaqueColaboradores", "Pessoas", "Organograma", "EventCalendar", "Calendar", "TabPanel",
  "AccordionComponent", "Divider", "Countdown", "Feed", "Footer",
];

describe("padrões da onda 2 (HCK-896)", () => {
  it("regras de todos: padrão presente, sem secundária, sem hex de marca, sem borda de linha, sem sombra", () => expectWaveRules(wave2));

  it("título 18px (seminegrito onde há peso) e texto 14px", () => {
    expect(props("Video")).toMatchObject({ headerSize: 18, fontSize: 14, headerColor: THEME_TEXT });
    expect(props("FileMedia")).toMatchObject({ titleSize: 18, titleFontWeight: "semibold" });
    expect(props("CardCarousel")).toMatchObject({ titleSize: 18, subtitleSize: 14, cardRadius: 8, cardShadow: "none" });
    expect(props("Pessoas")).toMatchObject({ titleFontSize: 18, titleFontWeight: 600, nameFontSize: 14, nameFontWeight: 500 });
    expect(props("Organograma")).toMatchObject({ titleFontSize: 18, descriptionFontSize: 14 });
    for (const name of ["Calendar", "TabPanel", "Countdown", "Feed"]) expect(props(name).headerSize, name).toBe(18);
    expect(props("Breadcrumb")).toMatchObject({ fontSize: 14, fontWeight: "normal" });
    expect(props("AccordionComponent")).toMatchObject({ titleSize: 14, titleWeight: "medium", contentSize: 14, borderWidth: 0, borderRadius: 8 });
  });

  it("cores do tema: principal nos destaques, texto nos textos, contraste sobre a principal", () => {
    expect(props("CampaignChallenges")).toMatchObject({ accentColor: THEME_PRIMARY, textColor: THEME_TEXT });
    expect(props("CampaignRanking").accentColor).toBe(THEME_PRIMARY);
    expect(props("CollaboratorProfile").primaryColor).toBe(THEME_PRIMARY);
    expect(props("DestaqueColaboradores").primaryColor).toBe(THEME_PRIMARY);
    expect(props("TabPanel")).toMatchObject({ activeTabBackground: THEME_PRIMARY, activeTabTextColor: BRAND_FOREGROUND });
    expect(props("Footer")).toMatchObject({ backgroundColor: THEME_PRIMARY, textColor: BRAND_FOREGROUND });
    expect(props("Footer").background).toMatchObject({ color: THEME_PRIMARY });
    expect(props("Countdown")).toMatchObject({ accentColor: THEME_PRIMARY, progressBarColor: THEME_PRIMARY });
  });

  it("divisor no cinza da base; elementos soltos sem fundo e sem espaço interno", () => {
    expect(props("Divider")).toMatchObject({ color: "#E5E7EB", thickness: 1, margin: { top: 0, right: 0, bottom: 24, left: 0 } });
    expect(props("EmbedElement").padding).toEqual({ top: 0, right: 0, bottom: 0, left: 0 });
    expect(props("Video")).toMatchObject({ padding: { top: 0, right: 0, bottom: 0, left: 0 }, backgroundColor: "transparent" });
    expect(props("Breadcrumb").padding).toEqual({ top: 0, right: 0, bottom: 0, left: 0 });
    expect(props("Feed").padding).toEqual({ top: 24, right: 24, bottom: 24, left: 24 });
  });

  it("margem externa 0 nos lados e no topo e 24 embaixo", () => {
    for (const name of ["Video", "FileMedia", "EmbedElement", "Breadcrumb", "CardCarousel", "Hydrive", "Calendar", "TabPanel", "Countdown", "Feed", "Footer", "Divider"]) {
      expect(props(name).margin, name).toEqual({ top: 0, right: 0, bottom: 24, left: 0 });
    }
  });

  it("página com o que o componente gravava passa ao padrão novo, e o escolhido fica", () => {
    expect(resolved("Feed", { headerSize: 32, margin: { top: 50, right: 0, bottom: 50, left: 0 }, padding: { top: 0, right: 20, bottom: 0, left: 20 } })).toMatchObject({
      headerSize: 18, margin: { top: 0, right: 0, bottom: 24, left: 0 }, padding: { top: 24, right: 24, bottom: 24, left: 24 },
    });
    expect(resolved("CampaignRanking", { accentColor: "#f97316" }).accentColor).toBe(THEME_PRIMARY);
    expect(resolved("CampaignRanking", { accentColor: "#123456" }).accentColor).toBe("#123456");
    expect(resolved("Footer", { backgroundColor: "#1f2937", textColor: "#ffffff" })).toMatchObject({ backgroundColor: THEME_PRIMARY, textColor: BRAND_FOREGROUND });
    expect(resolved("Pessoas", { titleFontSize: 24, titleFontWeight: 700 })).toMatchObject({ titleFontSize: 18, titleFontWeight: 600 });
    expect(resolved("Pessoas", { titleFontSize: 30 }).titleFontSize).toBe(30);
  });

  it("o padrão antigo (137) vai para o legado", () => {
    expect(resolved("FileMedia", { titleSize: 20, titleFontWeight: "bold" })).toMatchObject({ titleSize: 18, titleFontWeight: "semibold" });
    expect(resolved("Countdown", { accentColor: "hsl(var(--primary))", headerSize: 24 }).headerSize).toBe(18);
    expect(blockStandards.find(({ names }) => names.includes("Footer"))!.legacy.backgroundColor).toEqual(["#1f2937"]);
  });
});
