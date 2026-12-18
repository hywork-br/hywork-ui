"use client";

import React, { useState } from "react";
import type { Editor } from "@tiptap/react";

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
  textStyles: TextStyleOption[];
  onTextStyle?: (key: string | null) => void;
  fonts?: TextBarFonts;
  colors?: TextColorOption[];
  labels: TextBarLabels;
}

// Pesos do card (HCK-888): normal, médio, seminegrito; 700 só por escolha da pessoa.
const WEIGHTS = [["400", "Normal"], ["500", "Médio"], ["600", "Seminegrito"], ["700", "Negrito"]] as const;
const field = "border rounded px-1 py-0.5 text-sm bg-background";

/** Campo numérico que confirma ao sair ou no Enter e mostra a mensagem do limite. */
function NumberField({ label, value, limits, tooMin, tooMax, onCommit }: {
  label: string; value: string | null; limits: { min: number; max: number }; tooMin: string; tooMax: string;
  onCommit: (v: string | null) => void;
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
  return (
    <label className="flex flex-col text-xs gap-0.5">
      {label}
      <input
        type="text"
        inputMode="decimal"
        aria-label={label}
        className={`${field} w-20`}
        value={draft ?? value ?? ""}
        onChange={(e) => setDraft(e.target.value)}
        // Sem digitação desde o último commit (ex.: Enter, que tira o foco), o blur não apaga a mensagem.
        onBlur={(e) => { if (draft !== null) commit(e.target.value); }}
        onKeyDown={(e) => { if (e.key === "Enter") commit(e.currentTarget.value); }}
      />
      {message && <span role="alert" className="text-destructive">{message}</span>}
    </label>
  );
}

/** A barra do Texto Editável (US-02): estilo do tema, nível, fonte, tamanho, cor, caixa, espaço e altura da linha. */
export function TextBar({ editor, textStyles, onTextStyle, fonts, colors, labels }: TextBarProps) {
  const span = editor.getAttributes("color") as Partial<TextSpanAttrs>;
  const set = (attrs: Partial<TextSpanAttrs>) => editor.chain().focus().setTextSpan(attrs).run();
  const level = editor.isActive("heading", { level: 3 }) ? "3" : editor.isActive("heading", { level: 4 }) ? "4" : "p";
  const colorKey = span.accent ? "accent" : (colors?.find((c) => c.value === span.color)?.key ?? "");
  const fontKey = !span.fontFamily ? "" : span.fontFamily === fonts?.heading ? "heading" : "body";
  const L = labels;

  return (
    <div className="bg-muted p-2 border-b flex flex-wrap items-end gap-2" data-text-bar>
      <label className="flex flex-col text-xs gap-0.5">
        {L.textStyle}
        <select
          aria-label={L.textStyle}
          className={field}
          value={span.textStyle ?? ""}
          onChange={(e) => {
            const key = e.target.value || null;
            set({ textStyle: key });
            onTextStyle?.(key);
          }}
        >
          <option value="">{L.fontDefault}</option>
          {textStyles.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
        </select>
      </label>
      <button
        type="button"
        className="text-xs underline pb-1"
        onClick={() => { editor.chain().focus().unsetTextSpan().run(); onTextStyle?.(null); }}
      >
        {L.restoreTheme}
      </button>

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

      {fonts && (
        <label className="flex flex-col text-xs gap-0.5">
          {L.font}
          <select
            aria-label={L.font}
            className={field}
            value={fontKey}
            onChange={(e) => set({ fontFamily: e.target.value === "heading" ? fonts.heading : e.target.value === "body" ? fonts.body : null })}
          >
            <option value="">{L.fontDefault}</option>
            <option value="heading">{L.fontHeading}</option>
            <option value="body">{L.fontBody}</option>
          </select>
        </label>
      )}

      <NumberField label={L.sizeDesktop} value={span.fontSize ?? null} limits={TEXT_LIMITS.size} tooMin={L.sizeMin} tooMax={L.sizeMax} onCommit={(v) => set({ fontSize: v })} />
      <NumberField label={L.sizeTablet} value={span.fontSizeTablet ?? null} limits={TEXT_LIMITS.size} tooMin={L.sizeMin} tooMax={L.sizeMax} onCommit={(v) => set({ fontSizeTablet: v })} />
      <NumberField label={L.sizeMobile} value={span.fontSizeMobile ?? null} limits={TEXT_LIMITS.size} tooMin={L.sizeMin} tooMax={L.sizeMax} onCommit={(v) => set({ fontSizeMobile: v })} />

      <label className="flex flex-col text-xs gap-0.5">
        {L.weight}
        <select aria-label={L.weight} className={field} value={span.fontWeight ?? ""} onChange={(e) => set({ fontWeight: e.target.value || null })}>
          <option value="">{L.weightDefault}</option>
          {WEIGHTS.map(([v, l]) => <option key={v} value={v}>{v} · {l}</option>)}
        </select>
      </label>

      {colors && (
        <label className="flex flex-col text-xs gap-0.5">
          {L.color}
          <select
            aria-label={L.color}
            className={field}
            value={colorKey}
            onChange={(e) => {
              const c = colors.find((x) => x.key === e.target.value);
              // "accent" grava a classe e acompanha o tema; as outras gravam a cor
              if (!c) set({ color: null, accent: null });
              else if (c.key === "accent") set({ color: null, accent: true });
              else set({ color: c.value, accent: null });
            }}
          >
            <option value="">{L.colorDefault}</option>
            {colors.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
          </select>
        </label>
      )}

      <label className="flex flex-col text-xs gap-0.5">
        {L.textCase}
        <select aria-label={L.textCase} className={field} value={span.textTransform ?? ""} onChange={(e) => set({ textTransform: (e.target.value || null) as TextSpanAttrs["textTransform"] })}>
          <option value="">{L.caseNormal}</option>
          <option value="uppercase">{L.caseUpper}</option>
          <option value="capitalize">{L.caseCapitalize}</option>
        </select>
      </label>

      <NumberField label={L.letterSpacing} value={span.letterSpacing ?? null} limits={TEXT_LIMITS.letterSpacing} tooMin={L.rangeMin} tooMax={L.rangeMax} onCommit={(v) => set({ letterSpacing: v })} />
      <NumberField label={L.lineHeight} value={span.lineHeight ?? null} limits={TEXT_LIMITS.lineHeight} tooMin={L.rangeMin} tooMax={L.rangeMax} onCommit={(v) => set({ lineHeight: v })} />
    </div>
  );
}
