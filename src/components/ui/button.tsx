import { buttonVariants } from "@/lib/helpers/button-variants";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import { forwardRef } from "react";
import { useTranslation } from "react-i18next";

interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
	isLoading?: boolean;
	isComingSoon?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			variant,
			size,
			asChild = false,
			isLoading = false,
			isComingSoon = false,
			children,
			onClick,
			disabled,
			...props
		}: ButtonProps,
		ref,
	) => {
		const Comp = asChild ? Slot : "button";
		const { t } = useTranslation();

		const isDisabled = isLoading || disabled || isComingSoon;

		const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
			if (isComingSoon || isLoading || disabled) {
				e.preventDefault();
				e.stopPropagation();
				return;
			}
			onClick?.(e);
		};

		return (
				<Comp
					data-slot="button"
					data-coming-soon={isComingSoon}
					className={cn(
						buttonVariants({ variant, size }),
						isComingSoon && "opacity-80",
						className
					)}
					ref={ref}
					onClick={handleClick}
					disabled={isDisabled}
					{...props}
				>
					{isLoading ? <span>{t("common.loading")}</span> : children}
				</Comp>
		);
	},
);

Button.displayName = "Button";