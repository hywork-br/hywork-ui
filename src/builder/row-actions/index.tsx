"use client";

import * as React from "react";
import { MoreVertical } from "lucide-react";

import { cn } from "../../lib/cn";
import { Button } from "../../core/button";
import { DropdownMenu, DropdownMenuSeparator, DropdownMenuTrigger } from "../../core/dropdown-menu";
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel } from "../dropdown-menu";

/**
 * Ações do item do portal (HCK-137, escolha da PO "C": botão redondo sobre a imagem).
 * Mesma API do `RowActions` do platform; o gatilho é o círculo de 32px sobre a imagem
 * (posicione com `className`, ex.: `absolute right-2 top-2`) e o menu é o do portal.
 */
export interface RowAction {
  label: string;
  onSelect: () => void;
  icon?: React.ReactNode;
  disabled?: boolean;
  /** Tinge o item como destrutivo e o separa das demais ações. */
  destructive?: boolean;
}

export interface RowActionsProps {
  actions: RowAction[];
  label?: string;
  disabled?: boolean;
  triggerLabel?: string;
  className?: string;
}

function RowActions({ actions, label, disabled = false, triggerLabel = "Ações do item", className }: RowActionsProps) {
  const comuns = actions.filter((a) => !a.destructive);
  const destrutivas = actions.filter((a) => a.destructive);

  const item = (action: RowAction) => (
    <DropdownMenuItem
      key={action.label}
      onSelect={action.onSelect}
      disabled={action.disabled}
      className={cn(action.destructive && "text-destructive focus:text-destructive")}
    >
      {action.icon}
      {action.label}
    </DropdownMenuItem>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          disabled={disabled}
          aria-label={triggerLabel}
          className={cn(
            "h-8 w-8 rounded-full bg-background/80 p-0 text-gray-600 shadow-sm backdrop-blur-sm hover:bg-background hover:text-gray-600",
            className,
          )}
        >
          <MoreVertical className="h-4 w-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {label && <DropdownMenuLabel>{label}</DropdownMenuLabel>}
        {comuns.map(item)}
        {destrutivas.length > 0 && comuns.length > 0 && <DropdownMenuSeparator />}
        {destrutivas.map(item)}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
RowActions.displayName = "RowActions";

export { RowActions };
