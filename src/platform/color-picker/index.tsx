"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { FormMessage } from "../../core/form-message";
import { Input } from "../../core/input";
import { Label } from "../../core/label";

export interface ColorSwatch {
  /** Hex `#rrggbb`. */
  value: string;
  /** Nome da cor, lido pelo leitor de tela. */
  label: string;
}

const HEX = /^#?([0-9a-f]{6})$/i;

/** `#RRGGBB` ou `RRGGBB` viram `#rrggbb`; qualquer outra coisa, `null`. */
export function normalizeHex(input: string): string | null {
  const m = HEX.exec(input.trim());
  return m ? `#${m[1].toLowerCase()}` : null;
}

export interface ColorPickerProps {
  /** Hex `#rrggbb` escolhido. */
  value: string;
  /** Só é chamado com hex válido e normalizado (`#rrggbb`, minúsculo). */
  onChange: (hex: string) => void;
  swatches: ColorSwatch[];
  /** Rótulo do grupo de amostras. */
  label?: string;
  /** Rótulo do campo hexadecimal. */
  hexLabel?: string;
  /** Mensagem do hex inválido. */
  invalidMessage?: string;
  disabled?: boolean;
  /** Erro da tela (ex.: cor obrigatória). O hex inválido tem mensagem própria. */
  error?: string;
  className?: string;
}

/**
 * Paleta de amostras (radios) + campo hexadecimal com prévia. O campo guarda o
 * que a pessoa digita; só quando vira um hex válido ele sobe por `onChange`.
 */
export function ColorPicker({
  value,
  onChange,
  swatches,
  label,
  hexLabel = "Hexadecimal",
  invalidMessage = "Use o formato #RRGGBB, por exemplo #E0207A.",
  disabled,
  error,
  className,
}: ColorPickerProps) {
  const id = React.useId();
  const [draft, setDraft] = React.useState(value);
  const current = value.toLowerCase();

  // Valor mudou por fora (amostra, tela): o campo acompanha.
  React.useEffect(() => {
    setDraft((d) => (normalizeHex(d) === current ? d : value));
  }, [value, current]);

  const typed = normalizeHex(draft);
  const invalid = typed === null;
  const message = invalid ? invalidMessage : error;
  const messageId = `${id}-msg`;

  return (
    <div className={cn("space-y-3", className)}>
      <div role="radiogroup" aria-labelledby={label ? `${id}-label` : undefined} className="space-y-2">
        {label && <Label id={`${id}-label`}>{label}</Label>}
        <div className="flex flex-wrap gap-3">
          {swatches.map((s) => (
            <label key={s.value} className={cn("relative", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}>
              <input
                type="radio"
                name={id}
                className="peer sr-only"
                aria-label={s.label}
                value={s.value}
                checked={normalizeHex(s.value) === (typed ?? current)}
                disabled={disabled}
                onChange={() => onChange(s.value.toLowerCase())}
              />
              <span
                aria-hidden
                style={{ backgroundColor: s.value }}
                className="block h-8 w-8 rounded-full ring-offset-2 ring-offset-background peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-primary-ink"
              />
            </label>
          ))}
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-hex`}>{hexLabel}</Label>
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            data-testid="color-preview"
            style={{ backgroundColor: typed ?? current }}
            className="h-10 w-10 shrink-0 rounded-sm border border-border"
          />
          <Input
            id={`${id}-hex`}
            value={draft}
            disabled={disabled}
            maxLength={7}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={!!message}
            aria-describedby={message ? messageId : undefined}
            className={cn("w-36 font-mono uppercase", message && "border-hw-error-text")}
            onChange={(e) => {
              setDraft(e.target.value);
              const hex = normalizeHex(e.target.value);
              if (hex && hex !== current) onChange(hex);
            }}
          />
        </div>
        <FormMessage id={messageId}>{message}</FormMessage>
      </div>
    </div>
  );
}
