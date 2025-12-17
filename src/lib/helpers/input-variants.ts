import { cva } from "class-variance-authority";

export const inputVariants = cva(
	"file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground h-10 border border-input w-full min-w-0 rounded-md px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm aria-invalid:border-destructive",
	{
		variants: {
			variant: {
				default: "bg-background",
				secondary: "bg-secondary",
				filled: "bg-input",
			},
		},
		defaultVariants: { variant: "default" },
	},
);
