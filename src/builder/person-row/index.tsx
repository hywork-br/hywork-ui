"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { initials } from "../_shared/initials";
import type { PartProps } from "../_shared/parts";
import { AvatarImage } from "../../core/avatar";
import { Avatar, AvatarFallback } from "../avatar";
import { Button } from "../button";

type Part = "root" | "name" | "description" | "action";

export interface PersonRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "children">, PartProps<Part> {
  name: string;
  /** Cargo, área ou o que ficar sob o nome. */
  description?: string;
  imageUrl?: string | null;
  /** Foto pronta, no lugar da de `imageUrl`. */
  avatar?: React.ReactNode;
  /** Ao lado do nome: selos. */
  nameExtra?: React.ReactNode;
  /** Texto do botão (ex.: "Parabenizar"). Sem ele, a linha não tem botão. */
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
}

/**
 * Pessoa em lista (PO, HCK-137, opção A): foto de 32, nome, cargo e um botão
 * pequeno na cor do cliente. É um `<li>`: use dentro de `<ul>`.
 */
const PersonRow = React.forwardRef<HTMLLIElement, PersonRowProps>(
  ({ name, description, imageUrl, avatar, nameExtra, actionLabel, onAction, actionDisabled, classNames, styles, className, style, ...props }, ref) => (
    <li
      ref={ref}
      className={cn("flex items-center justify-between gap-2 rounded-md px-1 py-2 hover:bg-gray-50", className, classNames?.root)}
      style={{ ...style, ...styles?.root }}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-x-3">
        {avatar ?? (
          <Avatar className="h-8 w-8 flex-none text-xs">
            {imageUrl && <AvatarImage src={imageUrl} alt="" />}
            <AvatarFallback>{initials(name)}</AvatarFallback>
          </Avatar>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className={cn("truncate text-sm font-semibold text-gray-900", classNames?.name)} style={styles?.name}>
              {name}
            </p>
            {nameExtra}
          </div>
          {description && (
            <p className={cn("truncate text-xs text-gray-500", classNames?.description)} style={styles?.description}>
              {description}
            </p>
          )}
        </div>
      </div>
      {actionLabel && (
        <Button
          type="button"
          onClick={onAction}
          disabled={actionDisabled}
          className={cn("h-auto rounded px-2 py-1 text-xs font-semibold", classNames?.action)}
          style={styles?.action}
        >
          {actionLabel}
        </Button>
      )}
    </li>
  ),
);
PersonRow.displayName = "PersonRow";

export { PersonRow };
