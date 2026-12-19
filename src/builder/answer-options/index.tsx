"use client";

import * as React from "react";

import { Checkbox } from "../../core/checkbox";
import { RadioGroup, RadioGroupItem } from "../../core/radio-group";
import { cn } from "../../lib/cn";

export interface AnswerOption {
  value: string;
  label: React.ReactNode;
  imageUrl?: string | null;
  /** Nome do botão que amplia a imagem ("Ampliar imagem: 12h, no almoço"). */
  imageLabel?: string;
}

export interface AnswerOptionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  options: AnswerOption[];
  /** `single` usa rádio; `multiple`, caixa de marcar. */
  type?: "single" | "multiple";
  /** Valores marcados. Quem usa guarda a escolha e aplica o limite. */
  value?: string[];
  onToggle?: (value: string) => void;
  disabled?: boolean;
  /** Só desenha (prévia do construtor e do cadastro): nada marca nem recebe foco, sem esmaecer. */
  preview?: boolean;
  /** Com ele, a imagem vira botão. */
  onImageClick?: (option: AnswerOption) => void;
}

/**
 * Opções de resposta do portal (HCK-917): uma linha com borda por opção, a linha
 * inteira marca. Escolha única ou múltipla, com imagem opcional. Serve à enquete
 * e à pergunta do quiz.
 *
 * Estrutura do protótipo do épico HCK-565; a marcada segue o `ChoiceCard`.
 * Proposta, aguardando o aval visual da PO.
 */
const AnswerOptions = React.forwardRef<HTMLDivElement, AnswerOptionsProps>(
  ({ options, type = "single", value = [], onToggle, disabled, preview, onImageClick, className, ...props }, ref) => {
    const uid = React.useId();

    const row = (option: AnswerOption, control: React.ReactNode) => (
      <div
        key={option.value}
        className={cn(
          "flex min-h-12 items-center gap-3 rounded-md border border-border px-3.5 ring-offset-background",
          "has-[[data-state=checked]]:border-primary-ink has-[[data-state=checked]]:bg-primary/5",
          "has-[[role]:focus-visible]:ring-2 has-[[role]:focus-visible]:ring-ring has-[[role]:focus-visible]:ring-offset-2",
          !preview && !disabled && "[&:hover:not(:has([data-state=checked]))]:bg-accent/40",
        )}
      >
        {control}
        {option.imageUrl &&
          (onImageClick && !preview ? (
            <button
              type="button"
              onClick={() => onImageClick(option)}
              aria-label={option.imageLabel}
              className="my-1.5 shrink-0 overflow-hidden rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img src={option.imageUrl} alt="" className="h-12 w-12 object-cover" />
            </button>
          ) : (
            <img src={option.imageUrl} alt="" className="my-1.5 h-12 w-12 shrink-0 rounded-md object-cover" />
          ))}
        {preview ? (
          <span className="min-w-0 flex-1 break-words py-3 text-sm">{option.label}</span>
        ) : (
          <label
            htmlFor={`${uid}-${option.value}`}
            className={cn("min-w-0 flex-1 break-words py-3 text-sm", disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer")}
          >
            {option.label}
          </label>
        )}
      </div>
    );

    if (preview) {
      const shape = cn("h-4 w-4 shrink-0 border border-primary-ink", type === "single" ? "rounded-full" : "rounded-sm");
      return (
        <div ref={ref} className={cn("grid gap-2", className)} {...props}>
          {options.map((option) => row(option, <span aria-hidden="true" className={shape} />))}
        </div>
      );
    }

    // O foco aparece na linha; o controle não o repete.
    const quiet = "focus-visible:ring-0";
    if (type === "multiple") {
      return (
        <div ref={ref} role="group" className={cn("grid gap-2", className)} {...props}>
          {options.map((option) =>
            row(
              option,
              <Checkbox
                id={`${uid}-${option.value}`}
                checked={value.includes(option.value)}
                onCheckedChange={() => onToggle?.(option.value)}
                disabled={disabled}
                className={quiet}
              />,
            ),
          )}
        </div>
      );
    }
    return (
      <RadioGroup
        ref={ref}
        value={value[0] ?? ""}
        onValueChange={(next) => next && onToggle?.(next)}
        disabled={disabled}
        className={className}
        {...(props as Omit<React.ComponentPropsWithoutRef<typeof RadioGroup>, "value">)}
      >
        {options.map((option) =>
          row(option, <RadioGroupItem id={`${uid}-${option.value}`} value={option.value} className={cn("shrink-0", quiet)} />),
        )}
      </RadioGroup>
    );
  },
);
AnswerOptions.displayName = "AnswerOptions";

export { AnswerOptions };
