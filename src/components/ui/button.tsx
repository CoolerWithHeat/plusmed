import { Slot } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import { forwardRef } from "react";
import { useTranslation } from "react-i18next";
import { buttonVariants } from "@/lib/helpers/button-variants";
import { cn } from "@/lib/utils";

interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
	isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			variant,
			size,
			asChild = false,
			isLoading = false,
			...props
		}: ButtonProps,
		ref,
	) => {
		const Comp = asChild ? Slot : "button";
		const { t } = useTranslation();

		return (
			<Comp
				data-slot="button"
				className={cn(buttonVariants({ variant, size }), className)}
				ref={ref}
				{...props}
				disabled={isLoading || props.disabled}
			>
				{isLoading ? <span>{t("common.loading")}</span> : props.children}
			</Comp>
		);
	},
);

Button.displayName = "Button";
