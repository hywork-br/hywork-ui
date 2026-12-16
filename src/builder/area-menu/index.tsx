import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { cn } from "../../lib/cn";

/**
 * Menu lateral de uma área do portal (HCK-137, Menu lateral · A): ícone e texto,
 * com o item ativo em tom suave da cor do cliente (a amostra usava azul claro).
 * A largura é de quem monta o layout (a amostra usa uma coluna de 250px).
 *
 *     <AreaMenu aria-label="Seções do perfil">
 *       <AreaMenuItem icon={<User />} active>Sobre</AreaMenuItem>
 *       <AreaMenuGroup title="Segurança">
 *         <AreaMenuItem icon={<Shield />}>Senha e acesso</AreaMenuItem>
 *       </AreaMenuGroup>
 *     </AreaMenu>
 *
 * O item é um `button`; com `asChild` vira o `Link` do Next. O ativo leva
 * `aria-current="page"`.
 */
const AreaMenu = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(({ className, ...props }, ref) => (
  <nav ref={ref} className={cn("space-y-2", className)} {...props} />
));
AreaMenu.displayName = "AreaMenu";

export interface AreaMenuGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Título do grupo, em caixa alta. */
  title: string;
}

const AreaMenuGroup = React.forwardRef<HTMLDivElement, AreaMenuGroupProps>(
  ({ title, className, children, ...props }, ref) => {
    const id = React.useId();
    return (
      <div ref={ref} role="group" aria-labelledby={id} className={cn("pt-5", className)} {...props}>
        <p id={id} className="mb-2 px-4 text-[11px] font-bold uppercase tracking-wide text-hw-menu-group-title">
          {title}
        </p>
        <div className="space-y-2">{children}</div>
      </div>
    );
  },
);
AreaMenuGroup.displayName = "AreaMenuGroup";

export interface AreaMenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  /** Item da página em que a pessoa está. */
  active?: boolean;
  asChild?: boolean;
}

const AreaMenuItem = React.forwardRef<HTMLButtonElement, AreaMenuItemProps>(
  ({ icon, active = false, asChild, className, children, type, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex min-h-11 w-full items-center gap-3 rounded-md py-2 pl-4 pr-3 text-left text-sm font-semibold leading-tight transition-colors motion-reduce:!transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink [&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0",
          active ? "bg-primary-soft text-primary-soft-foreground" : "text-slate-500 hover:bg-slate-50 hover:text-slate-700",
          className,
        )}
        {...props}
      >
        {icon}
        <Slottable>{children}</Slottable>
      </Comp>
    );
  },
);
AreaMenuItem.displayName = "AreaMenuItem";

export { AreaMenu, AreaMenuGroup, AreaMenuItem };
