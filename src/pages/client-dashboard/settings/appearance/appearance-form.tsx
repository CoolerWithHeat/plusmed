import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { fonts } from "@/config/fonts";
import { buttonVariants } from "@/lib/helpers/button-variants";
import { cn } from "@/lib/utils";
import { useFont } from "@/providers/font-provider";
import { useTheme } from "@/providers/theme-provider";

const appearanceFormSchema = z.object({
	theme: z.enum(["light", "dark"]),
	font: z.enum(fonts),
});

type AppearanceFormValues = z.infer<typeof appearanceFormSchema>;

export function AppearanceForm() {
	const { t } = useTranslation();
	const { font, setFont } = useFont();
	const { theme, setTheme } = useTheme();

	// This can come from your database or API.
	const defaultValues: Partial<AppearanceFormValues> = {
		theme: theme as "light" | "dark",
		font,
	};

	const form = useForm<AppearanceFormValues>({
		resolver: zodResolver(appearanceFormSchema),
		defaultValues,
	});

	function onSubmit(data: AppearanceFormValues) {
		if (data.font !== font) setFont(data.font);
		if (data.theme !== theme) setTheme(data.theme);

		console.log(data);
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
				<FormField
					control={form.control}
					name="font"
					render={({ field }) => (
						<FormItem>
							<FormLabel>
								{t("dashboard.linkedDevices.appearance.font.label")}
							</FormLabel>
							<div className="relative w-max">
								<FormControl>
									<select
										className={cn(
											buttonVariants({ variant: "outline" }),
											"w-[200px] appearance-none font-normal capitalize",
											"dark:bg-background dark:hover:bg-background",
										)}
										{...field}
									>
										{fonts.map((font) => (
											<option key={font} value={font}>
												{font}
											</option>
										))}
									</select>
								</FormControl>
								<ChevronDownIcon className="absolute end-3 top-2.5 h-4 w-4 opacity-50" />
							</div>
							<FormDescription className="font-manrope">
								{t("dashboard.linkedDevices.appearance.font.description")}
							</FormDescription>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="theme"
					render={({ field }) => (
						<FormItem>
							<FormLabel>
								{t("dashboard.linkedDevices.appearance.theme.label")}
							</FormLabel>
							<FormDescription>
								{t("dashboard.linkedDevices.appearance.theme.description")}
							</FormDescription>
							<FormMessage />
							<RadioGroup
								onValueChange={field.onChange}
								defaultValue={field.value}
								className="grid max-w-md grid-cols-2 gap-12 pt-2"
							>
								<FormItem>
									<FormLabel className="[&:has([data-state=checked])>div]:border-primary">
										<FormControl>
											<RadioGroupItem value="light" className="sr-only" />
										</FormControl>
										<div className="items-center rounded-md border-2 border-muted p-1 hover:border-accent">
											<div className="space-y-2 rounded-sm bg-[#ecedef] p-2">
												<div className="space-y-2 rounded-md bg-background p-2 shadow-xs">
													<div className="h-2 w-[80px] rounded-lg bg-[#ecedef]" />
													<div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
												</div>
												<div className="flex items-center space-x-2 rounded-md bg-background p-2 shadow-xs">
													<div className="h-4 w-4 rounded-full bg-[#ecedef]" />
													<div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
												</div>
												<div className="flex items-center space-x-2 rounded-md bg-background p-2 shadow-xs">
													<div className="h-4 w-4 rounded-full bg-[#ecedef]" />
													<div className="h-2 w-[100px] rounded-lg bg-[#ecedef]" />
												</div>
											</div>
										</div>
										<span className="block w-full p-2 text-center font-normal">
											{t("dashboard.linkedDevices.appearance.theme.light")}
										</span>
									</FormLabel>
								</FormItem>
								<FormItem>
									<FormLabel className="[&:has([data-state=checked])>div]:border-primary">
										<FormControl>
											<RadioGroupItem value="dark" className="sr-only" />
										</FormControl>
										<div className="items-center rounded-md border-2 border-muted bg-popover p-1 hover:bg-accent hover:text-accent-foreground">
											<div className="space-y-2 rounded-sm bg-slate-950 p-2">
												<div className="space-y-2 rounded-md bg-slate-800 p-2 shadow-xs">
													<div className="h-2 w-[80px] rounded-lg bg-slate-400" />
													<div className="h-2 w-[100px] rounded-lg bg-slate-400" />
												</div>
												<div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-xs">
													<div className="h-4 w-4 rounded-full bg-slate-400" />
													<div className="h-2 w-[100px] rounded-lg bg-slate-400" />
												</div>
												<div className="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-xs">
													<div className="h-4 w-4 rounded-full bg-slate-400" />
													<div className="h-2 w-[100px] rounded-lg bg-slate-400" />
												</div>
											</div>
										</div>
										<span className="block w-full p-2 text-center font-normal">
											{t("dashboard.linkedDevices.appearance.theme.dark")}
										</span>
									</FormLabel>
								</FormItem>
							</RadioGroup>
						</FormItem>
					)}
				/>

				<Button type="submit">
					{t("dashboard.linkedDevices.appearance.submit")}
				</Button>
			</form>
		</Form>
	);
}
