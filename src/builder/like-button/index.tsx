import * as React from "react";
import { Heart } from "lucide-react";

import { cn } from "../../lib/cn";

export interface LikeButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "type" | "onClick"> {
  /** Contagem de curtidas. Sem ela, só o coração. */
  count?: number;
  liked?: boolean;
  onToggle: () => void;
}

/**
 * Curtir sobre a foto (PO, HCK-137, opção D): coração com a contagem, em pílula
 * de fundo escuro. Curtido, o coração fica cheio e vermelho. O nome acessível
 * é "Curtir" ou "Descurtir"; troque com `aria-label`.
 */
const LikeButton = React.forwardRef<HTMLButtonElement, LikeButtonProps>(
  ({ count, liked = false, onToggle, className, "aria-label": ariaLabel, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      onClick={onToggle}
      aria-pressed={liked}
      aria-label={ariaLabel ?? (liked ? "Descurtir" : "Curtir")}
      className={cn(
        "flex h-8 min-w-8 items-center justify-center gap-1 rounded-full bg-black/50 px-2 text-[10px] font-semibold text-white transition-colors hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 motion-reduce:!transition-none",
        className,
      )}
      {...props}
    >
      <Heart className={cn("h-3.5 w-3.5", liked && "fill-red-500 text-red-500")} aria-hidden="true" />
      {count !== undefined && <span>{count}</span>}
    </button>
  ),
);
LikeButton.displayName = "LikeButton";

export { LikeButton };
