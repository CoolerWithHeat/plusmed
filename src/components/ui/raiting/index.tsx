/** @format */

import type { LucideProps } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";
import {
  checkPrecision,
  DEFAULT_ICON,
  DEFAULT_MAX_STARS,
  DEFAULT_PRECISION,
  DEFAULT_STAR_SIZE,
  type ratingVariants,
} from "./raiting-constants";
import { RatingItem } from "./raiting-item";

interface RatingProps extends React.ButtonHTMLAttributes<HTMLDivElement> {
  value: number;
  name?: string;
  max?: number;
  size?: number;
  Icon?: React.ReactElement<LucideProps>;
  variant?: keyof typeof ratingVariants;
  readOnly?: boolean;
  disabled?: boolean;
  precision?: number;
  onValueChange?: (value: number) => void;
  onValueHover?: (value: number) => void;
}

const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  (
    {
      value,
      name,
      max = DEFAULT_MAX_STARS,
      size = DEFAULT_STAR_SIZE,
      Icon = DEFAULT_ICON,
      variant = "default",
      className,
      readOnly = false,
      disabled = false,
      precision = DEFAULT_PRECISION,
      onValueChange,
      onValueHover,
      ...props
    },
    ref
  ) => {
    const id = React.useId();
    const ratingName = name ?? `rating-${id}`;
    const [hoveredValue, setHoveredValue] = React.useState<number>(0);
    const isInteractive = !readOnly && !disabled;

    const handleValueHover = React.useCallback<(value: number) => void>(
      (point) => {
        setHoveredValue(point);
        onValueHover?.(point);
      },
      [onValueHover]
    );

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (!isInteractive) return;
        switch (event.key) {
          case "ArrowRight":
          case "ArrowUp":
            event.preventDefault();
            if (value + precision > max) {
              onValueChange?.(0);
            } else {
              onValueChange?.(value + precision);
            }
            break;
          case "ArrowLeft":
          case "ArrowDown":
            event.preventDefault();
            if (value - precision < 0) {
              onValueChange?.(max);
            } else {
              onValueChange?.(value - precision);
            }
            break;
          default:
            break;
        }
      },
      [isInteractive, value, max, precision, onValueChange]
    );

    const stars = React.useMemo(() => {
      if (!checkPrecision(precision)) return [];
      return Array.from({ length: max }, (_, index) => ({
        key: index,
        points: Array.from({ length: Math.floor(1 / precision) }).map(
          (__, i) => index + precision * (i + 1)
        ),
      }));
    }, [max, precision]);

    return (
      <div
        ref={ref}
        role={!readOnly ? "radiogroup" : "img"}
        onKeyDown={!readOnly ? handleKeyDown : undefined}
        tabIndex={!readOnly && value === 0 ? 0 : undefined}
        className={cn("flex", className)}
        {...props}>
        {stars.map(({ key, points }) => (
          <span
            key={key}
            className={cn(
              "relative",
              isInteractive && "transition-transform hover:scale-110",
              disabled && "opacity-50 cursor-not-allowed"
            )}
            aria-disabled={disabled}
            aria-hidden={readOnly}>
            {points.map((point) => (
              <RatingItem
                key={point}
                name={ratingName}
                disabled={disabled}
                hoveredValue={hoveredValue}
                point={point}
                precision={precision}
                readOnly={readOnly}
                size={size}
                value={value}
                variant={variant}
                Icon={Icon}
                onMouseLeave={() => setHoveredValue(0)}
                onValueHover={handleValueHover}
                onValueChange={onValueChange}
              />
            ))}
          </span>
        ))}
      </div>
    );
  }
);
Rating.displayName = "Rating";

export { Rating };
