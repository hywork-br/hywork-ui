import { describe, expect, it } from "vitest";
import { THEME_PRIMARY, THEME_TEXT } from "./index";
import { expectWaveRules, props, resolved } from "./onda-helpers";

/** Os elementos da onda 3 da HCK-888 (HCK-897), pelo nome no resolver do Craft. O Agente da intranet não tem componente no construtor. */
const wave3 = [
  "RecognitionWall", "RecognitionsElement", "TopRecognitions", "AmbassadorsRanking", "EngagedRanking", "AcademyElement",
  "RewardsMyChallenges", "RewardsMonthRanking", "NewsListPageWithData", "CollaboratorsPage",
];

describe("padrões da onda 3 (HCK-897)", () => {
  it("regras de todos: padrão presente, sem secundária, sem hex de marca, sem borda de linha, sem sombra", () => expectWaveRules(wave3));

  it("título 18px (seminegrito onde há peso) e texto 14px", () => {
    expect(props("RecognitionWall")).toMatchObject({ headerSize: 18, fontSize: 14, headerColor: THEME_TEXT });
    expect(props("RecognitionsElement")).toMatchObject({ headerSize: 18, fontSize: 14, cardBorderWidth: 0, cardBorderRadius: 8, cardShadow: false });
    expect(props("TopRecognitions")).toMatchObject({ titleSize: 18, collaboratorPrimaryColor: THEME_PRIMARY });
    expect(props("AcademyElement")).toMatchObject({ titleSize: 18, titleColor: THEME_TEXT });
    for (const name of ["RewardsMyChallenges", "RewardsMonthRanking"]) expect(props(name).titleFontSize, name).toBe(18);
    expect(props("CollaboratorsPage")).toMatchObject({ titleFontSize: 18, titleFontWeight: "semibold", cardTitleFontSize: 14, cardTextFontSize: 14, cardShadow: false });
    expect(props("CollaboratorsPage").cardBorder).toMatchObject({ width: 0, radius: 8 });
  });

  it("cores do tema: nada de laranja nem azul fixos", () => {
    for (const name of ["AmbassadorsRanking", "EngagedRanking"]) expect(props(name)).toMatchObject({ accentColor: THEME_PRIMARY, textColor: THEME_TEXT });
    expect(props("NewsListPageWithData")).toMatchObject({ accentColor: THEME_PRIMARY, titleColor: THEME_TEXT, borderWidth: 0, borderRadius: 8, gap: 16 });
    expect(props("CollaboratorsPage").accentColor).toBe(THEME_PRIMARY);
  });

  it("moldura branca com canto 8, margem 24 embaixo e cards sem fundo", () => {
    for (const name of ["RecognitionWall", "RecognitionsElement", "TopRecognitions", "AcademyElement", "NewsListPageWithData", "CollaboratorsPage"]) {
      expect(props(name), name).toMatchObject({ padding: { top: 24, right: 24, bottom: 24, left: 24 }, margin: { top: 0, right: 0, bottom: 24, left: 0 } });
    }
    for (const name of ["RecognitionsElement", "TopRecognitions", "NewsListPageWithData", "CollaboratorsPage"]) expect(props(name).cardBackgroundColor, name).toBe("transparent");
  });

  it("página com o que o componente gravava passa ao padrão novo, e o escolhido fica", () => {
    expect(resolved("RecognitionWall", { headerSize: 32, margin: { top: 50, right: 0, bottom: 50, left: 0 } })).toMatchObject({ headerSize: 18, margin: { top: 0, right: 0, bottom: 24, left: 0 } });
    expect(resolved("AmbassadorsRanking", { accentColor: "#f97316", textColor: "#0f172a" })).toMatchObject({ accentColor: THEME_PRIMARY, textColor: THEME_TEXT });
    expect(resolved("AmbassadorsRanking", { accentColor: "#123456" }).accentColor).toBe("#123456");
    expect(resolved("RecognitionsElement", { cardBorderRadius: 24, cardSpacing: 24 })).toMatchObject({ cardBorderRadius: 8, cardSpacing: 16 });
    expect(resolved("TopRecognitions", { titleSize: 20 }).titleSize).toBe(18);
    expect(resolved("CollaboratorsPage", { titleFontWeight: "bold" }).titleFontWeight).toBe("semibold");
    expect(resolved("RecognitionWall", { headerSize: 40 }).headerSize).toBe(40);
  });
});
