import { Editor } from "@tiptap/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import StarterKit from "@tiptap/starter-kit";
import { ColorMark, TagBold, plainTextPaste } from "./color-mark";
import { DEFAULT_TEXT_BAR_LABELS, TextBar, clampInput } from "./text-bar";
import { RichTextEditor } from "./index";

const make = (content: string) =>
  new Editor({
    element: document.createElement("div"),
    extensions: [StarterKit.configure({ bold: false }), TagBold, ColorMark],
    content,
    editorProps: { handlePaste: (view, event) => plainTextPaste(view, event) },
  });

describe("trecho do texto (US-02)", () => {
  it("estilo do tema grava a classe hw-text-<estilo> e restaurar tira", () => {
    const e = make("<p>Titulo</p>");
    e.chain().selectAll().setTextSpan({ textStyle: "title-large" }).run();
    expect(e.getHTML()).toContain('class="hw-text-title-large"');
    e.chain().selectAll().unsetTextSpan().run();
    expect(e.getHTML()).toBe("<p>Titulo</p>");
  });

  it("destaque grava hw-text-accent e sobrevive ao re-parse", () => {
    const e = make("<p>além das joias.</p>");
    e.chain().selectAll().setTextSpan({ accent: true }).run();
    const html = e.getHTML();
    expect(html).toContain('class="hw-text-accent"');
    const again = make(html);
    expect(again.getHTML()).toBe(html);
  });

  it("tamanho do celular grava --hw-fs-m e o do computador font-size", () => {
    const e = make("<p>x</p>");
    e.chain().selectAll().setTextSpan({ fontSize: "72", fontSizeMobile: "36", letterSpacing: "2", lineHeight: "1.2", textTransform: "uppercase" }).run();
    const html = e.getHTML();
    for (const part of ["font-size: 72px", "--hw-fs-m: 36px", "letter-spacing: 2px", "line-height: 1.2", "text-transform: uppercase"]) expect(html).toContain(part);
    expect(make(html).getHTML()).toBe(html);
  });

  it("peso grava font-weight e tablet grava --hw-fs-t, e sobrevivem ao re-parse", () => {
    const e = make("<p>x</p>");
    e.chain().selectAll().setTextSpan({ fontWeight: "600", fontSizeTablet: "48" }).run();
    const html = e.getHTML();
    expect(html).toContain("font-weight: 600");
    expect(html).toContain("--hw-fs-t: 48px");
    expect(make(html).getHTML()).toBe(html);
  });

  it("combina estilo, cor e fonte no mesmo span", () => {
    const e = make("<p>x</p>");
    e.chain().selectAll().setTextSpan({ textStyle: "display", color: "#ff0000", fontFamily: "Georgia" }).run();
    const html = e.getHTML();
    expect(html).toContain('class="hw-text-display"');
    expect(html).toContain("font-family: Georgia");
    expect(html).toMatch(/color: (#ff0000|rgb\(255, 0, 0\))/);
  });

  it("colar entra sem a formatação de origem", () => {
    const e = make("<p></p>");
    const event = { clipboardData: { getData: (t: string) => (t === "text/plain" ? "Texto do Word" : t === "text/html" ? '<b style="font-size:30pt">Texto do Word</b>' : "") } } as unknown as ClipboardEvent;
    e.view.someProp("handlePaste", (f) => f(e.view, event, null as never));
    expect(e.getHTML()).toBe("<p>Texto do Word</p>");
  });
});

describe("limites", () => {
  it("120 é o teto, com a mensagem do card", () => {
    expect(clampInput("150", 10, 120, "min {min}", "O tamanho máximo é {max}px.")).toEqual({ value: "120", message: "O tamanho máximo é 120px." });
    expect(clampInput("72", 10, 120, "", "")).toEqual({ value: "72", message: null });
    expect(clampInput("1,5", 0.8, 2.5, "", "")).toEqual({ value: "1.5", message: null });
    expect(clampInput("3", 10, 120, "O tamanho mínimo é {min}px.", "").message).toBe("O tamanho mínimo é 10px.");
  });

  it("na barra, digitar 150 mostra a mensagem e vira 120", () => {
    render(<RichTextEditor value="<p>Oi</p>" onChange={() => undefined} textStyles={[{ key: "display", label: "Display" }]} />);
    const input = screen.getByLabelText("Tamanho no computador (px)") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "150" } });
    fireEvent.blur(input);
    expect(screen.getByRole("alert").textContent).toBe("O tamanho máximo é 120px.");
    expect(input.value).toBe("120");
  });

  it("no Enter, 150 também mostra a mensagem e vira 120", () => {
    render(<RichTextEditor value="<p>Oi</p>" onChange={() => undefined} textStyles={[{ key: "display", label: "Display" }]} />);
    const input = screen.getByLabelText("Tamanho no computador (px)") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "150" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.getByRole("alert").textContent).toBe("O tamanho máximo é 120px.");
    expect(input.value).toBe("120");
  });

  it("a mensagem do Enter continua depois que o foco sai do campo", () => {
    render(<RichTextEditor value="<p>Oi</p>" onChange={() => undefined} textStyles={[{ key: "display", label: "Display" }]} />);
    const input = screen.getByLabelText("Tamanho no computador (px)") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "150" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.blur(input);
    expect(screen.getByRole("alert").textContent).toBe("O tamanho máximo é 120px.");
  });

  it("no tablet, 5 vira 10 e o \"…\" tem o peso", () => {
    render(<RichTextEditor value="<p>Oi</p>" onChange={() => undefined} textStyles={[{ key: "display", label: "Display" }]} />);
    fireEvent.click(screen.getByLabelText("Mais opções"));
    const input = screen.getByLabelText("Tamanho no tablet (px)") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "5" } });
    fireEvent.blur(input);
    expect(screen.getByRole("alert").textContent).toBe("O tamanho mínimo é 10px.");
    expect(screen.getByLabelText("Peso")).toBeTruthy();
  });

  it("sem textStyles não há barra nova", () => {
    const { container } = render(<RichTextEditor value="<p>Oi</p>" onChange={() => undefined} />);
    expect(container.querySelector("[data-text-bar]")).toBeNull();
  });
});

describe("barra flutuante", () => {
  const bar = (content = "<p>Olá mundo</p>") => {
    const e = make(content);
    e.commands.selectAll();
    const textStyles = [{ key: "display", label: "Display" }, { key: "title", label: "Título" }];
    const colors = [{ key: "accent", label: "Destaque", value: "#ee6c4d" }, { key: "text", label: "Texto", value: "#111111" }];
    render(<TextBar editor={e} anchor={null} textStyles={textStyles} colors={colors} fonts={{ heading: "Head", body: "Body" }} labels={DEFAULT_TEXT_BAR_LABELS} onLink={() => undefined} onImage={() => undefined} />);
    return e;
  };

  it("fica numa linha com o estilo, a fonte e o tamanho, e o resto no \"…\"", () => {
    bar();
    const el = document.querySelector("[data-text-bar]")!;
    expect(el.parentElement).toBe(document.body);
    expect(screen.getByLabelText("Estilo de texto")).toBeTruthy();
    expect(screen.getByLabelText("Fonte")).toBeTruthy();
    expect(screen.getByLabelText("Tamanho no computador (px)")).toBeTruthy();
    expect(screen.queryByLabelText("Peso")).toBeNull();
    fireEvent.click(screen.getByLabelText("Mais opções"));
    for (const l of ["Peso", "Tamanho no tablet (px)", "Tamanho no celular (px)", "Caixa", "Nível do título"]) expect(screen.getByLabelText(l)).toBeTruthy();
  });

  it("tamanho 72 vira font-size no trecho selecionado e 150 vira 120", () => {
    const e = bar();
    const input = screen.getByLabelText("Tamanho no computador (px)");
    fireEvent.change(input, { target: { value: "72" } });
    fireEvent.blur(input);
    expect(e.getHTML()).toContain("font-size: 72px");
    fireEvent.change(input, { target: { value: "150" } });
    fireEvent.blur(input);
    expect(e.getHTML()).toContain("font-size: 120px");
  });

  it("estilo e cor do tema gravam a classe e a cor no trecho", () => {
    const e = bar();
    fireEvent.change(screen.getByLabelText("Estilo de texto"), { target: { value: "display" } });
    expect(e.getHTML()).toContain("hw-text-display");
    fireEvent.click(screen.getByLabelText("Cor do trecho"));
    fireEvent.click(screen.getByLabelText("Texto"));
    expect(e.getHTML()).toMatch(/color: (#111111|rgb\(17, 17, 17\))/);
    fireEvent.click(screen.getByLabelText("Cor do trecho"));
    fireEvent.click(screen.getByLabelText("Destaque"));
    expect(e.getHTML()).toContain("hw-text-accent");
  });

  it("negrito e limpar formatação agem no trecho", () => {
    const e = bar();
    fireEvent.click(screen.getByLabelText("Negrito"));
    expect(e.getHTML()).toContain("<strong>");
    fireEvent.click(screen.getByLabelText("Limpar formatação"));
    expect(e.getHTML()).toBe("<p>Olá mundo</p>");
  });

  it("clicar nos botões não tira o foco do texto (mousedown cancelado)", () => {
    bar();
    expect(fireEvent.mouseDown(screen.getByLabelText("Negrito"))).toBe(false);
    expect(fireEvent.mouseDown(screen.getByLabelText("Estilo de texto"))).toBe(true);
  });
});
