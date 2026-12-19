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
export { DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription, DialogIcon } from "./dialog";
export type { DialogIconProps } from "./dialog";
export { SheetContent, SheetTitle, SheetDescription } from "./sheet";
export {
  DropdownMenuContent, DropdownMenuSubContent, DropdownMenuItem, DropdownMenuSubTrigger,
  DropdownMenuCheckboxItem, DropdownMenuRadioItem, DropdownMenuLabel,
} from "./dropdown-menu";
export { Toast, ToastViewport, Toaster } from "./toast";
export { Alert } from "./alert";
export { AccordionItem, AccordionTrigger, AccordionContent } from "./accordion";
export { AlertDialogAction, AlertDialogCancel } from "./confirmacao-destrutiva";
export { RowActions } from "./row-actions";
export type { RowAction, RowActionsProps } from "./row-actions";

// ── Cards, pessoas e interação ──
// ItemCard, StatCard, Podium e FileThumbnail subiram para o core (escolha "Platform" da PO).
export { Card, CardContent } from "./card";
export { BlockFrame } from "./block-frame";
export type { BlockFrameProps } from "./block-frame";
export { BlockHeader } from "./block-header";
export type { BlockHeaderProps } from "./block-header";
export { Avatar, AvatarFallback } from "./avatar";
export type { AvatarProps } from "./avatar";
export { Carousel, CarouselPrevious, CarouselNext, CarouselArrow, CarouselIndicators } from "./carousel";
export type { CarouselArrowProps, CarouselIndicatorsProps } from "./carousel";
export { NewsCard } from "./news-card";
export type { NewsCardProps } from "./news-card";
export { CoverCard } from "./cover-card";
export type { CoverCardProps } from "./cover-card";
export { DocumentCard } from "./document-card";
export type { DocumentCardProps } from "./document-card";
export { PersonRow } from "./person-row";
export type { PersonRowProps } from "./person-row";
export { RecognitionCard } from "./recognition-card";
export type { RecognitionCardProps } from "./recognition-card";
export { EventCard } from "./event-card";
export type { EventCardProps } from "./event-card";
export { LikeButton } from "./like-button";
export type { LikeButtonProps } from "./like-button";
export { Comment, CommentComposer } from "./comment";
export type { CommentProps, CommentComposerProps } from "./comment";
export { ReactionsList, ReactionsPopover } from "./reactions-list";
export type { ReactionKind, ReactionPerson, ReactionsListProps, ReactionsPopoverProps } from "./reactions-list";
export { ImageWithFallback, DEFAULT_FALLBACK_IMAGE } from "./image-with-fallback";
export type { ImageWithFallbackProps } from "./image-with-fallback";
export { ImageViewer } from "./image-viewer";
export type { ImageViewerProps } from "./image-viewer";
export { formatDateTime } from "./date-format";
export type { FormatDateTimeOptions } from "./date-format";
export { InteractionCard } from "./interaction-card";
export type { InteractionCardProps, InteractionCardCover } from "./interaction-card";
export { AnswerOptions } from "./answer-options";
export type { AnswerOption, AnswerOptionsProps } from "./answer-options";
