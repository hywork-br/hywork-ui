// Padrões da intranet (hw-cloud-builder), escolhidos pela PO na HCK-137
// (DOMAIN_MODEL.md, "Portal — escolhas da PO").
//
// Tudo o que a intranet tem em comum com o admin vem de core/. Componente em que
// a escolha do portal é outra nasce aqui, com o MESMO nome e a mesma API do core:
// o export nomeado abaixo vence o `export *`.

export * from "../core";

// ── Botões, selos e formulários ──
// Campo de texto, rótulo, mensagem de erro, seleção e marcação (checkbox, rádio, switch)
// e o link de ação (`Button variant="link"`) são os do core, sem versão própria.
export { Button, buttonVariants } from "./button";
export type { ButtonProps } from "./button";
export { Badge } from "./badge";
export type { BadgeProps } from "./badge";
export { Counter } from "./counter";
export type { CounterProps } from "./counter";
export { DatePicker } from "./date-picker";
export type { DatePickerProps } from "./date-picker";
export { MultiSelect } from "./multi-select";
export { Progress } from "./progress";
export { UploadArea } from "./upload-area";
export type { UploadAreaProps } from "./upload-area";

// ── Listas, busca e navegação ──
export { SearchInput } from "./search-input";
export type { SearchInputProps } from "./search-input";
export { FilterBar } from "./filter-bar";
export type { FilterBarProps, FilterBarSearchProps, FilterBarOption, FilterBarSelectProps, FilterBarChipsProps, FilterBarFieldProps } from "./filter-bar";
export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption, TablePersonCell } from "./table";
export type { TablePersonCellProps } from "./table";
export { RowList, RowListItem } from "./row-list";
export type { RowListItemProps } from "./row-list";
export { ListPagination } from "./list-pagination";
export type { ListPaginationProps } from "./list-pagination";
export { IconRadioGroup } from "./icon-radio-group";
export type { IconRadioGroupProps, IconRadioOption } from "./icon-radio-group";
export { EmptyState } from "./empty-state";
export type { EmptyStateProps } from "./empty-state";
export { Skeleton } from "./skeleton";
export { ErrorState } from "./error-state";
export type { ErrorStateProps } from "./error-state";
export { PageTitle } from "./page-title";
export type { PageTitleProps } from "./page-title";
export {
  Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, BreadcrumbBack,
} from "./breadcrumb";
export type { BreadcrumbBackProps } from "./breadcrumb";
export { BackButton } from "./back-button";
export type { BackButtonProps } from "./back-button";
export { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";
export { AreaMenu, AreaMenuGroup, AreaMenuItem } from "./area-menu";
export type { AreaMenuGroupProps, AreaMenuItemProps } from "./area-menu";

// ── Janelas, menus e avisos ──

// ── Cards, pessoas e interação ──
