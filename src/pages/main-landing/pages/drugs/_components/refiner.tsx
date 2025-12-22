/** @format */

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
	Form,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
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
import { SelectCompany } from "./company-selector";
import { SelectCountry } from "./country-selector";
import { drugsSchema, type IDrugsSchema } from "./schema";
import Sort from "./sort";
import { Badge } from "@/components/ui/badge";

interface RefinerDrawerProps {
	isLoading: boolean;
}

export function RefinerDrawer({ isLoading }: RefinerDrawerProps) {
	const { queryParams, addQueryParams, clearQueryParams } = useQueryParamUtils();
	const { t } = useTranslation();

	const [activeQuery, setActiveQuery] = useState(1)

	const form = useForm<IDrugsSchema>({
		resolver: zodResolver(drugsSchema),
		defaultValues: {
			sort: (queryParams.sort as "1" | "2") || "1",
			producerCompany: undefined,
			producerCountry: undefined,
		},
	});

	useEffect(() => {
		form.reset({
			sort: (queryParams.sort as "1" | "2") || "1",
			producerCompany: queryParams.producerCompany || "",
			producerCountry: queryParams.producerCountry || "",
		});

		setActiveQuery(Object.keys(queryParams).length)
	}, [queryParams, form]);

	const onClear = useCallback(() => {
		form.reset({
			sort: "1",
			producerCompany: undefined,
			producerCountry: undefined,
		});
		clearQueryParams();
	}, [form, clearQueryParams]);

	// Watch all form values to determine if filters are applied
	const watchedValues = form.watch();
	
	// Check if any filter has a non-default value
	const isFilterEmpty = 
		watchedValues.sort === "1" &&
		!watchedValues.producerCompany &&
		!watchedValues.producerCountry;

	function onApply(values: IDrugsSchema): void {
		const filteredValues = Object.entries(values).reduce(
			(acc, [key, value]) => {
				if (value) acc[key] = value;
				return acc;
			},
			{} as Record<string, string | number>,
		);

		addQueryParams(filteredValues);
	}

	return (
		<Sheet>
			<SheetTrigger disabled={isLoading} asChild>
				<Button
					variant="outline"
					disabled={isLoading}
					className="relative w-10 h-9 p-0 rounded-sm"
				>
					<RefinerIcon />
					{
						activeQuery ? <Badge className="absolute -top-2 -right-2 w-[17.5px] h-[17.5px] rounded-full flex items-center justify-center font-montserrat">{activeQuery}</Badge> : null
					}
				</Button>
			</SheetTrigger>
			<SheetContent className="sm:w-500 p-0">
				<SheetHeader className="px-4 py-4">
					<SheetTitle>{t("common.filter.filterDrawerTitle")}</SheetTitle>
					<SheetDescription className="sr-only">
						{t("pages.drugs.refiner.description")}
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
												{t("landing-parts.medicine.sort.title")}
											</FormLabel>
											<Sort
												value={field.value as "1" | "2"}
												onValueChange={(selected) => {
													field.onChange(selected as "1" | "2");
												}}
											/>
											<FormMessage />
										</FormItem>
									);
								}}
							/>
						</div>
						<div className="grid gap-1">
							<FormField
								control={form.control}
								name="producerCountry"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="font-sans font-semibold">
											{t("landing-parts.medicine.producerCountry.country-selector")}
										</FormLabel>
										<SelectCountry
											value={field.value as string}
											onValueChange={(selected) => {
												field.onChange(selected as string);
											}}
										/>
										<FormMessage />
									</FormItem>
								)}
							/>
							<span className="text-xs text-gray-500">
								{t("landing-parts.medicine.producerCountry.selectCountry")}
							</span>
						</div>
						<div className="grid gap-3">
							<FormField
								control={form.control}
								name="producerCompany"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="font-sans font-semibold">
											{t("landing-parts.medicine.producerCompany.company-selector")}
										</FormLabel>
										<SelectCompany
											value={field.value as string}
											onValueChange={(selected) => {
												field.onChange(selected as string);
											}}
										/>
										<FormMessage />
									</FormItem>
								)}
							/>
							<span className="text-xs text-gray-500">
								{t("landing-parts.medicine.producerCompany.selector-company")}
							</span>
						</div>
						<div className="w-full absolute top-auto bottom-0 py-3 space-y-2 px-5">
							<Button
								onClick={onClear}
								variant="outline"
								size="xl"
								disabled={isFilterEmpty}
								className="w-full text-primary font-semibold !bg-[hsla(350,89%,48%,0.1)] hover:text-primary disabled:opacity-50 disabled:cursor-not-allowed"
							>
								{t("common.filter.clearAll")}
							</Button>
							<Button
								size="xl"
								onClick={form.handleSubmit(onApply)}
								disabled={isFilterEmpty}
								className="w-full text-white bg-primary font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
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
