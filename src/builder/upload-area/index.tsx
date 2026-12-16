"use client";

import * as React from "react";
import { Upload } from "lucide-react";

import { cn } from "../../lib/cn";

/**
 * Área de envio de arquivo do portal (HCK-137, opção B): vertical, ícone num
 * círculo cinza sobre o texto, e o link para escolher do computador na cor do
 * cliente (`primary-ink`). Mesma API do `UploadArea` do platform, mais
 * `actionLabel`. Arrastando, a borda e o fundo tomam a cor do cliente.
 *
 * O componente não faz upload: recebe os arquivos escolhidos e devolve.
 */
export interface UploadAreaProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Chamado com os arquivos escolhidos, por clique ou por arrastar. */
  onSelect: (files: File[]) => void;
  /** Frase principal, que antecede o link ("Arraste e solte arquivos aqui ou"). */
  title: string;
  /** Texto do link que abre o seletor. */
  actionLabel?: string;
  /** Linha de apoio — formatos aceitos, tamanho máximo. */
  description?: string;
  /** Filtro do seletor de arquivos, no formato do atributo `accept`. */
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  /** Ícone no círculo; o padrão é a seta de envio. */
  icon?: React.ReactNode;
}

const UploadArea = React.forwardRef<HTMLDivElement, UploadAreaProps>(
  (
    {
      onSelect,
      title,
      actionLabel = "escolha do seu computador",
      description,
      accept,
      multiple = false,
      disabled = false,
      icon,
      className,
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [arrastando, setArrastando] = React.useState(false);

    const escolher = (lista: FileList | null) => {
      if (!lista || lista.length === 0) return;
      onSelect(Array.from(lista));
    };

    return (
      <div
        ref={ref}
        // Continua um alvo de teclado: `button` daria semântica de ação única e
        // o arrastar-e-soltar deixaria de fazer sentido no mesmo elemento.
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (disabled || (event.key !== "Enter" && event.key !== " ")) return;
          event.preventDefault();
          inputRef.current?.click();
        }}
        onDragOver={(event) => {
          if (disabled) return;
          event.preventDefault();
          setArrastando(true);
        }}
        onDragLeave={() => setArrastando(false)}
        onDrop={(event) => {
          if (disabled) return;
          event.preventDefault();
          setArrastando(false);
          escolher(event.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-gray-200 p-5 text-center transition-colors",
          !disabled && "cursor-pointer hover:border-gray-300",
          arrastando && "border-primary-ink bg-primary/5 hover:border-primary-ink",
          disabled && "cursor-not-allowed opacity-60",
          className,
        )}
        {...props}
      >
        <div
          className={cn(
            "rounded-full bg-gray-100 p-3 text-gray-400 transition-colors [&>svg]:h-7 [&>svg]:w-7",
            arrastando && "bg-primary/10 text-primary-ink",
          )}
          aria-hidden="true"
        >
          {icon ?? <Upload />}
        </div>
        <div>
          <p className="text-[13px] font-medium">{title}</p>
          <span className="mt-2 inline-flex text-[13px] font-semibold text-primary-ink hover:underline">{actionLabel}</span>
          {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="hidden"
          onChange={(event) => {
            escolher(event.target.files);
            // Permite escolher o mesmo arquivo duas vezes seguidas.
            event.target.value = "";
          }}
        />
      </div>
    );
  },
);
UploadArea.displayName = "UploadArea";

export { UploadArea };
