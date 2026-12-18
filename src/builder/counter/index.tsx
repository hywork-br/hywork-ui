import * as React from "react";

import { cn } from "../../lib/cn";

/**
 * Contador (HCK-137, opção B): círculo vermelho pequeno sobre o canto do ícone.
 * Passando de `max`, mostra "99+". Com `count` 0 (ou menor), some. O vermelho é
 * fixo (contador, não segue a marca); `children` é o ícone sobre o qual ele fica.
 */
export interface CounterProps extends React.HTMLAttributes<HTMLSpanElement> {
  count: number;
  /** Acima disso, mostra `max+`. */
  max?: number;
  /** Fala do leitor de tela; o padrão é o número, sem o desenho do "+". */
  label?: string;
}

const Counter = React.forwardRef<HTMLSpanElement, CounterProps>(
  ({ count, max = 99, label, className, children, ...props }, ref) => (
    <span ref={ref} className={cn("relative inline-flex", className)} {...props}>
      {children}
      {count > 0 && (
        <span
          data-part="count"
          role="status"
          aria-label={label ?? String(count)}
          className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-xs leading-none text-white"
        >
          {count > max ? `${max}+` : count}
        </span>
      )}
    </span>
  ),
);
Counter.displayName = "Counter";

export { Counter };
