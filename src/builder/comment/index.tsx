"use client";

import * as React from "react";
import { CornerDownRight, Send } from "lucide-react";

import { cn } from "../../lib/cn";
import { initials } from "../_shared/initials";
import type { PartProps } from "../_shared/parts";
import { AvatarImage } from "../../core/avatar";
import { Avatar, AvatarFallback } from "../avatar";
import { Button } from "../button";

type Part = "root" | "author" | "time" | "text";

export interface CommentProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">, PartProps<Part> {
  authorName: string;
  authorImageUrl?: string | null;
  /** Quando foi ("2h"). */
  timeLabel?: string;
  /** O texto do comentário. */
  text: React.ReactNode;
  liked?: boolean;
  likeLabel?: string;
  replyLabel?: string;
  /** Sem ele, não há "Gostei". */
  onLike?: () => void;
  /** Sem ele, não há "Responder". */
  onReply?: () => void;
  /** Resposta: foto de 30, sem fundo cinza. */
  reply?: boolean;
  /** As respostas, abaixo do comentário. */
  children?: React.ReactNode;
}

const action = "text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm";

/** Comentário (PO, HCK-137, opção A): cartão cinza com "Gostei" e "Responder". */
const Comment = React.forwardRef<HTMLDivElement, CommentProps>(
  (
    {
      authorName, authorImageUrl, timeLabel, text, liked = false, likeLabel = "Gostei", replyLabel = "Responder",
      onLike, onReply, reply = false, children, classNames, styles, className, style, ...props
    },
    ref,
  ) => (
    <div ref={ref} className={cn("space-y-3", className)} {...props}>
      <div
        className={cn(!reply && "rounded-md bg-gray-50 p-3", classNames?.root)}
        style={{ ...style, ...styles?.root }}
      >
        <div className="flex items-start gap-3">
          <Avatar className={cn("shadow-sm ring-2 ring-white", reply ? "h-[30px] w-[30px] text-xs" : "h-9 w-9 text-sm")}>
            {authorImageUrl && <AvatarImage src={authorImageUrl} alt="" />}
            <AvatarFallback>{initials(authorName)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-col">
              <span className={cn("text-sm font-semibold text-gray-900", classNames?.author)} style={styles?.author}>
                {authorName}
              </span>
              {timeLabel && (
                <span className={cn("text-xs text-gray-500", classNames?.time)} style={styles?.time}>
                  {timeLabel}
                </span>
              )}
            </div>
            <p className={cn("text-sm leading-relaxed text-gray-700", classNames?.text)} style={styles?.text}>
              {text}
            </p>
            {(onLike || onReply) && (
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                {onLike && (
                  <button
                    type="button"
                    onClick={onLike}
                    aria-pressed={liked}
                    className={cn(action, "font-semibold", liked ? "text-primary-ink" : "text-gray-500")}
                  >
                    {likeLabel}
                  </button>
                )}
                {onReply && (
                  <button type="button" onClick={onReply} className={cn(action, "flex items-center gap-1 font-medium text-gray-500")}>
                    <CornerDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    {replyLabel}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {children && <div className="ml-12 space-y-3">{children}</div>}
    </div>
  ),
);
Comment.displayName = "Comment";

export interface CommentComposerProps extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Recebe o texto sem espaços nas pontas; o campo é limpo depois. */
  onSubmit: (text: string) => void;
  placeholder?: string;
  /** Nome acessível do botão de enviar. */
  submitLabel?: string;
  disabled?: boolean;
}

/** Campo de comentário: cartão cinza arredondado com o botão de enviar na cor do cliente. */
const CommentComposer = React.forwardRef<HTMLFormElement, CommentComposerProps>(
  ({ onSubmit, placeholder = "Adicione um comentário…", submitLabel = "Enviar comentário", disabled, className, ...props }, ref) => {
    const [value, setValue] = React.useState("");
    const text = value.trim();
    const send = () => {
      if (!text || disabled) return;
      onSubmit(text);
      setValue("");
    };
    return (
      <form
        ref={ref}
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className={cn("flex items-end gap-1 rounded-xl border border-gray-200 bg-gray-50 py-1 pl-4 pr-1 focus-within:ring-2 focus-within:ring-ring", className)}
        {...props}
      >
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          placeholder={placeholder}
          aria-label={placeholder}
          disabled={disabled}
          rows={2}
          className="min-h-[4.25rem] flex-1 resize-none bg-transparent py-2 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none"
        />
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          aria-label={submitLabel}
          disabled={disabled || !text}
          className="h-9 w-9 rounded-full text-primary-ink"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </Button>
      </form>
    );
  },
);
CommentComposer.displayName = "CommentComposer";

export { Comment, CommentComposer };
