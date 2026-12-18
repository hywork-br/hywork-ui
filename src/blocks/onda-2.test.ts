import { describe, expect, it } from "vitest";
import { blockStandards, BRAND_FOREGROUND, THEME_PRIMARY, THEME_TEXT } from "./index";
import { expectWaveRules, props, resolved } from "./onda-helpers";

/** Os elementos da onda 2 da HCK-888 (HCK-896), pelo nome no resolver do Craft. Barra de Navegação, Fórum e Agente da intranet só têm cor, espaço e canto. */
const wave2 = [
  "Video", "FileMedia", "EmbedElement", "Breadcrumb", "CampaignChallenges", "CampaignRanking", "EnhancedImageGallery", "CardCarousel",
  "Hydrive", "CollaboratorProfile", "DestaqueColaboradores", "Pessoas", "Organograma", "EventCalendar", "Calendar", "TabPanel",
  "AccordionComponent", "Divider", "Countdown", "Feed", "Footer", "NavigationBar", "ForumComponent", "DoraAssistant",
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

  it("divisor no cinza da base; elementos soltos sem fundo, com 20 de espaço interno", () => {
    expect(props("Divider")).toMatchObject({ color: "#E5E7EB", thickness: 1, margin: { top: 0, right: 0, bottom: 24, left: 0 } });
    expect(props("EmbedElement").padding).toEqual({ top: 20, right: 20, bottom: 20, left: 20 });
    expect(props("Video")).toMatchObject({ padding: { top: 20, right: 20, bottom: 20, left: 20 }, backgroundColor: "transparent" });
    expect(props("Breadcrumb").padding).toEqual({ top: 20, right: 20, bottom: 20, left: 20 });
    expect(props("Feed").padding).toEqual({ top: 20, right: 20, bottom: 20, left: 20 });
  });

  it("legados que o editor lê nos craft.props antigos: página publicada com o padrão antigo recebe o novo", () => {
    const legacy = (name: string) => blockStandards.find(({ names }) => names.includes(name))!.legacy;
    expect(legacy("Pessoas")).toMatchObject({ nameColor: ["#111827"], jobColor: ["#6b7280"], descriptionColor: ["#6b7280"], descriptionFontSize: [13], margin: expect.arrayContaining([{ top: 0, right: 0, bottom: 0, left: 0 }]) });
    expect(legacy("Calendar").margin).toContainEqual({ top: 0, right: 0, bottom: 0, left: 0 });
    expect(legacy("Footer").background).toContainEqual(expect.objectContaining({ type: "gradient", color: "#1f2937", gradient: expect.objectContaining({ angle: 135 }), overlay: expect.objectContaining({ opacity: 0.3 }) }));
    expect(resolved("Footer", { background: legacy("Footer").background[0] }).background).toMatchObject({ type: "color", color: THEME_PRIMARY });
    expect(resolved("Pessoas", { nameColor: "#111827", jobColor: "#6b7280", descriptionFontSize: 13 })).toMatchObject({ nameColor: THEME_TEXT, descriptionFontSize: 14 });
    expect(resolved("Pessoas", { nameColor: "#123456" }).nameColor).toBe("#123456");
  });

  it("Calendário de Eventos: base completa e o antigo vira o padrão", () => {
    expect(props("EventCalendar")).toMatchObject({ headerSize: 18, headerColor: THEME_TEXT, textColor: THEME_TEXT, accentColor: THEME_PRIMARY, eventTextColor: BRAND_FOREGROUND, fontSize: 14, eventSize: 12, borderColor: "#E5E7EB" });
    expect(resolved("EventCalendar", { headerSize: 32, accentColor: "#3b82f6", eventSize: 11, padding: { top: 16, right: 16, bottom: 16, left: 16 }, backgroundColor: "#ffffff" })).toMatchObject({
      headerSize: 18, accentColor: THEME_PRIMARY, eventSize: 12, padding: { top: 20, right: 20, bottom: 20, left: 20 },
    });
  });

  it("Agente da intranet e Barra de Navegação: cores do tema no lugar do laranja e do azul", () => {
    expect(props("DoraAssistant")).toMatchObject({ titleFontSize: 18, descriptionFontSize: 14, titleColor: THEME_TEXT, buttonColor: THEME_PRIMARY });
    expect(resolved("DoraAssistant", { buttonColor: "#F15A24" }).buttonColor).toBe(THEME_PRIMARY);
    expect(props("NavigationBar")).toMatchObject({ textColor: THEME_TEXT, hoverTextColor: THEME_PRIMARY, activeColor: THEME_PRIMARY });
    expect(resolved("NavigationBar", { activeColor: "#3b82f6", textColor: "#1f272f" })).toMatchObject({ activeColor: THEME_PRIMARY, textColor: THEME_TEXT });
  });

  it("Academy: borda e fundo antigos voltam ao padrão", () => {
    const legacy = blockStandards.find(({ names }) => names.includes("AcademyElement"))!.legacy;
    expect(legacy.border).toBeDefined();
    expect(legacy.background).toBeDefined();
    expect(resolved("AcademyElement", { border: legacy.border[0] }).border.radius.topLeft).toBe(8);
  });

  it("margem externa 0 nos lados e no topo e 24 embaixo", () => {
    for (const name of ["Video", "FileMedia", "EmbedElement", "Breadcrumb", "CardCarousel", "Hydrive", "Calendar", "TabPanel", "Countdown", "Feed", "Footer", "Divider"]) {
      expect(props(name).margin, name).toEqual({ top: 0, right: 0, bottom: 24, left: 0 });
    }
  });

  it("página com o que o componente gravava passa ao padrão novo, e o escolhido fica", () => {
    expect(resolved("Feed", { headerSize: 32, margin: { top: 50, right: 0, bottom: 50, left: 0 }, padding: { top: 0, right: 20, bottom: 0, left: 20 } })).toMatchObject({
      headerSize: 18, margin: { top: 0, right: 0, bottom: 24, left: 0 }, padding: { top: 20, right: 20, bottom: 20, left: 20 },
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
