import type { EditorView } from "@tiptap/pm/view";
import { Extension, Mark, getMarkAttributes } from "@tiptap/core";

// Declara o comando de cor no tipo do tiptap, como a biblioteca prevê para
// extensões próprias.
declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    bold: { setBold: () => ReturnType; toggleBold: () => ReturnType; unsetBold: () => ReturnType };
    color: {
      setColor: (color: string) => ReturnType;
      unsetColor: () => ReturnType;
    };
    textSpan: {
      /** Mescla os atributos no trecho; `null` limpa o atributo. Sem atributo sobrando, tira o span. */
      setTextSpan: (attrs: Partial<TextSpanAttrs>) => ReturnType;
      /** "Restaurar estilo do tema": tira estilo, destaque, cor e ajustes do trecho. */
      unsetTextSpan: () => ReturnType;
    };
  }
}

export interface TextSpanAttrs {
  color: string | null;
  /** Chave do estilo do tema (`title-large`): grava `class="hw-text-title-large"`. */
  textStyle: string | null;
  /** Cor de destaque do tema: grava `class="hw-text-accent"`. */
  accent: boolean | null;
  fontFamily: string | null;
  /** px, computador. */
  fontSize: string | null;
  /** px, tablet: grava `style="--hw-fs-t:<px>px"`. */
  fontSizeTablet: string | null;
  /** 400, 500, 600 ou 700: grava `font-weight`. */
  fontWeight: string | null;
  /** px, celular: grava `style="--hw-fs-m:<px>px"`. */
  fontSizeMobile: string | null;
  textTransform: "uppercase" | "capitalize" | null;
  /** px. */
  letterSpacing: string | null;
  lineHeight: string | null;
}

const ACCENT_CLASS = "hw-text-accent";
const STYLE_CLASS = /^hw-text-(?!accent$)([a-z-]+)$/;
const classesOf = (el: Element) => Array.from(el.classList);
const num = (v: string) => (v && !Number.isNaN(parseFloat(v)) ? String(parseFloat(v)) : null);

/** Um atributo que vira uma declaração de estilo: `name` é a chave em TextSpanAttrs. */
const styled = (name: keyof TextSpanAttrs, cssProp: string, parse: (el: HTMLElement) => string | null, fmt: (v: string) => string = (v) => v) => [
  name,
  {
    default: null,
    parseHTML: (el: Element) => (el instanceof HTMLElement ? parse(el) : null),
    renderHTML: (a: Record<string, unknown>) => (a[name] ? { style: `${cssProp}: ${fmt(String(a[name]))}` } : {}),
  },
] as const;

/** O span é nosso quando traz cor ou qualquer ajuste do trecho. */
const isOurSpan = (el: HTMLElement) =>
  !!(el.style.color || el.style.fontFamily || el.style.fontSize || el.style.textTransform || el.style.letterSpacing || el.style.lineHeight ||
    el.style.getPropertyValue("--hw-fs-m") || el.style.getPropertyValue("--hw-fs-t") || el.style.fontWeight || classesOf(el).some((c) => c === ACCENT_CLASS || STYLE_CLASS.test(c)));

/**
 * Marca de cor do texto — e do resto do trecho (estilo do tema, destaque, fonte, tamanho, caixa, espaço e altura).
 *
 * O parse é feito por `tag: "span"` com cor inline, e NÃO por `{ style: "color" }`.
 * A regra baseada em `style` não re-extrai o atributo `color` ao re-parsear o HTML
 * salvo: a marca era reaplicada sem valor e o `renderHTML` devolvia um `<span>` sem
 * `style`, de modo que a cor sumia ao reselecionar o elemento no construtor e reentrar
 * no modo de edição (HCK-314 / SUP-305). Negrito, link e tamanho sobreviviam porque
 * usam regras de tag do StarterKit/Link; só a cor quebrava.
 */
export const ColorMark = Mark.create({
  name: "color",
  addOptions() {
    return {
      types: ["textStyle"],
    };
  },
  addAttributes() {
    return {
      ...Object.fromEntries([
        styled("fontFamily", "font-family", (el) => el.style.fontFamily || null),
        styled("fontSize", "font-size", (el) => num(el.style.fontSize), (v) => `${v}px`),
        styled("fontSizeTablet", "--hw-fs-t", (el) => num(el.style.getPropertyValue("--hw-fs-t")), (v) => `${v}px`),
        styled("fontWeight", "font-weight", (el) => num(el.style.fontWeight)),
        styled("fontSizeMobile", "--hw-fs-m", (el) => num(el.style.getPropertyValue("--hw-fs-m")), (v) => `${v}px`),
        styled("textTransform", "text-transform", (el) => el.style.textTransform || null),
        styled("letterSpacing", "letter-spacing", (el) => num(el.style.letterSpacing), (v) => `${v}px`),
        styled("lineHeight", "line-height", (el) => num(el.style.lineHeight)),
      ]),
      textStyle: {
        default: null,
        parseHTML: (el: Element) => classesOf(el).map((c) => STYLE_CLASS.exec(c)?.[1]).find(Boolean) ?? null,
        renderHTML: (a: Record<string, unknown>) => (a.textStyle ? { class: `hw-text-${a.textStyle}` } : {}),
      },
      accent: {
        default: null,
        parseHTML: (el: Element) => (el.classList.contains(ACCENT_CLASS) ? true : null),
        renderHTML: (a: Record<string, unknown>) => (a.accent ? { class: ACCENT_CLASS } : {}),
      },
      color: {
        default: null,
        parseHTML: (element) =>
          (element instanceof HTMLElement ? element.style.color : "").replaceAll(
            /['"]/g,
            "",
          ) || null,
        renderHTML: (attributes) => {
          if (!attributes.color) return {};
          return {
            style: `color: ${attributes.color}`,
          };
        },
      },
    };
  },
  parseHTML() {
    const ours = (node: HTMLElement | string) => (node instanceof HTMLElement && isOurSpan(node) ? {} : false);
    return [
      { tag: "span", getAttrs: ours },
      // Cor e tamanho gravados direto no <em>, <strong>, <u>, <s> ou <a> (a Filó grava assim): sem estas regras sumiam
      // ao abrir o editor (HCK-889). `consuming: false` deixa o itálico, o negrito etc. lerem a mesma tag.
      // Prioridade acima das regras do itálico/negrito: elas consomem a tag e esta regra nunca rodava.
      ...["em", "i", "strong", "b", "u", "s", "a"].map((tag) => ({ tag, consuming: false, priority: 60, getAttrs: ours })),
    ];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0];
  },
  addCommands() {
    return {
      setColor:
        (color: string) =>
        ({ commands }) => {
          return commands.setMark(this.name, { color });
        },
      unsetColor:
        () =>
        ({ commands }) => {
          return commands.unsetMark(this.name);
        },
      setTextSpan:
        (attrs) =>
        ({ state, commands }) => {
          const next = { ...getMarkAttributes(state, this.name), ...attrs };
          return Object.values(next).every((v) => v == null) ? commands.unsetMark(this.name) : commands.setMark(this.name, next);
        },
      unsetTextSpan:
        () =>
        ({ commands }) =>
          commands.unsetMark(this.name),
    };
  },
});

/**
 * `handlePaste` da barra de texto (US-02): colar entra como texto puro, no estilo Texto, sem a formatação de origem.
 * Sem texto no clipboard (imagem), segue o fluxo normal.
 */
let pasting = false; // pasteText volta a chamar handlePaste: sem a trava, entra em laço
export const plainTextPaste = (view: EditorView, event: ClipboardEvent): boolean => {
  const text = event.clipboardData?.getData("text/plain");
  if (!text || pasting) return false;
  pasting = true;
  try {
    return view.pasteText(text, event);
  } finally {
    pasting = false;
  }
};

/**
 * Negrito sem a regra `font-weight` do StarterKit: com ela, o `<span style="font-weight:600">` do peso
 * escolhido voltava do re-parse como negrito + span (o negrito parseia 500 ou mais).
 * Use com `StarterKit.configure({ bold: false })`. `<strong>` e `<b>` seguem valendo.
 */
export const TagBold = Mark.create({
  name: "bold",
  parseHTML: () => [{ tag: "strong" }, { tag: "b", getAttrs: (n) => (n instanceof HTMLElement && n.style.fontWeight === "normal" ? false : null) }],
  renderHTML: ({ HTMLAttributes }) => ["strong", HTMLAttributes, 0],
  addCommands() {
    return {
      setBold: () => ({ commands }) => commands.setMark(this.name),
      toggleBold: () => ({ commands }) => commands.toggleMark(this.name),
      unsetBold: () => ({ commands }) => commands.unsetMark(this.name),
    };
  },
  addKeyboardShortcuts() {
    return { "Mod-b": () => this.editor.commands.toggleBold(), "Mod-B": () => this.editor.commands.toggleBold() };
  },
});

/**
 * Estilo e classe de bloco (h1–h6, p, li, citação) vindos do HTML salvo. Sem isto o editor descartava o tamanho, o peso
 * e a cor gravados no bloco (pela Filó ou pelo editor antigo), e a personalização sumia ao clicar no texto (HCK-889).
 * O `text-align` fica de fora: quem cuida dele é o TextAlign.
 */
export const KeepBlockStyle = Extension.create({
  name: "keepBlockStyle",
  addGlobalAttributes: () => [
    {
      types: ["paragraph", "heading", "listItem", "blockquote"],
      attributes: {
        blockStyle: {
          default: null,
          parseHTML: (el: HTMLElement) => {
            const copy = el.cloneNode(false) as HTMLElement;
            copy.style.removeProperty("text-align");
            return copy.style.cssText || null;
          },
          renderHTML: (a: Record<string, unknown>) => (a.blockStyle ? { style: String(a.blockStyle) } : {}),
        },
        blockClass: {
          default: null,
          parseHTML: (el: HTMLElement) => el.getAttribute("class") || null,
          renderHTML: (a: Record<string, unknown>) => (a.blockClass ? { class: String(a.blockClass) } : {}),
        },
      },
    },
  ],
});
