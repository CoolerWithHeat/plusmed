import { CalendarIcon } from "lucide-react";
import { forwardRef, useMemo } from "react";
import type { Matcher } from "react-day-picker";
import { useTranslation } from "react-i18next";
import { useLocale } from "@/hooks/use-locale";
import { cn } from "@/lib/utils";
import { formatDateLocal, isValidDate } from "@/utils/date-format";
import { Button } from "../button";
import { Calendar } from "../calendar";
import {
	type Alignment,
	Popover,
	PopoverContent,
	PopoverTrigger,
	type Side,
} from "../popover";

export type Props = {
	popoverPlacement?: Side;
	inputClassName?: string;
	selected: Date | null | undefined;
	className?: string;
	placeholderText?: string;
	calendarDisabled?: Matcher | Matcher[] | undefined;
	align?: Alignment;
	onSelect: (date: Date | undefined) => void;
	disabled?: boolean;
	inputId?: string;
	removeFromQuery?: (date: Date) => void;
};

const DatePicker = forwardRef<HTMLDivElement, Props>((props, ref) => {
	const { t } = useTranslation();
	const {
		selected,
		onSelect,
		className,
		popoverPlacement = "bottom",
		disabled = false,
		inputClassName,
		placeholderText = t("Sanani belgilang"),
		calendarDisabled,
		inputId,
		removeFromQuery,
	} = props;

	const { currentLocale } = useLocale();

	const formattedDate = useMemo(() => {
		return formatDateLocal(selected!);
	}, [selected]);

	function handleClear() {
		if (removeFromQuery && selected) {
			removeFromQuery(selected);
		}
		onSelect(undefined);
	}

	return (
		<div ref={ref}>
			<Popover modal>
				<PopoverTrigger type="button" className={cn("w-full min-w-52", className)}>
					<Button
						variant="outline"
						className={cn(
							"flex h-10 w-full min-w-52 items-center justify-between text-left font-normal shadow-sm gap-2",
							!selected || !isValidDate(selected) ? "text-muted-foreground" : "",
							inputClassName,
						)}
						type="button"
						disabled={disabled}
					>
						<div className="flex items-center justify-start gap-2">
							{formattedDate || <span>{placeholderText}</span>}
						</div>
						<CalendarIcon className="h-4 w-4" />
					</Button>
				</PopoverTrigger>
				<PopoverContent align="start" side={popoverPlacement}>
					<Calendar
						mode="single"
						className={className}
						locale={currentLocale}
						selected={isValidDate(selected) ? selected : undefined}
						required={false}
						onSelect={onSelect}
						disabled={calendarDisabled}
						id={inputId}
					/>

					<div className="flex justify-end mt-2">
						<Button
							onClick={handleClear}
							variant="outline"
							disabled={disabled || !selected}
							size="sm"
						>
							{t("Tozalash")}
						</Button>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
});

DatePicker.displayName = "DatePicker";

export { DatePicker };
