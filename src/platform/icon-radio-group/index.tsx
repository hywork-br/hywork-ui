"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { Label } from "../../core/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../core/tooltip";

export interface IconRadioOption {
  value: string;
  /** Nome acessível e texto do tooltip. */
  label: string;
  icon: React.ReactNode;
}

export interface IconRadioGroupProps {
  /** Valor escolhido; vazio = nenhum. */
  value: string;
  onChange: (value: string) => void;
  options: IconRadioOption[];
  /** Rótulo do grupo. */
  label?: string;
  disabled?: boolean;
  className?: string;
}

/** Escolha única só com ícones (radios nativos: as setas movem e marcam). */
export function IconRadioGroup({ value, onChange, options, label, disabled, className }: IconRadioGroupProps) {
  const id = React.useId();
  return (
    <div role="radiogroup" aria-labelledby={label ? `${id}-label` : undefined} className={cn("space-y-2", className)}>
      {label && <Label id={`${id}-label`}>{label}</Label>}
      <TooltipProvider>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <Tooltip key={o.value}>
              <TooltipTrigger asChild>
                <label className={cn("relative", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}>
                  <input
                    type="radio"
                    name={id}
                    className="peer sr-only"
                    aria-label={o.label}
                    value={o.value}
                    checked={o.value === value}
                    disabled={disabled}
                    onChange={() => onChange(o.value)}
                  />
                  <span
                    aria-hidden
                    className="flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors motion-reduce:!transition-none hover:bg-muted peer-checked:border-primary-ink peer-checked:bg-primary-50 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-ink [&>svg]:h-5 [&>svg]:w-5"
                  >
                    {o.icon}
                  </span>
                </label>
              </TooltipTrigger>
              <TooltipContent>{o.label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
}
