import { Slot } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import { inputVariants } from "@/lib/helpers/input-variants";
import { cn } from "@/lib/utils";

export interface InputProps
	extends React.InputHTMLAttributes<HTMLInputElement>,
		VariantProps<typeof inputVariants> {
	asChild?: boolean;
}

const  Input = React.forwardRef<HTMLInputElement, InputProps>(
	(
		{ className, type = "text", asChild = false, variant = "default", ...props },
		ref,
	) => {
		const Comp = asChild ? Slot : "input";

		return (
			<Comp
				ref={ref}
				className={cn(inputVariants({ variant }), className)}
				type={type}
				data-slot="input"
				{...props}
			/>
		);
	},
);

Input.displayName = "Input";

export { Input };
