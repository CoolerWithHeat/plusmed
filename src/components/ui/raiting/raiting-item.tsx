/** @format */

import type { LucideProps } from "lucide-react";
import {
  cloneElement,
  type MouseEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
} from "react";
import { cn } from "@/lib/utils";
import { checkPrecision, ratingVariants } from "./raiting-constants";

interface RatingItemProps extends React.HTMLAttributes<HTMLLabelElement> {
  variant?: keyof typeof ratingVariants;
  size: number;
  value: number;
  hoveredValue: number | null;
  point: number;
  name: string;
  readOnly?: boolean;
  disabled?: boolean;
  precision: number;
  Icon: React.ReactElement<LucideProps>;
  onMouseLeave: React.MouseEventHandler<HTMLLabelElement>;
  onValueHover: (value: number) => void;
  onValueChange?: (value: number) => void;
}

export const RatingItem = ({
  size,
  variant = "default",
  value,
  point,
  hoveredValue,
  name,
  readOnly = false,
  disabled = false,
  precision,
  Icon,
  onMouseLeave,
  onValueChange,
  onValueHover,
}: RatingItemProps) => {
  const Comp = readOnly ? "span" : "label";
  const ref = useRef<HTMLLabelElement>(null);
  const isFirstRender = useRef(true);
  const id = useId();
  const ratingIconId = `rating-icon-${id}`;
  const isInteractive = !readOnly && !disabled;
  const partialPoint = point % 1;
  const isPartialPoint = partialPoint !== 0;
  const shouldShowFilled = (hoveredValue || value) >= point;
  const partialPointWidth =
    isPartialPoint && shouldShowFilled ? `${partialPoint * 100}%` : undefined;

  const icons = useMemo(() => {
    const emptyIcon = cloneElement(Icon, {
      size,
      className: cn(ratingVariants[variant].empty, Icon.props.className),
      "aria-hidden": "true",
    });
    const fullIcon = cloneElement(Icon, {
      size,
      className: cn(ratingVariants[variant].full, Icon.props.className),
      "aria-hidden": "true",
    });
    return { emptyIcon, fullIcon };
  }, [Icon, size, variant]);

  const getRatingPoint = useCallback(
    (event: MouseEvent<HTMLLabelElement>) => {
      const { left, width } = event.currentTarget.getBoundingClientRect();
      if (width === 0 || !checkPrecision(precision)) return 0;
      const x = event.clientX - left;
      const fillRatio = x / width;
      const base = Math.ceil(point) - 1;
      return base + Math.ceil(fillRatio / precision) * precision;
    },
    [precision, point]
  );

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLLabelElement>) => {
      if (!isInteractive) return;
      onValueHover(getRatingPoint(event));
    },
    [isInteractive, onValueHover, getRatingPoint]
  );

  const handleClick = useCallback(
    (event: MouseEvent<HTMLLabelElement>) => {
      if (!isInteractive) return;
      const newPoint = getRatingPoint(event);
      console.log("newPoint", newPoint, value);
      onValueHover(0);
      onValueChange?.(newPoint === value ? 0 : newPoint);
    },
    [isInteractive, value, onValueChange, getRatingPoint]
  );

  useEffect(() => {
    if (!ref.current) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (value === point) {
      ref.current.focus();
    } else if (value === 0 && ref.current.parentElement?.parentElement) {
      ref.current.parentElement?.parentElement?.focus();
    }
  }, [value, point, ref]);

  return (
    <>
      <Comp
        ref={ref}
        htmlFor={`${ratingIconId}-${point}`}
        aria-label={`${point} Stars`}
        onClick={!readOnly ? handleClick : undefined}
        onMouseMove={!readOnly ? handleMouseMove : undefined}
        onMouseLeave={!readOnly ? onMouseLeave : undefined}
        className={cn(
          "[&_svg]:pointer-events-none",
          isPartialPoint &&
            "absolute top-0 left-0 overflow-hidden pointer-events-none",
          isInteractive && "cursor-pointer"
        )}
        style={{ width: partialPointWidth }}>
        {!isPartialPoint && !shouldShowFilled && icons.emptyIcon}
        {shouldShowFilled && icons.fullIcon}
      </Comp>
      {!readOnly && (
        <input
          type='radio'
          id={`${ratingIconId}-${point}`}
          name={name}
          value={point}
          className='sr-only'
          tabIndex={-1}
        />
      )}
    </>
  );
};
