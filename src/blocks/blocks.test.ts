import { describe, expect, it } from "vitest";
import { blockCraftDefaults, blockStandards, BRAND_COLOR, packBlocks, resolveBlocks, withAlpha, type BlockStandard } from "./index";

const standards: BlockStandard[] = [
  {
    names: ["Button", "Botao"],
    props: { borderRadius: 12, backgroundColor: "brand", border: { width: 0, radius: { topLeft: 12 } } },
    legacy: { borderRadius: [4, 8], backgroundColor: ["#014973"], "border.radius.topLeft": [4] },
  },
];
const page = (props: object, custom: object = {}, name = "Button") => ({
  ROOT: { type: { resolvedName: "Element" }, props: { borderRadius: 4 }, nodes: ["a"] },
  a: { type: { resolvedName: name }, props, custom, parent: "ROOT" },
});
const resolved = (props: object, custom?: object, name?: string) =>
  resolveBlocks(page(props, custom, name), standards).a.props;

describe("resolveBlocks", () => {
  it("troca o valor que era padrão e mantém o que o administrador escolheu", () => {
    expect(resolved({ text: "Ir", borderRadius: 4, backgroundColor: "#ff0000" })).toEqual({
      text: "Ir",
      borderRadius: 12,
      backgroundColor: "#ff0000",
      border: { width: 0, radius: { topLeft: 12 } },
    });
  });

  it("olha cada campo do objeto, e não o objeto inteiro", () => {
    expect(resolved({ border: { radius: { topLeft: 4 }, width: 3 } })).toMatchObject({
      border: { width: 3, radius: { topLeft: 12 } },
    });
  });

  it("no bloco marcado, respeita até o valor igual a um padrão antigo", () => {
    expect(resolved({ borderRadius: 4 }, { standard: true })).toMatchObject({ borderRadius: 4 });
  });

  it("mantém zero, vazio e falso escolhidos", () => {
    expect(resolved({ borderRadius: 0, backgroundColor: "" })).toMatchObject({ borderRadius: 0, backgroundColor: "" });
  });

  it("reconhece o bloco pelo outro nome e não toca nos demais nem no original", () => {
    const content = page({ borderRadius: 4 }, {}, "Botao");
    const before = structuredClone(content);
    const result = resolveBlocks(content, standards);
    expect(result.a.props).toMatchObject({ borderRadius: 12 });
    expect(result.ROOT).toBe(content.ROOT);
    expect(content).toEqual(before);
  });

  it("devolve o mesmo objeto quando nenhum bloco segue o padrão", () => {
    const content = page({ borderRadius: 4 }, {}, "Feed");
    expect(resolveBlocks(content, standards)).toBe(content);
    expect(resolveBlocks(page({ borderRadius: 4 }), []).a.props).toEqual({ borderRadius: 4 });
    expect(resolveBlocks(null, standards)).toBeNull();
  });
});

describe("packBlocks", () => {
  it("grava só as escolhas, e a página reabre igual", () => {
    const opened = resolveBlocks(page({ text: "Ir", borderRadius: 4, backgroundColor: "#ff0000" }), standards);
    const saved = packBlocks(opened, standards);
    expect(saved.a.props).toEqual({ text: "Ir", backgroundColor: "#ff0000" });
    expect(resolveBlocks(saved, standards)).toEqual(opened);
  });

  it("não perde a escolha de um valor que já foi padrão", () => {
    const opened = resolveBlocks(page({ borderRadius: 8 }), standards);
    const edited = { ...opened, a: { ...opened.a, props: { ...opened.a.props, borderRadius: 8 } } };
    expect(resolveBlocks(packBlocks(edited, standards), standards).a.props).toMatchObject({ borderRadius: 8 });
  });

  it("faz a página salva acompanhar a próxima mudança do padrão", () => {
    const saved = packBlocks(resolveBlocks(page({ backgroundColor: "#ff0000" }), standards), standards);
    const next = [{ ...standards[0]!, props: { ...standards[0]!.props, borderRadius: 20 } }];
    expect(resolveBlocks(saved, next).a.props).toMatchObject({ borderRadius: 20, backgroundColor: "#ff0000" });
  });

  it("não mexe em bloco ainda não marcado nem em objeto alterado em parte", () => {
    const old = page({ borderRadius: 12 });
    expect(packBlocks(old, standards).a.props).toEqual({ borderRadius: 12 });
    const border = { radius: { topLeft: 12 }, width: 2 };
    expect(packBlocks(page({ border }, { standard: true }), standards).a.props).toEqual({ border });
  });
});

describe("blockCraftDefaults", () => {
  it("dá o padrão e a marca do bloco novo", () => {
    expect(blockCraftDefaults("Botao", standards)).toEqual({ props: standards[0]!.props, custom: { standard: true } });
    expect(blockCraftDefaults("Feed", standards)).toBeUndefined();
  });
});

describe("blockStandards", () => {
  it("cada nome de bloco aparece uma vez só", () => {
    const names = blockStandards.flatMap((standard) => standard.names);
    expect(names.length).toBe(new Set(names).size);
  });

  it("troca a cor antiga pela do cliente e mantém a escolhida", () => {
    expect(resolveBlocks(page({ backgroundColor: "#014973" }, {}, "Button")).a.props).toMatchObject({ backgroundColor: BRAND_COLOR });
    expect(resolveBlocks(page({ backgroundColor: "#ff0000" }, {}, "Button")).a.props).toMatchObject({ backgroundColor: "#ff0000" });
  });
});

describe("fundo e texto que andam juntos", () => {
  const carousel = (props: object, custom?: object) => resolveBlocks(page(props, custom, "NewHiresCarousel")).a.props;

  it("mantém o texto antigo quando só o fundo foi escolhido, e o contrário", () => {
    expect(carousel({ buttonColor: "#1e668f", buttonTextColor: "#ffffff" })).toMatchObject({ buttonColor: "#1e668f", buttonTextColor: "#ffffff" });
    expect(resolveBlocks(page({ backgroundColor: "#014973", textColor: "#ffee00" })).a.props).toMatchObject({ backgroundColor: "#014973", textColor: "#ffee00" });
  });

  it("troca os dois quando nenhum foi escolhido", () => {
    const [old] = blockStandards.find(({ names }) => names.includes("NewHiresCarousel"))!.legacy.buttonColor!;
    expect(carousel({ buttonColor: old, buttonTextColor: "#ffffff" })).toMatchObject({ buttonColor: "#ffffff", buttonTextColor: "#1a1a1a" });
  });

  it("não interfere no bloco marcado", () => {
    expect(carousel({ buttonColor: "#1e668f" }, { standard: true })).toMatchObject({ buttonTextColor: "#1a1a1a" });
  });
});

describe("withAlpha", () => {
  it("aceita hexadecimal, a cor do cliente e devolve o resto como veio", () => {
    expect(withAlpha("#ff0000", 0.1)).toBe("rgba(255, 0, 0, 0.1)");
    expect(withAlpha("#f00", 0.1)).toBe("rgba(255, 0, 0, 0.1)");
    expect(withAlpha(BRAND_COLOR, 0.1)).toBe("hsl(var(--primary) / 0.1)");
    expect(withAlpha("transparent", 0.1)).toBe("transparent");
  });
});

describe("blocos de Interações (HCK-917)", () => {
  it("o laranja que era padrão vira a cor do cliente; a cor escolhida fica", () => {
    const de = (accentColor: string) => resolveBlocks(page({ accentColor, padding: { top: 24, right: 0, bottom: 24, left: 0 } }, {}, "InteractionPoll")).a.props;
    expect(de("#f97316")).toMatchObject({ accentColor: BRAND_COLOR, padding: { top: 24, right: 24, bottom: 24, left: 24 } });
    expect(de("#00aa55")).toMatchObject({ accentColor: "#00aa55" });
  });
});
