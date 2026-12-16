"use client";

import * as React from "react";
import { X } from "lucide-react";

import { cn } from "../../lib/cn";
import { Button } from "../../core/button";
import { Label } from "../../core/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../core/select";
import type {
  FilterBarChipsProps,
  FilterBarFieldProps,
  FilterBarOption,
  FilterBarProps,
  FilterBarSearchProps,
  FilterBarSelectProps,
} from "../../platform/filter-bar";
import { SearchInput } from "../search-input";

/**
 * Filtro de listagem do portal (HCK-137, Filtro de listagem · E): caixa cinza
 * com o nome em cima de cada campo, em grade (1 coluna no celular, 2 no desktop,
 * 4 em tela larga). Mesma API e mesmas partes do `FilterBar` da plataforma:
 * busca → dimensões → limpar. "Filtro ativo" segue a convenção de lá (busca com
 * texto; seleção diferente da primeira opção, a neutra).
 */

type Registro = (id: string, ativo: boolean) => void;

const FilterBarContext = React.createContext<{ registrar: Registro; loading: boolean } | null>(null);

/** Registra no container se este campo está filtrando algo. */
function useRegistroDeAtividade(ativo: boolean, componente: string) {
  const ctx = React.useContext(FilterBarContext);
  if (!ctx) throw new Error(`<FilterBar.${componente}> precisa estar dentro de <FilterBar>`);
  const id = React.useId();
  const { registrar } = ctx;
  React.useEffect(() => {
    registrar(id, ativo);
    return () => registrar(id, false);
  }, [registrar, id, ativo]);
  return ctx.loading;
}

const labelClasses = "text-xs font-semibold text-slate-500";

const FilterBarRoot = React.forwardRef<HTMLDivElement, FilterBarProps>(
  ({ className, children, onClear, loading = false, clearLabel = "Limpar", ...props }, ref) => {
    const [ativos, setAtivos] = React.useState<Record<string, boolean>>({});

    const registrar = React.useCallback<Registro>((id, ativo) => {
      setAtivos((anterior) => (anterior[id] === ativo ? anterior : { ...anterior, [id]: ativo }));
    }, []);

    const temFiltro = Object.values(ativos).some(Boolean);
    const ctx = React.useMemo(() => ({ registrar, loading }), [registrar, loading]);

    return (
      <FilterBarContext.Provider value={ctx}>
        <div
          ref={ref}
          role="search"
          aria-label={props["aria-label"] ?? "Filtros da listagem"}
          // `mb-6`: a barra sempre precede uma listagem (igual ao core).
          className={cn("mb-6 rounded-lg border border-slate-100 bg-slate-50 p-4", className)}
          {...props}
        >
          <div className="grid items-end gap-4 lg:grid-cols-2 xl:grid-cols-4">
            {children}
            {temFiltro && (
              <Button
                type="button"
                variant="ghost"
                onClick={onClear}
                disabled={loading}
                className="h-10 justify-self-start gap-1.5 rounded-md"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                {clearLabel}
              </Button>
            )}
          </div>
        </div>
      </FilterBarContext.Provider>
    );
  },
);
FilterBarRoot.displayName = "FilterBar";

const FilterBarSearch = React.forwardRef<HTMLInputElement, FilterBarSearchProps>(
  ({ value, onChange, placeholder = "Buscar", className, ...props }, ref) => {
    const loading = useRegistroDeAtividade(value.trim() !== "", "Search");
    const id = React.useId();
    const label = props["aria-label"] ?? "Buscar";
    return (
      <div className={cn("space-y-2", className)}>
        <Label htmlFor={id} className={labelClasses}>
          {label}
        </Label>
        <SearchInput
          ref={ref}
          id={id}
          value={value}
          onChange={onChange}
          disabled={loading}
          placeholder={placeholder}
          aria-label={label}
          // Quem desfaz é o "Limpar" da barra.
          clearable={false}
        />
      </div>
    );
  },
);
FilterBarSearch.displayName = "FilterBar.Search";

function FilterBarSelect({ label, value, onChange, options, className }: FilterBarSelectProps) {
  const neutro = options[0]?.value;
  const loading = useRegistroDeAtividade(value !== neutro, "Select");
  const id = React.useId();

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className={labelClasses}>
        {label}
      </Label>
      <Select value={value} onValueChange={onChange} disabled={loading}>
        <SelectTrigger id={id} className="h-10 w-full rounded-md border-slate-200 bg-white px-3 text-sm font-medium text-slate-700">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
FilterBarSelect.displayName = "Filter.Select";

/** @deprecated Igual ao `FilterBar.Select`, como na plataforma. */
function FilterBarChips(props: FilterBarChipsProps) {
  return <FilterBarSelect {...props} />;
}
FilterBarChips.displayName = "FilterBar.Chips";

/** Slot para um controle que não é busca nem seleção (data, faixa, seletor de pessoas). */
function FilterBarField({ label, active, children, className }: FilterBarFieldProps) {
  const loading = useRegistroDeAtividade(active, "Field");
  const id = React.useId();

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className={labelClasses}>
        {label}
      </Label>
      <div
        id={id}
        aria-disabled={loading || undefined}
        className="[&_button]:h-10 [&_button]:rounded-md [&_input]:h-10 [&_input]:rounded-md"
      >
        {children}
      </div>
    </div>
  );
}
FilterBarField.displayName = "FilterBar.Field";

export const FilterBar = Object.assign(FilterBarRoot, {
  Search: FilterBarSearch,
  Select: FilterBarSelect,
  Chips: FilterBarChips,
  Field: FilterBarField,
});
export type { FilterBarProps, FilterBarSearchProps, FilterBarOption, FilterBarSelectProps, FilterBarChipsProps, FilterBarFieldProps };
