"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";

import { cn } from "../../lib/cn";
import { Checkbox } from "../../core/checkbox";
import { SearchInput } from "../../core/search-input";

export interface TreeSelectNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  /** À direita do nome, ex.: "9 pessoas". */
  meta?: React.ReactNode;
  children?: TreeSelectNode[];
}

export interface TreeSelectProps {
  nodes: TreeSelectNode[];
  /** Ids marcados. Pai entra quando todos os filhos estão marcados. */
  selected: string[];
  onChange: (ids: string[]) => void;
  searchPlaceholder?: string;
  emptyMessage?: string;
  /** Rodapé; a função recebe os ids marcados. */
  footer?: React.ReactNode | ((selected: string[]) => React.ReactNode);
  /** Nome acessível da árvore. */
  "aria-label"?: string;
  className?: string;
}

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function descendants(n: TreeSelectNode): string[] {
  return (n.children ?? []).flatMap((c) => [c.id, ...descendants(c)]);
}

/** Pai marcado só quando todos os filhos estão; recalculado de baixo para cima. */
function settle(nodes: TreeSelectNode[], set: Set<string>) {
  for (const n of nodes) {
    if (!n.children?.length) continue;
    settle(n.children, set);
    if (n.children.every((c) => set.has(c.id))) set.add(n.id);
    else set.delete(n.id);
  }
}

/** Mantém quem casa e os ancestrais dele. */
function filterTree(nodes: TreeSelectNode[], q: string): TreeSelectNode[] {
  return nodes.flatMap((n) => {
    const kids = n.children ? filterTree(n.children, q) : [];
    if (norm(n.label).includes(q)) return [n]; // quem casa mostra os filhos inteiros
    return kids.length ? [{ ...n, children: kids }] : [];
  });
}

interface Row { node: TreeSelectNode; level: number; parent?: string }

export function TreeSelect({
  nodes, selected, onChange, searchPlaceholder = "Pesquisar", emptyMessage = "Nada encontrado.", footer, className, ...rest
}: TreeSelectProps) {
  const [query, setQuery] = React.useState("");
  const [collapsed, setCollapsed] = React.useState<Set<string>>(new Set());
  const [focusId, setFocusId] = React.useState<string | undefined>();
  const refs = React.useRef(new Map<string, HTMLElement>());
  const set = React.useMemo(() => new Set(selected), [selected]);
  const q = norm(query.trim());
  const shown = React.useMemo(() => (q ? filterTree(nodes, q) : nodes), [nodes, q]);

  // Em busca tudo abre, para o caminho aparecer.
  const isOpen = (id: string) => !!q || !collapsed.has(id);

  const rows: Row[] = [];
  const walk = (list: TreeSelectNode[], level: number, parent?: string) =>
    list.forEach((node) => {
      rows.push({ node, level, parent });
      if (node.children?.length && isOpen(node.id)) walk(node.children, level + 1, node.id);
    });
  walk(shown, 1);

  const state = (n: TreeSelectNode): boolean | "indeterminate" =>
    set.has(n.id) ? true : descendants(n).some((d) => set.has(d)) ? "indeterminate" : false;

  const toggle = (n: TreeSelectNode) => {
    const next = new Set(set);
    const ids = [n.id, ...descendants(n)];
    if (set.has(n.id)) ids.forEach((i) => next.delete(i));
    else ids.forEach((i) => next.add(i));
    settle(nodes, next);
    onChange([...next]);
  };
  const setOpen = (id: string, open: boolean) =>
    setCollapsed((c) => { const n = new Set(c); if (open) n.delete(id); else n.add(id); return n; });

  const move = (id?: string) => { if (id) { setFocusId(id); refs.current.get(id)?.focus(); } };
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const { node, parent } = rows[i];
    const hasKids = !!node.children?.length;
    const open = hasKids && isOpen(node.id);
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(rows[i + 1]?.node.id),
      ArrowUp: () => move(rows[i - 1]?.node.id),
      ArrowRight: () => (hasKids && !open ? setOpen(node.id, true) : open && move(rows[i + 1]?.node.id)),
      ArrowLeft: () => (open && !q ? setOpen(node.id, false) : move(parent)),
      " ": () => toggle(node),
      Enter: () => toggle(node),
      Home: () => move(rows[0]?.node.id),
      End: () => move(rows[rows.length - 1]?.node.id),
    };
    if (keys[e.key]) { e.preventDefault(); keys[e.key](); }
  };

  const tabbable = rows.some((r) => r.node.id === focusId) ? focusId : rows[0]?.node.id;

  return (
    <div className={cn("overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground", className)}>
      <div className="border-b border-border p-3">
        <SearchInput value={query} onChange={setQuery} placeholder={searchPlaceholder} aria-label={searchPlaceholder} />
      </div>
      <div className="max-h-80 overflow-y-auto p-2">
        {rows.length === 0 ? (
          <p className="px-2 py-4 text-center text-sm text-muted-foreground">{emptyMessage}</p>
        ) : (
          <ul role="tree" aria-multiselectable="true" aria-label={rest["aria-label"] ?? searchPlaceholder}>
            {rows.map(({ node, level }, i) => {
              const st = state(node);
              const hasKids = !!node.children?.length;
              return (
                <li
                  key={node.id}
                  role="treeitem"
                  aria-level={level}
                  aria-expanded={hasKids ? isOpen(node.id) : undefined}
                  aria-checked={st === "indeterminate" ? "mixed" : st}
                  aria-label={node.label}
                  tabIndex={node.id === tabbable ? 0 : -1}
                  ref={(el) => { if (el) refs.current.set(node.id, el); else refs.current.delete(node.id); }}
                  onFocus={() => setFocusId(node.id)}
                  onKeyDown={(e) => { if (e.target === e.currentTarget) onKeyDown(e, i); }}
                  className="list-none outline-none"
                >
                  <div
                    onClick={() => toggle(node)}
                    style={{ paddingLeft: 8 + (level - 1) * 20 }}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-2 rounded-sm pr-2 hover:bg-muted [[role=treeitem]:focus-visible>&]:ring-2 [[role=treeitem]:focus-visible>&]:ring-primary-ink",
                      st === true && "bg-primary-50",
                    )}
                  >
                    <span
                      aria-hidden
                      data-testid={hasKids ? `toggle-${node.id}` : undefined}
                      onClick={(e) => { if (hasKids) { e.stopPropagation(); setOpen(node.id, !isOpen(node.id)); } }}
                      className={cn("flex h-5 w-5 shrink-0 items-center justify-center text-muted-foreground", !hasKids && "invisible")}
                    >
                      <ChevronRight className={cn("h-4 w-4 transition-transform motion-reduce:!transition-none", isOpen(node.id) && "rotate-90")} />
                    </span>
                    <Checkbox checked={st} tabIndex={-1} aria-hidden onClick={(e) => e.stopPropagation()} onCheckedChange={() => toggle(node)} />
                    {node.icon}
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">{node.label}</span>
                    {node.meta && <span className="shrink-0 text-[13px] text-muted-foreground">{node.meta}</span>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {footer && (
        <div className="border-t border-border p-3">{typeof footer === "function" ? footer(selected) : footer}</div>
      )}
    </div>
  );
}
