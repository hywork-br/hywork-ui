"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { cn } from "../../lib/cn";
import { Input } from "../../core/input";
import type { SearchInputProps } from "../../core/search-input";

/**
 * Campo de busca do portal (HCK-137, Campo de busca · A): pílula de 40px, lupa à
 * esquerda e borda cinza. Mesma API do `SearchInput` do core.
 */
const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    { value, onChange, placeholder = "Buscar", clearable = true, clearLabel = "Limpar busca", className, disabled, ...props },
    ref,
  ) => {
    const showClear = clearable && value !== "";

    return (
      <div className={cn("relative", className)}>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <Input
          ref={ref}
          type="search"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={props["aria-label"] ?? placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "h-10 rounded-full border-slate-200 pl-9 text-sm placeholder:text-gray-400",
            showClear ? "pr-9" : "pr-3",
            // O `search` nativo desenha o próprio X no WebKit, que sairia ao lado do nosso.
            "[&::-webkit-search-cancel-button]:appearance-none",
          )}
          {...props}
        />
        {showClear && (
          <button
            type="button"
            onClick={() => onChange("")}
            disabled={disabled}
            aria-label={clearLabel}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full text-slate-400 transition-colors hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    );
  },
);
SearchInput.displayName = "SearchInput";

export { SearchInput };
export type { SearchInputProps };
