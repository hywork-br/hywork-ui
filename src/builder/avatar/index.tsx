"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import {
  Avatar as CoreAvatar,
  AvatarFallback as CoreAvatarFallback,
  type AvatarFallbackProps,
} from "../../core/avatar";

type AvatarProps = React.ComponentPropsWithoutRef<typeof CoreAvatar> & {
  /**
   * Moldura da foto de perfil (PO, HCK-137, opção C): borda branca de 6px e
   * sombra difusa. Pensada para o tamanho grande (144px); nos tamanhos de lista
   * a foto fica sem moldura, e o tamanho segue pelo `className`, como no core.
   */
  framed?: boolean;
};

/** Mesma API do `Avatar` do core (`Avatar`, `AvatarImage`, `AvatarFallback`). */
const Avatar = React.forwardRef<React.ElementRef<typeof CoreAvatar>, AvatarProps>(
  ({ framed, className, ...props }, ref) => (
    <CoreAvatar ref={ref} className={cn(framed && "border-[6px] border-white shadow-hw-avatar", className)} {...props} />
  ),
);
Avatar.displayName = "Avatar";

/** Iniciais em branco sobre a cor do cliente. Com `tone`, vale o tom do core. */
const AvatarFallback = React.forwardRef<React.ElementRef<typeof CoreAvatarFallback>, AvatarFallbackProps>(
  ({ tone, className, ...props }, ref) => (
    <CoreAvatarFallback
      ref={ref}
      tone={tone}
      className={cn(!tone && "bg-primary font-semibold text-primary-foreground", className)}
      {...props}
    />
  ),
);
AvatarFallback.displayName = "AvatarFallback";

export { Avatar, AvatarFallback };
export type { AvatarProps };
