"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import {
  DropdownMenuCheckboxItem as CoreCheckboxItem,
  DropdownMenuContent as CoreContent,
  DropdownMenuItem as CoreItem,
  DropdownMenuLabel as CoreLabel,
  DropdownMenuRadioItem as CoreRadioItem,
  DropdownMenuSubContent as CoreSubContent,
  DropdownMenuSubTrigger as CoreSubTrigger,
} from "../../core/dropdown-menu";

/**
 * Menu suspenso do portal (HCK-137, escolha da PO "B": cantos 12px, negrito, destaque).
 * Mesma API do core. O destaque laranja da amostra segue a cor do cliente, em tom
 * suave (`primary-soft` com `primary-soft-foreground`, contraste calculado no DS).
 * Item destrutivo: a tela passa `destructive` (texto vermelho e, no foco, fundo `red-50`).
 */
const panel = "w-56 rounded-lg border-gray-200 bg-popover p-2 shadow-2xl shadow-gray-950/15";
const item = "cursor-pointer gap-2.5 rounded-md px-2.5 py-2.5 text-[13px] font-bold text-gray-700 focus:bg-primary-soft focus:text-primary-soft-foreground";

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof CoreContent>,
  React.ComponentPropsWithoutRef<typeof CoreContent>
>(({ className, ...props }, ref) => <CoreContent ref={ref} className={cn(panel, className)} {...props} />);
DropdownMenuContent.displayName = "DropdownMenuContent";

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof CoreSubContent>,
  React.ComponentPropsWithoutRef<typeof CoreSubContent>
>(({ className, ...props }, ref) => <CoreSubContent ref={ref} className={cn(panel, className)} {...props} />);
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

// Fica fora do `item` para valer também nos checkbox/radio quando a tela marca o destrutivo.
const destructive = "text-destructive focus:bg-red-50 focus:text-destructive";

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof CoreItem>,
  React.ComponentPropsWithoutRef<typeof CoreItem> & { destructive?: boolean }
>(({ className, destructive: isDestructive, ...props }, ref) => (
  <CoreItem ref={ref} className={cn(item, isDestructive && destructive, className)} {...props} />
));
DropdownMenuItem.displayName = "DropdownMenuItem";

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof CoreSubTrigger>,
  React.ComponentPropsWithoutRef<typeof CoreSubTrigger>
>(({ className, ...props }, ref) => (
  <CoreSubTrigger ref={ref} className={cn(item, "data-[state=open]:bg-primary-soft", className)} {...props} />
));
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof CoreCheckboxItem>,
  React.ComponentPropsWithoutRef<typeof CoreCheckboxItem>
>(({ className, ...props }, ref) => <CoreCheckboxItem ref={ref} className={cn(item, "pl-8", className)} {...props} />);
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof CoreRadioItem>,
  React.ComponentPropsWithoutRef<typeof CoreRadioItem>
>(({ className, ...props }, ref) => <CoreRadioItem ref={ref} className={cn(item, "pl-8", className)} {...props} />);
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof CoreLabel>,
  React.ComponentPropsWithoutRef<typeof CoreLabel>
>(({ className, ...props }, ref) => (
  <CoreLabel ref={ref} className={cn("px-2.5 text-[13px] font-bold text-gray-700", className)} {...props} />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export {
  DropdownMenuContent,
  DropdownMenuSubContent,
  DropdownMenuItem,
  DropdownMenuSubTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
};
