import en from "react-phone-number-input/locale/en.json";
import ru from "react-phone-number-input/locale/ru.json";

import { type VariantProps, cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import * as React from "react";
import { useTranslation } from "react-i18next";
import * as RPNInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import { cn } from "../../lib/utils";
import { Command, CommandGroup, CommandItem, CommandList } from "./command";
import { Input } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Button } from "./button";

const phoneInputVariants = cva(
	"flex items-center h-10 rounded-xl text-sm font-normal w-full",
	{
		variants: {
			variant: {
				default: "bg-background disabled:bg-accent",
				outline:
					"bg-background border border-accent focus-visible:border-accent/50 dark:bg-background dark:border-input dark:hover:bg-background/50",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	},
);

type PhoneVariantProps = VariantProps<typeof phoneInputVariants>;

type PhoneInputProps = Omit<
	React.ComponentProps<"input">,
	"onChange" | "value" | "ref"
> &
	Omit<RPNInput.Props<typeof RPNInput.default>, "onChange"> & {
		onChange?: (value: string) => void;
		containerClassName?: string;
		variant?: PhoneVariantProps["variant"];
	};

const PhoneInput: React.ForwardRefExoticComponent<PhoneInputProps> =
	React.forwardRef<React.ElementRef<typeof RPNInput.default>, PhoneInputProps>(
		(
			{
				className,
				onChange,
				containerClassName,
				defaultCountry = "UZ",
				variant,
				...props
			},
			ref,
		) => {
			const { i18n } = useTranslation();

			const [activeSeparator, setActiveSeparator] = React.useState<boolean>(false);
			const locale = React.useMemo(
				() => (i18n.language === "ru" ? ru : en),
				[i18n.language],
			);

			return (
				<RPNInput.default
					ref={ref}
					defaultCountry={defaultCountry}
					limitMaxLength
					className={cn(phoneInputVariants({ variant }), containerClassName)}
					flagComponent={FlagComponent}
					labels={locale}
					addInternationalOption={false}
					focusInputOnCountrySelection
					onFocus={() => setActiveSeparator(true)}
					onBlur={() => setActiveSeparator(false)}
					countrySelectComponent={CountrySelect}
					inputComponent={InputComponent}
					numberInputProps={{
						className: cn(
							phoneInputVariants({ variant }),
							"rounded-s-none rounded-e-lg w-full",
							className,
						),
						activeSeparator,
					}}
					initialValueFormat="national"
					countrySelectProps={{
						className: cn(
							phoneInputVariants({ variant }),
							"flex gap-x-2 border-ac items-center h-10 rounded-e-none rounded-s-lg border-r-0 px-3 focus:z-10 disabled:opacity-50 disabled:cursor-not-allowed",
						),
					}}
					onChange={(value) => onChange?.(value as string)}
					{...props}
				/>
			);
		},
	);
PhoneInput.displayName = "PhoneInput";

const InputComponent = React.forwardRef<
	HTMLInputElement,
	React.ComponentProps<"input"> & {
		activeSeparator: boolean;
		size?: "sm" | "md" | "lg";
	}
>(({ className, activeSeparator, size = "md", ...props }, ref) => {
	return (
		<div className={cn("flex items-center gap-1 w-full")}>
			<Input className={className} ref={ref} {...props} />
		</div>
	);
});

type CountryEntry = { label: string; value: RPNInput.Country | undefined };

type CountrySelectProps = {
	disabled?: boolean;
	value: RPNInput.Country;
	options: CountryEntry[];
	className?: string;
	onChange: (country: RPNInput.Country) => void;
};

const CountrySelect = ({
	disabled,
	value: selectedCountry,
	options: countryList,
	onChange,
	className,
}: CountrySelectProps) => {
	return (
		<Popover modal={true}>
			<PopoverTrigger asChild>
				<Button
					variant="outline"
					type="button"
					className={cn(
						"flex justify-between border border-accent max-w-20 gap-1 rounded-none rounded-l-sm hover:bg-background focus:ring-1",
						className,
					)}
					disabled={disabled}
				>
					{selectedCountry && (
						<span className="text-sm text-pale-green-1000">
							{`+${RPNInput.getCountryCallingCode(selectedCountry)}`}
						</span>
					)}
					<ChevronDown className="-mr-1 size-4" />
				</Button>
			</PopoverTrigger>
			<PopoverContent side="bottom" align="start" className="w-52 p-0 shadow-xl">
				<Command>
					<CommandList>
						<div className="h-72 overflow-y-auto no-scrollbar">
							<CommandGroup>
								{countryList.map(({ value, label }) =>
									value ? (
										<CountrySelectOption
											key={value}
											country={value}
											countryName={label}
											onChange={onChange}
										/>
									) : null,
								)}
							</CommandGroup>
						</div>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
};

interface CountrySelectOptionProps extends RPNInput.FlagProps {
	onChange: (country: RPNInput.Country) => void;
}

const CountrySelectOption = ({
	country,
	countryName,
	onChange,
}: CountrySelectOptionProps) => {
	return (
		<CommandItem
			className="data-[selected='true']:bg-accent py-2 cursor-pointer justify-between gap-2"
			onSelect={() => onChange(country)}
		>
			<div className="flex gap-x-3">
				<FlagComponent country={country} countryName={countryName} />
				<span className="text-sm text-pale-green-1000">{`+${RPNInput.getCountryCallingCode(
					country,
				)}`}</span>
			</div>
			<abbr
				title={countryName}
				className="text-sm text-pale-green-1000 font-normal truncate no-underline"
			>
				{countryName}
			</abbr>
		</CommandItem>
	);
};

interface FlagComponentProps extends RPNInput.FlagProps {
	className?: string;
}

const FlagComponent = ({
	country,
	countryName,
	className,
}: FlagComponentProps) => {
	const Flag = flags[country];

	return (
		<span
			className={cn(
				"flex h-4 w-4 overflow-hidden mt-0.5 [&_svg]:size-full",
				className,
			)}
		>
			{Flag && <Flag title={countryName} />}
		</span>
	);
};

export { FlagComponent, PhoneInput };
