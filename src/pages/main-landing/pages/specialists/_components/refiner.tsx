/** @format */

import { zodResolver } from "@hookform/resolvers/zod";
import { CaretSortIcon } from "@radix-ui/react-icons";
import { ArrowDownAZ, ArrowUpAZ, Star } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import filterSvg from "@/assets/filter.svg";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormMessage,
	RadioGroup,
	RadioGroupItem,
	Rating,
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { Label } from "@/components/ui/label";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import type { ISpecialistsSchema } from "./scheme";
import { specialistsSchema } from "./scheme";
import { SelectProfession } from "./select-profesion";

export function RefinerDrawer() {
	const { queryParams, addQueryParams, clearQueryParams } = useQueryParamUtils();
	const { t } = useTranslation();

	const form = useForm<ISpecialistsSchema>({
		resolver: zodResolver(specialistsSchema),
		defaultValues: {
			profession: queryParams.profession || "",
			experience: queryParams.experience || "",
			priceFrom: queryParams.priceFrom || "",
			priceTo: queryParams.priceTo || "",
			consultation: queryParams.consultation || "offline",
			rating: queryParams.rating ? Number(queryParams.rating) : 0,
		},
	});

	useEffect(() => {
		form.reset({
			profession: queryParams.profession || "",
			experience: queryParams.experience || "",
			priceFrom: queryParams.priceFrom || "",
			priceTo: queryParams.priceTo || "",
			consultation: queryParams.consultation || "offline",
			rating: queryParams.rating ? Number(queryParams.rating) : 0,
		});
	}, [queryParams, form]);

	function onApply(values: ISpecialistsSchema): void {
		const filteredValues = Object.entries(values).reduce(
			(acc, [key, value]) => {
				if (value !== "" && value !== 0) {
					if (value instanceof Date) {
						acc[key] = value.toISOString();
					} else {
						acc[key] = value;
					}
				}

				return acc;
			},
			{} as Record<string, string | number>,
		);

		addQueryParams(filteredValues);
		console.log(JSON.stringify(values));
	}

	function onClear() {
		form.reset();
		clearQueryParams();
	}

	return (
		<div>
			<Sheet>
				<SheetTrigger asChild>
					<Button variant="outline" className="w-10 h-9 p-0 rounded-sm">
						<img src={filterSvg} alt="filterSvg" />
					</Button>
				</SheetTrigger>
				<SheetContent>
					<SheetHeader>
						<SheetTitle>Filterlar</SheetTitle>
						<SheetDescription className="sr-only">
							Specialists refiner drawer
						</SheetDescription>
					</SheetHeader>
					<Form {...form}>
						<div className="grid flex-1 auto-rows-min gap-3 px-4">
							<div className="grid gap-3">
								<Label htmlFor="select-profession">
									{t("landing-parts.specialists.profession-selector")}
								</Label>
								<FormField
									control={form.control}
									name="profession"
									render={({ field }) => (
										<FormItem>
											<SelectProfession
												value={field.value as string}
												onValueChange={(selected) => {
													field.onChange(selected as string);
													addQueryParams({ profession: selected });
												}}
												defaultValue={field.value as string}
											/>
											<FormMessage />
										</FormItem>
									)}
								/>

								<Select value="asc">
									<SelectTrigger className="w-16">
										<SelectValue>
											<CaretSortIcon />
										</SelectValue>
									</SelectTrigger>
									<SelectContent align="end">
										<SelectItem value="asc">
											<div className="flex items-center gap-4">
												<ArrowUpAZ size={16} />
												<span>Ascending</span>
											</div>
										</SelectItem>
										<SelectItem value="desc">
											<div className="flex items-center gap-4">
												<ArrowDownAZ size={16} />
												<span>Descending</span>
											</div>
										</SelectItem>
									</SelectContent>
								</Select>

								<FormField
									name="date"
									control={form.control}
									render={({ field }) => {
										return (
											<DatePicker
												selected={field.value}
												onSelect={(selected) => field.onChange(selected)}
											/>
										);
									}}
								/>
							</div>
							<div className="grid gap-3">
								<Label htmlFor="select-experience">Tajriba</Label>
								<FormField
									control={form.control}
									name="experience"
									render={({ field }) => (
										<FormItem>
											<Select onValueChange={field.onChange} value={field.value}>
												<FormControl>
													<SelectTrigger
														className="w-full py-5 rounded-sm bg-input "
														id="select-experience"
													>
														<SelectValue placeholder="Tajriba tanlang" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectGroup>
														<SelectItem value="3">3 yil</SelectItem>
														<SelectItem value="5">5 yil</SelectItem>
														<SelectItem value="10">10 yil</SelectItem>
													</SelectGroup>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>
							<div className="flex flex-col gap-3 py-2">
								<Label htmlFor="select-sum">Konsultatsiya Narxi (1daqiqa/UZS)</Label>
								<div className="flex gap-3">
									<FormField
										control={form.control}
										name="priceFrom"
										render={({ field }) => (
											<FormItem className="w-1/2">
												<Select onValueChange={field.onChange} value={field.value}>
													<FormControl>
														<SelectTrigger className="w-full py-5 rounded-sm bg-input ">
															<SelectValue placeholder="0.00 UZS" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectGroup>
															<SelectItem value="50,000">50,000 UZS</SelectItem>
															<SelectItem value="100,000">100,000 UZS</SelectItem>
															<SelectItem value="150,000">150,000 UZS</SelectItem>
														</SelectGroup>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="priceTo"
										render={({ field }) => (
											<FormItem className="w-1/2">
												<Select onValueChange={field.onChange} value={field.value}>
													<FormControl>
														<SelectTrigger className="w-full py-5 rounded-sm bg-input ">
															<SelectValue placeholder="0.00 UZS" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectGroup>
															<SelectItem value="500,000">500,000 UZS</SelectItem>
															<SelectItem value="1,000,000">1,000,000 UZS</SelectItem>
															<SelectItem value="1,500,000">1,500,000 UZS</SelectItem>
														</SelectGroup>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</div>
							<div className="grid gap-3 p-2">
								<Label htmlFor="radio">Konsultatsiya turi</Label>
								<FormField
									control={form.control}
									name="consultation"
									render={({ field }) => (
										<FormItem>
											<FormControl>
												<RadioGroup
													onValueChange={field.onChange}
													value={field.value}
													id="radio"
												>
													<div className="flex items-center gap-3">
														<RadioGroupItem value="offline" id="r1" />
														<Label htmlFor="r1">Offline</Label>
													</div>
													<div className="flex items-center gap-3">
														<RadioGroupItem value="online" id="r2" />
														<Label htmlFor="r2">Online</Label>
													</div>
												</RadioGroup>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>
							<div className="grid gap-2">
								<Label htmlFor="sheet-demo-username">Doctor reytingi</Label>
								<FormField
									control={form.control}
									name="rating"
									render={({ field }) => (
										<FormItem className="">
											<FormControl>
												<Rating
													value={field.value ?? 0}
													onValueChange={field.onChange}
													Icon={<Star className="px-0.5 w-[30px] h-[30px] text-primary" />}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
								<div className="py-5">
									<Button
										onClick={onClear}
										className="w-full text-primary bg-primary/20 hover:bg-primary/30"
									>
										Barchasini tozalash
									</Button>
									<Button
										onClick={form.handleSubmit(onApply)}
										className="w-full  text-white bg-primary "
									>
										Qo'llash
									</Button>
								</div>
							</div>
						</div>
					</Form>
				</SheetContent>
			</Sheet>
		</div>
	);
}
