import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { describe, expect, it } from "vitest";

import TextAlign from "@tiptap/extension-text-align";

import { ColorMark, KeepBlockStyle } from "./color-mark";

// Round-trip pelo TipTap real: define o conteúdo, lê de volta o HTML e confere se
// a cor sobrevive ao re-parse — a quebra do HCK-314 / SUP-305.
function roundTrip(html: string): string {
  const editor = new Editor({
    element: document.createElement("div"),
    extensions: [StarterKit, ColorMark],
    content: html,
  });
  const out = editor.getHTML();
  editor.destroy();
  return out;
}

describe("ColorMark round-trip (HCK-314)", () => {
  it("preserva a cor do texto ao re-parsear (rgb, hex e nome)", () => {
    expect(roundTrip('<p><span style="color: rgb(255, 0, 0)">x</span></p>')).toMatch(
      /color/i,
    );
    expect(roundTrip('<p><span style="color: #ff0000">x</span></p>')).toMatch(/color/i);
    expect(roundTrip('<p><span style="color: red">x</span></p>')).toMatch(/color/i);
  });

  it("não adiciona cor a um span sem cor inline", () => {
    expect(roundTrip("<p><span>sem cor</span></p>")).not.toMatch(/color/i);
  });
});

describe("personalização que vem do HTML salvo (HCK-889)", () => {
  const abrir = (html: string): string => {
    const editor = new Editor({
      element: document.createElement("div"),
      extensions: [StarterKit, ColorMark, KeepBlockStyle, TextAlign.configure({ types: ["heading", "paragraph"] })],
      content: html,
    });
    const out = editor.getHTML();
    editor.destroy();
    return out;
  };

  it("mantém o tamanho, o peso e a cor gravados no título e no parágrafo", () => {
    const out = abrir('<h3 style="font-size:48px;font-weight:700;color:#000000">A Vivara</h3><p style="font-size:16px" class="hw-text-body">Texto</p>');
    expect(out).toMatch(/<h3[^>]*style="[^"]*font-size: 48px[^"]*font-weight: 700[^"]*color: (#000000|rgb\(0, 0, 0\))/);
    expect(out).toMatch(/<p[^>]*style="font-size: 16px;"/);
    expect(out).toMatch(/<p[^>]*class="hw-text-body"/);
  });

  it("mantém a cor gravada direto no itálico, sem perder o itálico", () => {
    const out = abrir('<h3>A Vivara <em style="color:#2f6f9f">vende histórias!</em></h3>');
    expect(out).toContain("<em>");
    expect(out).toMatch(/color: (#2f6f9f|rgb\(47, 111, 159\))/);
  });

  it("o alinhamento continua com o TextAlign, sem duplicar no estilo do bloco", () => {
    const out = abrir('<p style="text-align:center;font-size:18px">x</p>');
    expect(out.match(/text-align/g)).toHaveLength(1);
    expect(out).toContain("font-size: 18px");
  });

  it("bloco sem estilo sai como entrou", () => {
    expect(abrir("<p>simples</p>")).toBe("<p>simples</p>");
  });
});
