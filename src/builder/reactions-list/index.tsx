"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { initials } from "../_shared/initials";
import { AvatarImage } from "../../core/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../../core/popover";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../../core/sheet";
import { Avatar, AvatarFallback } from "../avatar";

export interface ReactionKind {
  id: string;
  /** "Gostei". */
  label: string;
  /** Ícone da reação, de 18px, desenhado no selo sobre a foto. */
  icon: React.ReactNode;
}

export interface ReactionPerson {
  id: string;
  name: string;
  imageUrl?: string | null;
  /** `id` da reação. */
  reaction: string;
}

export interface ReactionsListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  reactions: ReactionKind[];
  people: ReactionPerson[];
  title?: string;
  allLabel?: string;
}

/** Quem reagiu (PO, HCK-137, opção A): abas por reação, com "Todas" primeiro, e a lista de pessoas. */
const ReactionsList = React.forwardRef<HTMLDivElement, ReactionsListProps>(
  ({ reactions, people, title = "Reações", allLabel = "Todas", className, ...props }, ref) => {
    const id = React.useId();
    const tabs = [
      { id: "all", node: allLabel, count: people.length },
      ...reactions
        .map((r) => ({ id: r.id, node: r.icon, label: r.label, count: people.filter((p) => p.reaction === r.id).length }))
        .filter((t) => t.count > 0),
    ];
    const [active, setActive] = React.useState("all");
    const current = tabs.some((t) => t.id === active) ? active : "all";
    const shown = current === "all" ? people : people.filter((p) => p.reaction === current);
    const refs = React.useRef<Record<string, HTMLButtonElement | null>>({});

    const move = (e: React.KeyboardEvent, index: number) => {
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      const next = tabs[(index + step + tabs.length) % tabs.length];
      setActive(next.id);
      refs.current[next.id]?.focus();
    };

    return (
      <div ref={ref} className={cn("w-96 max-w-full rounded border bg-white p-0 shadow-md", className)} {...props}>
        <div className="px-4 pb-1 pt-3">
          <p className="text-sm font-semibold text-gray-900">{title}</p>
        </div>
        <div role="tablist" aria-label={title} className="flex border-b border-gray-100 px-1">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[t.id] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-${t.id}`}
              aria-selected={current === t.id}
              aria-controls={`${id}-panel`}
              aria-label={"label" in t ? `${t.label} ${t.count}` : undefined}
              tabIndex={current === t.id ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => move(e, i)}
              className={cn(
                "inline-flex h-11 items-center gap-1 border-b-2 px-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                current === t.id ? "border-primary text-gray-900" : "border-transparent text-gray-500 hover:text-gray-900",
              )}
            >
              {t.node}
              <span>{t.count}</span>
            </button>
          ))}
        </div>
        <ul id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${current}`} className="max-h-80 overflow-y-auto p-2">
          {shown.map((p) => {
            const kind = reactions.find((r) => r.id === p.reaction);
            return (
              <li key={`${p.id}-${p.reaction}`} className="flex items-center gap-3 rounded-md p-1.5">
                <div className="relative shrink-0">
                  <Avatar className="h-10 w-10 shadow-sm ring-2 ring-white">
                    {p.imageUrl && <AvatarImage src={p.imageUrl} alt="" />}
                    <AvatarFallback>{initials(p.name)}</AvatarFallback>
                  </Avatar>
                  {kind && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 -right-1 inline-flex h-[18px] w-[18px] items-center justify-center overflow-hidden rounded-full bg-primary text-primary-foreground ring-2 ring-white"
                    >
                      {kind.icon}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900">{p.name}</p>
                  {kind && <p className="truncate text-xs font-medium text-primary-ink">{kind.label}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  },
);
ReactionsList.displayName = "ReactionsList";

function useNarrow() {
  const query = "(max-width: 639px)";
  const [narrow, setNarrow] = React.useState(() => typeof window !== "undefined" && !!window.matchMedia?.(query).matches);
  React.useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return;
    const on = () => setNarrow(mq.matches);
    on();
    mq.addListener(on);
    return () => mq.removeListener(on);
  }, []);
  return narrow;
}

export interface ReactionsPopoverProps extends Omit<ReactionsListProps, "className"> {
  /** O que abre a janela (ex.: a contagem de reações). Vira o gatilho. */
  trigger: React.ReactElement;
}

/** `ReactionsList` numa janela: popover no computador, folha de baixo no celular. */
function ReactionsPopover({ trigger, ...list }: ReactionsPopoverProps) {
  const narrow = useNarrow();
  const title = list.title ?? "Reações";
  if (narrow) {
    return (
      <Sheet>
        <SheetTrigger asChild>{trigger}</SheetTrigger>
        <SheetContent side="bottom" className="p-0">
          <SheetTitle className="sr-only">{title}</SheetTitle>
          <ReactionsList {...list} className="w-full rounded-none border-0 shadow-none" />
        </SheetContent>
      </Sheet>
    );
  }
  return (
    <Popover>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent className="w-auto border-0 bg-transparent p-0 shadow-none">
        <ReactionsList {...list} />
      </PopoverContent>
    </Popover>
  );
}

export { ReactionsList, ReactionsPopover };
