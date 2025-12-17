/** @format */

import { zodResolver } from "@hookform/resolvers/zod";
import {
	DollarSign,
	Star,
	StarHalfIcon,
	StarIcon,
	UserStarIcon,
} from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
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
import { RefinerIcon } from "@/components/icons/actions/refiner-icon";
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


interface RefinerDrawerProps {
	isLoading: boolean;
}

export function RefinerDrawer({ isLoading }: RefinerDrawerProps) {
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
			date: queryParams?.date ? new Date(queryParams?.date) : new Date(),
			sort: (queryParams?.sort as ISpecialistsSchema["sort"]) || "1",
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
			date: queryParams?.date ? new Date(queryParams?.date) : new Date(),
			sort: (queryParams?.sort as ISpecialistsSchema["sort"]) || "1",
		});
	}, [queryParams, form]);

	const EXPERIENCE_OPTIONS = [
		{ label: "Har qanday tajriba", value: "0" },
		{ label: `1 + ${t("common.yil")}`, value: "1" },
		{ label: `3 + ${t("common.yil")}`, value: "3" },
		{ label: `5 + ${t("common.yil")}`, value: "5" },
		{ label: `10 + ${t("common.yil")}`, value: "10" },
		{ label: `15 + ${t("common.yil")}`, value: "15" },
	] as const;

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
		<Sheet>
			<SheetTrigger disabled={isLoading} asChild >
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
					<div className="grid flex-1 auto-rows-min gap-4 px-5">
						<div className="grid gap-3">
							<FormField
								control={form.control}
								name="profession"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="font-sans font-semibold">
											{t("landing-parts.specialists.profession-selector")}
										</FormLabel>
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

							<div className="flex items-center gap-2 w-full">
								<FormField
									control={form.control}
									name="sort"
									render={({ field }) => {
										return (
											<Select
												value={field.value}
												defaultValue={field.value}
												onValueChange={field.onChange}
											>
												<SelectTrigger className="w-full py-2 rounded-sm">
													<SelectValue placeholder="Sort" />
												</SelectTrigger>
												<SelectContent align="end">
													<SelectItem value="1">
														<div className="flex items-center gap-4">
															<StarIcon size={16} />
															<span>{t("common.filter.byRating")}</span>
														</div>
													</SelectItem>
													<SelectItem value="2">
														<div className="flex items-center gap-4">
															<DollarSign size={16} />
															<span>{t("common.filter.byPrice")}</span>
														</div>
													</SelectItem>
													<SelectItem value="3">
														<div className="flex items-center gap-4">
															<UserStarIcon size={16} />
															<span>{t("common.filter.byExperience")}</span>
														</div>
													</SelectItem>
													<SelectItem value="4">
														<div className="flex items-center gap-4">
															<StarHalfIcon size={16} />
															<span>{t("common.filter.byReview")}</span>
														</div>
													</SelectItem>
												</SelectContent>
											</Select>
										);
									}}
								/>

								<FormField
									name="date"
									control={form.control}
									render={({ field }) => {
										return (
											<DatePicker
												variant="secondary"
												selected={field.value}
												onSelect={(selected) => field.onChange(selected)}
											/>
										);
									}}
								/>
							</div>
						</div>
						<div className="grid gap-4">
							<FormField control={form.control} name="experience" render={({ field }) => (
									<FormItem>
										<FormLabel className="font-semibold font-sans">{t("common.filter.byExperience")}</FormLabel>
										<Select onValueChange={field.onChange} value={field.value}>
											<FormControl>
												<SelectTrigger
													className="w-full py-2 rounded-sm"
													id="select-experience"
												>
													<SelectValue placeholder={t("common.filter.selectExperience")}/>
												</SelectTrigger>
											</FormControl>
											<SelectContent>
												<SelectGroup>
													{EXPERIENCE_OPTIONS?.map((experience) => (
														<SelectItem key={experience.value} value={experience.value}>
															{experience.label}
														</SelectItem>
													))}
												</SelectGroup>
											</SelectContent>
										</Select>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<div className="flex flex-col gap-3 py-1">
							<Label htmlFor="select-sum" className=" font-semibold">
								{t("common.filter.consultationPrice")}
							</Label>
							<div className="flex gap-3">
								<FormField
									control={form.control}
									name="priceFrom"
									render={({ field }) => (
										<FormItem className="w-1/2">
											<Select onValueChange={field.onChange} value={field.value}>
												<FormControl>
													<SelectTrigger className="w-full py-3 rounded-sm ">
														<SelectValue placeholder="0.00 UZS" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectGroup>
														<SelectItem value="50000">50,000 UZS</SelectItem>
														<SelectItem value="100000">100,000 UZS</SelectItem>
														<SelectItem value="150000">150,000 UZS</SelectItem>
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
													<SelectTrigger className="w-full py-3 rounded-sm ">
														<SelectValue placeholder="0.00 UZS" />
													</SelectTrigger>
												</FormControl>
												<SelectContent>
													<SelectGroup>
														<SelectItem value="500000">500,000 UZS</SelectItem>
														<SelectItem value="1000,000">1,000,000 UZS</SelectItem>
														<SelectItem value="1500000">1,500,000 UZS</SelectItem>
													</SelectGroup>
												</SelectContent>
											</Select>
											<FormMessage />
										</FormItem>
									)}
								/>
							</div>
						</div>
						<div className="grid gap-3 py-2">
							<Label htmlFor="radio " className="font-semibold"> {t("common.filter.consultationType")}</Label>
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
													<Label htmlFor="r1">{t("common.filter.offline")}</Label>
												</div>
												<div className="flex items-center gap-3">
													<RadioGroupItem value="online" id="r2" />
													<Label htmlFor="r2">{t("common.filter.online")}</Label>
												</div>
											</RadioGroup>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<div className="grid gap-2">
							<Label htmlFor="sheet-demo-username" className="font-semibold">
								{t("common.filter.doctorRating")}
							</Label>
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
							<div className="py-3 space-y-2">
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
					</div>
				</Form>
			</SheetContent>
		</Sheet>
	);
}
