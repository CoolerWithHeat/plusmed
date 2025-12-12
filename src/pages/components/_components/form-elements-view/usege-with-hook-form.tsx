/** @format */

import type { InputHTMLAttributes } from "react";
import { useFormContext } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
	Input,
} from "@/components";
import { cn } from "@/lib/utils";

type InputWithFormProps<K> = {
	name: keyof K & string;
	title?: string;
	className?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function InputWithForm<K>({
	title,
	name,
	className,
	...props
}: InputWithFormProps<K>) {
	const form = useFormContext();

	return (
		<FormField
			control={form.control}
			name={name}
			render={({ field }) => (
				<FormItem>
					{title && (
						<FormLabel htmlFor={`${name}-${title}`} className="text-sm md:text-base">
							{title}
						</FormLabel>
					)}
					<FormControl>
						<Input
							id={`${name}-${title}`}
							{...field}
							{...props}
							className={cn(
								"aria-invalid:border-destructive aria-invalid:ring-destructive",
								className,
							)}
						/>
					</FormControl>
					<FormMessage className="text-xs md:text-sm" />
				</FormItem>
			)}
		/>
	);
}
