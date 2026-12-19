"use client";

import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Editor } from "@tiptap/react";
import {
  AlignCenter, AlignJustify, AlignLeft, AlignRight, Bold, Image as ImageIcon, Italic, Link as LinkIcon, List, ListOrdered,
  MoreHorizontal, Redo2, RemoveFormatting, Strikethrough, Underline as UnderlineIcon, Undo2,
} from "lucide-react";

import type { TextSpanAttrs } from "./color-mark";

export interface TextStyleOption {
  /** Chave do estilo do tema, com hífen (`display`, `title-large`...). Grava `class="hw-text-<key>"`. */
  key: string;
  label: string;
}
export interface TextColorOption {
  key: string;
  label: string;
  value: string;
}
export interface TextBarFonts {
  /** Fonte dos títulos do tema. */
  heading: string;
  /** Fonte dos textos do tema. */
  body: string;
}

/** Textos da barra (pt-BR por padrão). `{min}` e `{max}` são trocados pelo limite. */
export interface TextBarLabels {
  textStyle: string;
  restoreTheme: string;
  level: string;
  levelTitle: string;
  levelSubtitle: string;
  levelText: string;
  font: string;
  fontDefault: string;
  fontHeading: string;
  fontBody: string;
  sizeDesktop: string;
  sizeTablet: string;
  sizeMobile: string;
  weight: string;
  weightDefault: string;
  color: string;
  colorDefault: string;
  colorAccent: string;
  textCase: string;
  caseNormal: string;
  caseUpper: string;
  caseCapitalize: string;
  letterSpacing: string;
  lineHeight: string;
  sizeMax: string;
  sizeMin: string;
  rangeMax: string;
  rangeMin: string;
  more: string;
  bold: string;
  italic: string;
  underline: string;
  strike: string;
  clearFormat: string;
  link: string;
  image: string;
  align: string;
  orderedList: string;
  bulletList: string;
  undo: string;
  redo: string;
  columns: string;
  columnsOne: string;
  columnsTwo: string;
  fontCommon: string;
}

export const DEFAULT_TEXT_BAR_LABELS: TextBarLabels = {
  textStyle: "Estilo de texto",
  restoreTheme: "Restaurar estilo do tema",
  level: "Nível do título",
  levelTitle: "Título",
  levelSubtitle: "Subtítulo",
  levelText: "Texto",
  font: "Fonte",
  fontDefault: "Padrão do tema",
  fontHeading: "Fonte dos títulos",
  fontBody: "Fonte dos textos",
  sizeDesktop: "Tamanho no computador (px)",
  sizeTablet: "Tamanho no tablet (px)",
  sizeMobile: "Tamanho no celular (px)",
  weight: "Peso",
  weightDefault: "Padrão do estilo",
  color: "Cor do trecho",
  colorDefault: "Cor padrão",
  colorAccent: "Destaque",
  textCase: "Caixa",
  caseNormal: "Normal",
  caseUpper: "CAIXA ALTA",
  caseCapitalize: "Primeira Maiúscula",
  letterSpacing: "Espaço entre letras (px)",
  lineHeight: "Altura da linha",
  sizeMax: "O tamanho máximo é {max}px.",
  sizeMin: "O tamanho mínimo é {min}px.",
  rangeMax: "O valor máximo é {max}.",
  rangeMin: "O valor mínimo é {min}.",
  more: "Mais opções",
  bold: "Negrito",
  italic: "Itálico",
  underline: "Sublinhado",
  strike: "Riscado",
  clearFormat: "Limpar formatação",
  link: "Link",
  image: "Inserir imagem",
  align: "Alinhamento",
  orderedList: "Lista numerada",
  bulletList: "Lista com marcadores",
  undo: "Desfazer",
  redo: "Refazer",
  columns: "Colunas",
  columnsOne: "1 coluna",
  columnsTwo: "2 colunas",
  fontCommon: "Fontes comuns",
};

export const TEXT_LIMITS = {
  size: { min: 10, max: 120 },
  letterSpacing: { min: -2, max: 10 },
  lineHeight: { min: 0.8, max: 2.5 },
} as const;

/** Número fora do limite volta ao limite, com a mensagem; vazio limpa o campo; não número é ignorado. */
export function clampInput(raw: string, min: number, max: number, tooMin: string, tooMax: string) {
  const text = raw.trim().replace(",", ".");
  if (text === "") return { value: null as string | null, message: null as string | null };
  const n = Number(text);
  if (Number.isNaN(n)) return { value: undefined, message: null };
  const fill = (m: string) => m.replace("{min}", String(min)).replace("{max}", String(max));
  if (n > max) return { value: String(max), message: fill(tooMax) };
  if (n < min) return { value: String(min), message: fill(tooMin) };
  return { value: String(n), message: null };
}

export interface TextBarProps {
  editor: Editor;
  /** O elemento que o texto ocupa: a barra flutua acima dele. */
  anchor: HTMLElement | null;
  textStyles: TextStyleOption[];
  onTextStyle?: (key: string | null) => void;
  fonts?: TextBarFonts;
  colors?: TextColorOption[];
  labels: TextBarLabels;
  onLink: () => void;
  onImage: () => void;
  /** Colunas do elemento (não é do trecho): aparece no "…" quando `onColumns` vem. */
  columns?: 1 | 2;
  onColumns?: (columns: 1 | 2) => void;
}

// Pesos do card (HCK-888): normal, médio, seminegrito; 700 só por escolha da pessoa.
const WEIGHTS = [["400", "Normal"], ["500", "Médio"], ["600", "Seminegrito"], ["700", "Negrito"]] as const;
/** Fontes que todo navegador tem: o portal só carrega as do tema, então qualquer outra cairia na de apoio. */
const COMMON_FONTS = ["Arial, Helvetica, sans-serif", "Verdana, Geneva, sans-serif", "Trebuchet MS, sans-serif", "Georgia, serif", "Times New Roman, Times, serif", "Courier New, monospace"];
const SIZES = [10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 60, 72, 96, 120];
const LINE_HEIGHTS = ["1", "1.15", "1.3", "1.5", "1.75", "2"];
const ALIGNS = [["left", AlignLeft], ["center", AlignCenter], ["right", AlignRight], ["justify", AlignJustify]] as const;
const field = "border border-border rounded px-1 py-0.5 text-sm bg-background text-foreground";
const sel = "h-7 rounded bg-transparent px-1 text-sm text-inherit hover:bg-background/20 [&>option]:bg-background [&>option]:text-foreground";
const sep = <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-background/30" />;

/** Campo numérico que confirma ao sair ou no Enter e mostra a mensagem do limite. */
function NumberField({ label, value, limits, tooMin, tooMax, onCommit, list, bar }: {
  label: string; value: string | null; limits: { min: number; max: number }; tooMin: string; tooMax: string;
  onCommit: (v: string | null) => void; list?: string; bar?: boolean;
}) {
  const [message, setMessage] = useState<string | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const commit = (raw: string) => {
    const r = clampInput(raw, limits.min, limits.max, tooMin, tooMax);
    setDraft(null);
    if (r.value === undefined) return setMessage(null);
    setMessage(r.message);
    onCommit(r.value);
  };
  const input = (
    <input
      type="text"
      inputMode="decimal"
      aria-label={label}
      list={list}
      className={bar ? "h-7 w-12 rounded bg-transparent px-1 text-center text-sm text-inherit hover:bg-background/20" : `${field} w-20`}
      value={draft ?? value ?? ""}
      onChange={(e) => {
        setDraft(e.target.value);
        // Escolher na lista (datalist) não tira o foco: confirma na hora.
        if ((e.nativeEvent as InputEvent).inputType === "insertReplacementText") commit(e.target.value);
      }}
      // Sem digitação desde o último commit (ex.: Enter, que tira o foco), o blur não apaga a mensagem.
      onBlur={(e) => { if (draft !== null) commit(e.target.value); }}
      onKeyDown={(e) => { if (e.key === "Enter") commit(e.currentTarget.value); }}
    />
  );
  const alert = message && (
    <span role="alert" className={bar ? "absolute left-0 top-full z-10 mt-2 whitespace-nowrap rounded bg-destructive px-2 py-1 text-xs text-white" : "text-destructive"}>{message}</span>
  );
  return bar ? (
    <span className="relative inline-flex">{input}{alert}</span>
  ) : (
    <label className="flex flex-col text-xs gap-0.5">{label}{input}{alert}</label>
  );
}

function Btn({ label, active, disabled, onClick, children }: { label: string; active?: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-7 w-7 items-center justify-center rounded hover:bg-background/20 disabled:opacity-40 ${active ? "bg-background/30" : ""}`}
    >
      {children}
    </button>
  );
}

/**
 * Barra flutuante do Texto Editável (US-02): escura, numa linha, acima do texto em edição. Estilo do tema, fonte, tamanho,
 * B/I/U, cor, limpar, link, alinhamento, altura da linha, listas, desfazer/refazer; o resto fica no "…".
 * Os botões não tiram o foco do texto; o select e o campo mantêm a seleção, que o `focus()` do comando devolve.
 */
export function TextBar({ editor, anchor, textStyles, onTextStyle, fonts, colors, labels, onLink, onImage, columns, onColumns }: TextBarProps) {
  const span = editor.getAttributes("color") as Partial<TextSpanAttrs>;
  const set = (attrs: Partial<TextSpanAttrs>) => editor.chain().focus().setTextSpan(attrs).run();
  const level = editor.isActive("heading", { level: 3 }) ? "3" : editor.isActive("heading", { level: 4 }) ? "4" : "p";
  const colorKey = span.accent ? "accent" : (colors?.find((c) => c.value === span.color)?.key ?? "");
  const L = labels;
  const barRef = useRef<HTMLDivElement>(null);
  const sizeList = useId();
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const [open, setOpen] = useState<"more" | "color" | null>(null);

  useLayoutEffect(() => {
    const place = () => {
      const bar = barRef.current;
      if (!anchor || !bar) return;
      const r = anchor.getBoundingClientRect();
      const above = r.top - bar.offsetHeight - 8;
      setPos({
        top: above >= 8 ? above : r.bottom + 8,
        left: Math.max(8, Math.min(r.left, window.innerWidth - bar.offsetWidth - 8)),
      });
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => { window.removeEventListener("scroll", place, true); window.removeEventListener("resize", place); };
  }, [anchor]);

  if (typeof document === "undefined") return null;
  // Menu e select precisam do foco; o resto do clique não pode tirar a seleção do texto.
  const keepSelection = (e: React.MouseEvent) => {
    if (!(e.target instanceof HTMLElement && e.target.closest("select,input,option"))) e.preventDefault();
  };
  const alignNow = ALIGNS.find(([a]) => editor.isActive({ textAlign: a })) ?? ALIGNS[0];
  const AlignIcon = alignNow[1];
  const nextAlign = ALIGNS[(ALIGNS.indexOf(alignNow) + 1) % ALIGNS.length][0];
  // "*": o trecho tem ajuste próprio além do estilo do tema.
  const modified = Object.entries(span).some(([k, v]) => k !== "textStyle" && v !== null && v !== undefined && v !== false);
  const fontValue = !span.fontFamily ? "" : span.fontFamily === fonts?.heading ? "heading" : span.fontFamily === fonts?.body ? "body" : span.fontFamily;
  const lineHeightValue = span.lineHeight ?? "";

  return createPortal(
    <div
      ref={barRef}
      data-text-bar
      onMouseDown={keepSelection}
      style={{ position: "fixed", top: pos?.top ?? 0, left: pos?.left ?? 0, visibility: pos ? "visible" : "hidden" }}
      className="z-[1000] flex max-w-[calc(100vw-16px)] items-center gap-0.5 whitespace-nowrap rounded-lg bg-foreground px-1.5 py-1 text-background shadow-xl"
    >
      <select
        aria-label={L.textStyle}
        className={`${sel} max-w-32`}
        value={span.textStyle ?? ""}
        onChange={(e) => {
          const key = e.target.value || null;
          set({ textStyle: key });
          onTextStyle?.(key);
        }}
      >
        <option value="">{L.fontDefault}{!span.textStyle && modified ? "*" : ""}</option>
        {textStyles.map((s) => <option key={s.key} value={s.key}>{s.label}{span.textStyle === s.key && modified ? "*" : ""}</option>)}
      </select>
      {sep}
      {fonts && (
        <>
          <select
            aria-label={L.font}
            className={`${sel} max-w-32`}
            value={fontValue}
            onChange={(e) => {
              const v = e.target.value;
              set({ fontFamily: v === "heading" ? fonts.heading : v === "body" ? fonts.body : v || null });
            }}
          >
            <option value="">{L.fontDefault}</option>
            <option value="heading">{L.fontHeading}</option>
            <option value="body">{L.fontBody}</option>
            <optgroup label={L.fontCommon}>
              {COMMON_FONTS.map((f) => <option key={f} value={f}>{f.split(",")[0]}</option>)}
            </optgroup>
            {fontValue && !["heading", "body", ...COMMON_FONTS].includes(fontValue) && <option value={fontValue}>{fontValue.split(",")[0].replaceAll('"', "")}</option>}
          </select>
          {sep}
        </>
      )}
      <NumberField bar label={L.sizeDesktop} list={sizeList} value={span.fontSize ?? null} limits={TEXT_LIMITS.size} tooMin={L.sizeMin} tooMax={L.sizeMax} onCommit={(v) => set({ fontSize: v })} />
      <datalist id={sizeList}>{SIZES.map((n) => <option key={n} value={n} />)}</datalist>
      {sep}
      <Btn label={L.bold} active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}><Bold size={16} /></Btn>
      <Btn label={L.italic} active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}><Italic size={16} /></Btn>
      <Btn label={L.underline} active={editor.isActive("underline")} onClick={() => editor.chain().focus().toggleUnderline().run()}><UnderlineIcon size={16} /></Btn>
      {sep}
      <span className="relative inline-flex">
        <Btn label={L.color} active={open === "color"} onClick={() => setOpen(open === "color" ? null : "color")}>
          <span className="flex flex-col items-center leading-none">
            <span className="text-sm font-semibold">A</span>
            <span className="mt-0.5 h-0.5 w-4 rounded" style={{ backgroundColor: span.color ?? (span.accent ? colors?.find((c) => c.key === "accent")?.value : undefined) ?? "currentColor" }} />
          </span>
        </Btn>
        {open === "color" && (
          <div className="absolute left-0 top-full z-10 mt-2 flex w-56 flex-wrap gap-2 rounded-md border bg-popover p-3 text-popover-foreground shadow-lg">
            <button type="button" aria-label={L.colorDefault} aria-pressed={colorKey === "" && !span.color} title={L.colorDefault} className="h-6 w-6 rounded-full border bg-background text-xs" onClick={() => { set({ color: null, accent: null }); setOpen(null); }}>×</button>
            {colors?.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-label={c.label}
                aria-pressed={colorKey === c.key}
                title={c.label}
                className={`h-6 w-6 rounded-full border ${colorKey === c.key ? "ring-2 ring-ring" : ""}`}
                style={{ backgroundColor: c.value }}
                onClick={() => {
                  // "accent" grava a classe e acompanha o tema; as outras gravam a cor
                  set(c.key === "accent" ? { color: null, accent: true } : { color: c.value, accent: null });
                  setOpen(null);
                }}
              />
            ))}
            <input
              type="color"
              aria-label={L.color}
              className="h-6 w-8 cursor-pointer rounded border p-0"
              value={/^#[\da-f]{6}$/i.test(span.color ?? "") ? span.color! : "#000000"}
              onInput={(e) => set({ color: (e.target as HTMLInputElement).value, accent: null })}
            />
          </div>
        )}
      </span>
      <Btn label={L.clearFormat} onClick={() => { editor.chain().focus().unsetAllMarks().run(); onTextStyle?.(null); }}><RemoveFormatting size={16} /></Btn>
      {sep}
      <Btn label={L.link} active={editor.isActive("link")} onClick={onLink}><LinkIcon size={16} /></Btn>
      <Btn label={L.align} onClick={() => editor.chain().focus().setTextAlign(nextAlign).run()}><AlignIcon size={16} /></Btn>
      <select aria-label={L.lineHeight} title={L.lineHeight} className={`${sel} w-16`} value={lineHeightValue} onChange={(e) => set({ lineHeight: e.target.value || null })}>
        <option value="">↕</option>
        {lineHeightValue && !LINE_HEIGHTS.includes(lineHeightValue) && <option value={lineHeightValue}>{lineHeightValue}</option>}
        {LINE_HEIGHTS.map((h) => <option key={h} value={h}>{h}</option>)}
      </select>
      {sep}
      <Btn label={L.orderedList} active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()}><ListOrdered size={16} /></Btn>
      <Btn label={L.bulletList} active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()}><List size={16} /></Btn>
      {sep}
      <Btn label={L.undo} disabled={!editor.can().undo()} onClick={() => editor.chain().focus().undo().run()}><Undo2 size={16} /></Btn>
      <Btn label={L.redo} disabled={!editor.can().redo()} onClick={() => editor.chain().focus().redo().run()}><Redo2 size={16} /></Btn>
      {sep}
      <span className="relative inline-flex">
        <Btn label={L.more} active={open === "more"} onClick={() => setOpen(open === "more" ? null : "more")}><MoreHorizontal size={16} /></Btn>
        {open === "more" && (
          <div className="absolute right-0 top-full z-10 mt-2 grid w-80 grid-cols-2 gap-3 rounded-md border bg-popover p-3 text-popover-foreground shadow-lg">
            <div className="col-span-2 flex items-center gap-2">
              <Btn label={L.strike} active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()}><Strikethrough size={16} /></Btn>
              <Btn label={L.image} onClick={onImage}><ImageIcon size={16} /></Btn>
              <button type="button" className="ml-auto text-xs underline" onClick={() => { editor.chain().focus().unsetTextSpan().run(); onTextStyle?.(null); }}>{L.restoreTheme}</button>
            </div>
            <label className="flex flex-col text-xs gap-0.5">
              {L.level}
              <select
                aria-label={L.level}
                className={field}
                value={level}
                onChange={(e) => {
                  const c = editor.chain().focus();
                  if (e.target.value === "p") c.setParagraph().run();
                  else c.setHeading({ level: Number(e.target.value) as 3 | 4 }).run();
                }}
              >
                <option value="3">{L.levelTitle}</option>
                <option value="4">{L.levelSubtitle}</option>
                <option value="p">{L.levelText}</option>
              </select>
            </label>
            <label className="flex flex-col text-xs gap-0.5">
              {L.weight}
              <select aria-label={L.weight} className={field} value={span.fontWeight ?? ""} onChange={(e) => set({ fontWeight: e.target.value || null })}>
                <option value="">{L.weightDefault}</option>
                {WEIGHTS.map(([v, l]) => <option key={v} value={v}>{v} · {l}</option>)}
              </select>
            </label>
            <NumberField label={L.sizeTablet} value={span.fontSizeTablet ?? null} limits={TEXT_LIMITS.size} tooMin={L.sizeMin} tooMax={L.sizeMax} onCommit={(v) => set({ fontSizeTablet: v })} />
            <NumberField label={L.sizeMobile} value={span.fontSizeMobile ?? null} limits={TEXT_LIMITS.size} tooMin={L.sizeMin} tooMax={L.sizeMax} onCommit={(v) => set({ fontSizeMobile: v })} />
            <label className="flex flex-col text-xs gap-0.5">
              {L.textCase}
              <select aria-label={L.textCase} className={field} value={span.textTransform ?? ""} onChange={(e) => set({ textTransform: (e.target.value || null) as TextSpanAttrs["textTransform"] })}>
                <option value="">{L.caseNormal}</option>
                <option value="uppercase">{L.caseUpper}</option>
                <option value="capitalize">{L.caseCapitalize}</option>
              </select>
            </label>
            <NumberField label={L.letterSpacing} value={span.letterSpacing ?? null} limits={TEXT_LIMITS.letterSpacing} tooMin={L.rangeMin} tooMax={L.rangeMax} onCommit={(v) => set({ letterSpacing: v })} />
            {onColumns && (
              <label className="flex flex-col text-xs gap-0.5">
                {L.columns}
                <select aria-label={L.columns} className={field} value={String(columns ?? 1)} onChange={(e) => onColumns(e.target.value === "2" ? 2 : 1)}>
                  <option value="1">{L.columnsOne}</option>
                  <option value="2">{L.columnsTwo}</option>
                </select>
              </label>
            )}
          </div>
        )}
      </span>
    </div>,
    document.body,
  );
}
