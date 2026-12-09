"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { Switch } from "../../core/switch";

/** Lista de `SettingRow`: divisórias entre as linhas e borda arredondada. */
const SettingRowList = React.forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn("divide-y divide-border overflow-hidden rounded-xl border border-border", className)} {...props} />
  ),
);
SettingRowList.displayName = "SettingRowList";

/**
 * Linha de configuração com liga/desliga (fontes e ferramentas do agente).
 * Desabilitada: switch travado e linha esmaecida, mas o `badge` segue legível
 * (é ele que diz "Módulo não contratado").
 */
export interface SettingRowProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> {
  /** Dentro do quadrado de 40px, em `primary`. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  /** Ao lado do título; não esmaece quando a linha está desabilitada. */
  badge?: React.ReactNode;
  /** Cada linha de texto é cortada em uma linha. */
  description?: React.ReactNode;
  /** Antes do switch, ex.: "Escolher pastas". */
  action?: React.ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  /** aria-label do switch. */
  switchLabel: string;
  "data-testid"?: string;
}

const SettingRow = React.forwardRef<HTMLLIElement, SettingRowProps>(
  ({ icon, title, badge, description, action, checked, onCheckedChange, disabled, switchLabel, className, ...props }, ref) => (
    <li ref={ref} className={cn("flex flex-wrap items-center gap-3 px-5 py-4", className)} {...props}>
      {icon && (
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary",
            disabled && "opacity-50",
          )}
        >
          {icon}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={cn("min-w-0 truncate text-sm font-semibold", disabled && "opacity-50")}>{title}</span>
          {badge}
        </div>
        {description && (
          <div className={cn("truncate text-[13px] text-muted-foreground [&>*]:truncate", disabled && "opacity-50")}>
            {description}
          </div>
        )}
      </div>
      {action}
      <Switch checked={checked} disabled={disabled} aria-label={switchLabel} onCheckedChange={onCheckedChange} />
    </li>
  ),
);
SettingRow.displayName = "SettingRow";

export { SettingRow, SettingRowList };
