"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { Label } from "../../core/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../core/tooltip";
import type { IconRadioGroupProps } from "../../platform/icon-radio-group";

/**
 * Seletor de visualização do portal (HCK-137, Seletor de visualização · B):
 * trilho cinza só com ícones, o escolhido em branco com sombra. Mesma API do
 * `IconRadioGroup` da plataforma (radios nativos: as setas movem e marcam).
 */
export function IconRadioGroup({ value, onChange, options, label, disabled, className }: IconRadioGroupProps) {
  const id = React.useId();
  return (
    <div role="radiogroup" aria-labelledby={label ? `${id}-label` : undefined} className={cn("space-y-2", className)}>
      {label && <Label id={`${id}-label`}>{label}</Label>}
      <TooltipProvider>
        <div className="flex h-10 w-fit shrink-0 items-center gap-1 rounded-lg bg-gray-100 p-1">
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
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-500 transition-colors motion-reduce:!transition-none hover:text-gray-900 peer-checked:bg-white peer-checked:text-gray-900 peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-primary-ink [&>svg]:h-4 [&>svg]:w-4"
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

export type { IconRadioGroupProps, IconRadioOption } from "../../platform/icon-radio-group";
