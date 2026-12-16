import * as React from "react";

import { DatePicker as CoreDatePicker } from "../../core/date-picker";
import type { DatePickerProps as CoreDatePickerProps } from "../../core/date-picker";
import { Input } from "../../core/input";
import { cn } from "../../lib/cn";

/**
 * Escolha de data do portal (HCK-137, "Opção A porém com opção de horas"): o
 * `DatePicker` do core — campo com calendário, sempre dd/mm/aaaa — com um campo
 * de hora ao lado quando `withTime`. A data continua `'YYYY-MM-DD'` e a hora é
 * outro valor, `'HH:mm'` (`time`/`onTimeChange`): sem fuso, sem `Date`. Sem
 * `withTime`, é o do core, sem diferença.
 */
export interface DatePickerProps extends CoreDatePickerProps {
  /** Mostra o campo de hora ao lado da data. */
  withTime?: boolean;
  /** Hora em `'HH:mm'`, ou `null` quando vazia. */
  time?: string | null;
  onTimeChange?: (time: string | null) => void;
  /** Nome do campo de hora para o leitor de tela: "Hora: <rótulo>". */
  timeLabel?: string;
}

const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  ({ withTime = false, time = null, onTimeChange, timeLabel = "Hora", className, ...props }, ref) => {
    if (!withTime) return <CoreDatePicker ref={ref} className={className} {...props} />;
    return (
      <div className={cn("flex items-start gap-2", className)}>
        <CoreDatePicker ref={ref} className="min-w-0 flex-1" {...props} />
        {/* pt-5: a altura do rótulo (14px) mais o respiro de 6px do core. */}
        <div className="pt-5">
          <Input
            type="time"
            aria-label={`${timeLabel}: ${props.label}`}
            value={time ?? ""}
            disabled={props.disabled}
            onChange={(event) => onTimeChange?.(event.target.value || null)}
            className="w-28 tabular-nums"
          />
        </div>
      </div>
    );
  },
);
DatePicker.displayName = "DatePicker";

export { DatePicker };
