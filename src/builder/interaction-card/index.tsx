import * as React from "react";

import { cn } from "../../lib/cn";
import { Badge } from "../badge";
import { Card } from "../card";

export interface InteractionCardCover {
  /** Sem imagem, a capa é a cor do cliente com o ícone no centro. */
  imageUrl?: string | null;
  icon?: React.ReactNode;
  /** `side`: à esquerda a partir de `sm` (bloco em notícia). No celular, sempre em cima. */
  position?: "top" | "side";
}

export interface InteractionCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Tipo da interação ("Enquete"). Com capa, vira selo; sem capa, texto com o ícone ao lado. */
  label?: React.ReactNode;
  icon?: React.ReactNode;
  /** Ao lado do tipo ("9 perguntas · até 31/01"). */
  meta?: React.ReactNode;
  /** Selos à direita do topo (pontos, situação). */
  badges?: React.ReactNode;
  title: React.ReactNode;
  titleAs?: "h2" | "h3" | "h4" | "p";
  /** `id`, `ref` e `tabIndex` do título, para quem o usa como rótulo ou leva o foco até ele. */
  titleProps?: React.HTMLAttributes<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>;
  description?: React.ReactNode;
  cover?: InteractionCardCover;
  /** Botões do fim do card. */
  actions?: React.ReactNode;
  /** Linha depois do filete: prazo à esquerda. */
  footer?: React.ReactNode;
  /** Mesma linha, à direita ("74 votos"). */
  footerAside?: React.ReactNode;
}

/**
 * Cartão de interação do portal (HCK-917): tipo, selos, título, conteúdo, botões
 * e rodapé depois de um filete. Serve à enquete, ao quiz e às etapas dele. Só
 * desenha: quem usa traz os textos e as respostas.
 *
 * Estrutura do protótipo do épico HCK-565; moldura, selo e cor são os da PO
 * (HCK-137). Proposta, aguardando o aval visual da PO.
 */
const InteractionCard = React.forwardRef<HTMLElement, InteractionCardProps>(
  (
    { label, icon, meta, badges, title, titleAs: Title = "h3", titleProps, description, cover, actions, footer, footerAside, className, children, ...props },
    ref,
  ) => {
    const side = cover?.position === "side";
    return (
      <Card className={cn("overflow-hidden", className)}>
        <section ref={ref} className={cn("flex flex-col", side && "sm:flex-row")} {...props}>
          {cover && (
            <div
              data-part="cover"
              className={cn(
                "flex h-28 shrink-0 items-center justify-center overflow-hidden bg-primary text-primary-foreground [&>svg]:h-10 [&>svg]:w-10",
                side && "sm:h-auto sm:min-h-40 sm:w-44",
              )}
            >
              {cover.imageUrl ? (
                <img src={cover.imageUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                cover.icon
              )}
            </div>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
            {(label || meta || badges) && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                {(label || meta) && (
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    {label &&
                      (cover ? (
                        <Badge variant="informative" tone="solid">
                          {label}
                        </Badge>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary-ink [&>svg]:h-4 [&>svg]:w-4">
                          {icon}
                          {label}
                        </span>
                      ))}
                    {meta && <span className="text-xs text-muted-foreground">{meta}</span>}
                  </div>
                )}
                {badges && <div className="flex flex-wrap items-center gap-2">{badges}</div>}
              </div>
            )}
            <Title
              {...titleProps}
              className={cn("break-words text-lg font-semibold leading-snug text-foreground focus:outline-none", titleProps?.className)}
            >
              {title}
            </Title>
            {description && <div className="break-words text-sm text-muted-foreground">{description}</div>}
            {children}
            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
            {(footer || footerAside) && (
              <div
                data-part="footer"
                className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground"
              >
                <span>{footer}</span>
                {footerAside && <span>{footerAside}</span>}
              </div>
            )}
          </div>
        </section>
      </Card>
    );
  },
);
InteractionCard.displayName = "InteractionCard";

export { InteractionCard };
