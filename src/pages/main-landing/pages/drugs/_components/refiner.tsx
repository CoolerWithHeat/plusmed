/** @format */

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
	Form,
	FormField,
	FormItem,
	FormLabel,
	FormMessage
} from "@/components";
import { RefinerIcon } from "@/components/icons/actions/refiner-icon";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { drugsSchema, type IDrugsSchema } from "./schema";
import { SelectCountry } from "./country-selector";
import { SelectCompany } from "./company-selector";
import Sort from "./sort";

interface RefinerDrawerProps {
	isLoading: boolean;
}

export function RefinerDrawer({ isLoading }: RefinerDrawerProps) {
	const { queryParams, addQueryParams, clearQueryParams } = useQueryParamUtils();
	const { t } = useTranslation();

	const form = useForm<IDrugsSchema>({
		resolver: zodResolver(drugsSchema),
		defaultValues: {
			sort: (queryParams.sort as "1" | "2") || "1",
			producerCompany: queryParams.producerCompany,
			producerCountry: queryParams.producerCountry,
		},
	});

	useEffect(() => {
		form.reset({
			sort: (queryParams.sort as "1" | "2") || "1",
			producerCompany: queryParams.producerCompany,
			producerCountry: queryParams.producerCountry,
		});
	}, [queryParams, form]);

	const onClear = useCallback(() => {
		form.reset();
		clearQueryParams();
	}, [form]);

	function onApply(values: IDrugsSchema): void {
		const filteredValues = Object.entries(values).reduce(
			(acc, [key, value]) => {
				if (value) acc[key] = value;
				return acc;
			},
			{} as Record<string, string | number>,
		);

		addQueryParams(filteredValues);
		console.log(JSON.stringify(values));
	}

	return (
		<Sheet>
			<SheetTrigger disabled={isLoading} asChild>
				<Button
					variant="outline"
					disabled={isLoading}
					className="w-10 h-9 p-0 rounded-sm"
				>
					<RefinerIcon />
				</Button>
			</SheetTrigger>
			<SheetContent className="sm:w-500 p-0">
				<SheetHeader className="px-4 py-4">
					<SheetTitle>{t("common.filter.filterDrawerTitle")}</SheetTitle>
					<SheetDescription className="sr-only">
						Specialists refiner drawer
					</SheetDescription>
				</SheetHeader>
				<Form {...form}>
					<div className="relative grid flex-1 auto-rows-min gap-4 px-5 space-y-2">
						<div className="grid gap-3">
							<FormField
								control={form.control}
								name="sort"
								render={({ field }) => {
									return (
										<FormItem>
											<FormLabel htmlFor="sort" className="font-sans font-semibold">
												{t("landing-parts.medicine.sort")}
											</FormLabel>
											<Sort
												value={field.value as string}
												onValueChange={(selected) => {
													field.onChange(selected as string);
												}}
												defaultValue={field.value as string}
											/>
											<FormMessage />
										</FormItem>
									);
								}}
							/>
							{/* <span className="text-xs text-gray-500">Ishlab chiqargan davlatni tanglang</span> */}
						</div>
						<div className="grid gap-1">
							<FormField
								control={form.control}
								name="producerCountry"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="font-sans font-semibold">
											{t("landing-parts.medicine.country-selector")}
										</FormLabel>
										<SelectCountry
											value={field.value as string}
											onValueChange={(selected) => {
												field.onChange(selected as string);
											}}
											defaultValue={field.value as string}
										/>
										<FormMessage />
									</FormItem>
								)}
							/>
							<span className="text-xs text-gray-500">Ishlab chiqargan davlatni tanglang</span>
						</div>
						<div className="grid gap-3">
							<FormField
								control={form.control}
								name="producerCompany"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="font-sans font-semibold">
											{t("landing-parts.medicine.company-selector")}
										</FormLabel>
										<SelectCompany
											value={field.value as string}
											onValueChange={(selected) => {
												field.onChange(selected as string);
											}}
											defaultValue={field.value as string}
										/>
										<FormMessage />
									</FormItem>
								)}
							/>
							<span className="text-xs text-gray-500">Ishlab chiqargan tashkilotni tanglang</span>
						</div>
						<div className="w-full absolute top-auto bottom-0 py-3 space-y-2 px-5">
							<Button
								onClick={onClear}
								variant="outline"
								size="xl"
								className="w-full text-primary font-semibold !bg-[hsla(350,89%,48%,0.1)] hover:text-primary"
							>
								{t("common.filter.clearAll")}
							</Button>
							<Button
								size="xl"
								onClick={form.handleSubmit(onApply)}
								className="w-full text-white bg-primary font-semibold"
							>
								{t("common.filter.apply")}
							</Button>
						</div>
					</div>
				</Form>
			</SheetContent>
		</Sheet>
	);
}
