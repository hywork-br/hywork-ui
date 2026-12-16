"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "../../lib/cn";
import {
  Tabs,
  TabsContent,
  TabsList as CoreTabsList,
  TabsTrigger as CoreTabsTrigger,
} from "../../core/tabs";

/**
 * Abas do portal (HCK-137, Abas · C): pílulas soltas. A ativa é preenchida na cor
 * do cliente (a amostra usava preto, laranja e a cor do bloco: todas viram a
 * marca); as outras têm borda cinza. Mesma API do `Tabs` do core, com a rolagem e
 * a aba ativa sempre à vista de lá.
 *
 * No celular as pílulas ficam numa linha que rola na horizontal, sem cortar o
 * texto; a partir de `sm` quebram para a linha de baixo quando não cabem.
 * A orientação vertical segue o core.
 */
const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <CoreTabsList
    ref={ref}
    className={cn(
      "flex h-auto flex-nowrap gap-2 data-[orientation=horizontal]:shadow-none sm:flex-wrap sm:data-[orientation=horizontal]:overflow-visible",
      className,
    )}
    {...props}
  />
));
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <CoreTabsTrigger
    ref={ref}
    className={cn(
      "mb-0 h-auto shrink-0 rounded-full border border-gray-200 px-5 py-2 font-semibold text-gray-600 transition-all hover:border-gray-400 hover:text-gray-800 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
      "data-[orientation=vertical]:border-0 data-[orientation=vertical]:font-normal data-[state=active]:data-[orientation=vertical]:font-semibold",
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = "TabsTrigger";

export { Tabs, TabsList, TabsTrigger, TabsContent };
