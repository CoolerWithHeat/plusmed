import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";

export const getItems = (t: (key: string) => string) =>
	[
		{
			id: "recents",
			label: t("dashboard.linkedDevices.displayForm.items.recents"),
		},
		{
			id: "home",
			label: t("dashboard.linkedDevices.displayForm.items.home"),
		},
		{
			id: "applications",
			label: t("dashboard.linkedDevices.displayForm.items.applications"),
		},
		{
			id: "desktop",
			label: t("dashboard.linkedDevices.displayForm.items.desktop"),
		},
		{
			id: "downloads",
			label: t("dashboard.linkedDevices.displayForm.items.downloads"),
		},
		{
			id: "documents",
			label: t("dashboard.linkedDevices.displayForm.items.documents"),
		},
	] as const;

const displayFormSchema = z.object({
	items: z.array(z.string()).refine((value) => value.some((item) => item), {
		message: "You have to select at least one item.",
	}),
});

type DisplayFormValues = z.infer<typeof displayFormSchema>;

const defaultValues: Partial<DisplayFormValues> = {
	items: ["recents", "home"],
};

export function DisplayForm() {
	const { t } = useTranslation();
	const items = getItems(t);
	const form = useForm<DisplayFormValues>({
		resolver: zodResolver(displayFormSchema),
		defaultValues,
	});

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit((data) => console.log(data))}
				className="space-y-8"
			>
				<FormField
					control={form.control}
					name="items"
					render={() => (
						<FormItem>
							<div className="mb-4">
								<FormLabel className="text-base">
									{t("dashboard.linkedDevices.displayForm.sidebar")}
								</FormLabel>
								<FormDescription>
									{t("dashboard.linkedDevices.displayForm.description")}
								</FormDescription>
							</div>
							{items.map((item) => (
								<FormField
									key={item.id}
									control={form.control}
									name="items"
									render={({ field }) => {
										return (
											<FormItem key={item.id} className="flex flex-row items-start">
												<FormControl>
													<Checkbox
														checked={field.value?.includes(item.id)}
														onCheckedChange={(checked) => {
															return checked
																? field.onChange([...field.value, item.id])
																: field.onChange(
																		field.value?.filter((value) => value !== item.id),
																	);
														}}
													/>
												</FormControl>
												<FormLabel className="font-normal">{item.label}</FormLabel>
											</FormItem>
										);
									}}
								/>
							))}
							<FormMessage />
						</FormItem>
					)}
				/>
				<Button type="submit">
					{t("dashboard.linkedDevices.displayForm.updateButton")}
				</Button>
			</form>
		</Form>
	);
}
