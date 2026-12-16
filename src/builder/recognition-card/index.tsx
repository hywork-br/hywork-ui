"use client";

import * as React from "react";

import { cn } from "../../lib/cn";
import { initials } from "../_shared/initials";
import type { PartProps } from "../_shared/parts";
import { Avatar, AvatarFallback, AvatarImage } from "../../core/avatar";

type Part = "root" | "photo" | "name" | "message";

export interface RecognitionCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">, PartProps<Part> {
  /** Quem foi reconhecido. */
  name: string;
  imageUrl?: string | null;
  /** O texto do reconhecimento. */
  message: React.ReactNode;
}

/** Reconhecimento (PO, HCK-137, opção D): a foto numa moldura de polaroid, levemente inclinada. */
const RecognitionCard = React.forwardRef<HTMLDivElement, RecognitionCardProps>(
  ({ name, imageUrl, message, classNames, styles, className, style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("rounded bg-white p-4 shadow-sm ring-1 ring-gray-100", className, classNames?.root)}
      style={{ ...style, ...styles?.root }}
      {...props}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="rotate-1 rounded-sm border border-gray-200 bg-white p-2 shadow-lg">
          <Avatar
            className={cn("block h-32 w-32 rounded-sm", classNames?.photo)}
            style={styles?.photo}
          >
            {imageUrl && <AvatarImage src={imageUrl} alt={name} />}
            <AvatarFallback className="rounded-sm text-2xl">{initials(name)}</AvatarFallback>
          </Avatar>
        </div>
        <p className={cn("text-sm font-semibold text-gray-900", classNames?.name)} style={styles?.name}>
          {name}
        </p>
        <p className={cn("text-center text-sm text-gray-700", classNames?.message)} style={styles?.message}>
          {message}
        </p>
      </div>
    </div>
  ),
);
RecognitionCard.displayName = "RecognitionCard";

export { RecognitionCard };
