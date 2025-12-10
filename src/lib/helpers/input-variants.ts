// lib/helpers/input-variants.ts
import { cva } from "class-variance-authority";

export const inputVariants = cva(
	"file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border border-[hsl(var(--brand-blue))] w-full min-w-0 rounded-md bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-[hsl(var(--brand-blue))] focus-visible:ring-[hsl(var(--brand-blue)/0.35)] focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
	{
		variants: {
			variant: {
				default: "",
				underline:
					"rounded-none border-0 border-b border-[hsl(var(--brand-blue))] px-0 shadow-none focus-visible:ring-0 focus-visible:border-[hsl(var(--brand-blue))]",
				filled:
					"bg-[hsl(var(--brand-blue)/0.08)] dark:bg-[hsl(var(--brand-blue)/0.12)] border-[hsl(var(--brand-blue))] focus-visible:border-[hsl(var(--brand-blue))] focus-visible:ring-[hsl(var(--brand-blue)/0.35)]",
			},
		},

		defaultVariants: {
			variant: "default",
		},
	},
);
