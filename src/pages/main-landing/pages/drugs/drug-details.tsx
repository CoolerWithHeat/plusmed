import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	Card,
	CarouselItem,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { MoveRight, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { useEffect, useState } from "react";
import { DrugsAPI } from "@/services/drugs";
import { AxiosError } from "axios";
import { useParams } from "react-router-dom";
import type { DrugCategoriesData, DrugCategoryItem, DrugCategoryKey } from ".";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import DragCard from "@/components/common/drug-card";
import DrugCategories from "./_components/drug-categories";
import { RefinerDrawer } from "./_components/refiner";
import { AutoInfiniteCarousel } from "@/components/common/auto-infinite-carousel";
import { useDebouncedValue } from "@/hooks/use-debounced.value";

const { useFetchDrugsList, useGetDrugCategories } = new DrugsAPI();

export default function DrugDetails() {
	const { t } = useTranslation();
	const { slug } = useParams<{ slug: string }>();
	const [currentCategory, setCurrentCategory] = useState<string>("");

	const { queryParams } = useQueryParamUtils();

	const [querySearch, setQuerySearch] = useState<string>(queryParams.search);

	const { take, page } = usePagination();

	const { data, error, mutateAsync, isPending } = useFetchDrugsList();
	const [debouncedSearchQuery, cancelDebouncedSearch] = useDebouncedValue(
		querySearch,
		500,
		{ leading: false },
	);

	useEffect(() => {
		mutateAsync({
			categorySlug: queryParams.search ? "" : slug,
			name: debouncedSearchQuery || queryParams.search,
			sort: queryParams.sort as "1" | "2",
			producerCompany: queryParams.producerCompany,
			producerCountry: queryParams.producerCountry,
			limit: take || initialPaginationParams.pageSize,
			page: page || initialPaginationParams.page,
		});
	}, [slug, mutateAsync, debouncedSearchQuery, queryParams]);

	const { data: categories, error: cError } = useGetDrugCategories();

	if ((error as unknown as AxiosError) instanceof AxiosError) {
		throw new Error("An error occurred !");
	}

	if ((cError as unknown as AxiosError) instanceof AxiosError) {
		throw new Error("An error occurred !");
	}
	const drugData = categories?.data as DrugCategoriesData | undefined;
	const { for_what, from_what, how_works } = drugData ?? {};

	const categoriesList = [
		...(for_what ?? []),
		...(from_what ?? []),
		...(how_works ?? []),
	];

	useEffect(() => {
		const categoryItem = categoriesList.find((item) => item.slug === slug);
		if (categoryItem) {
			setCurrentCategory(categoryItem.name);
		}
	}, [categoriesList, slug, queryParams.search]);

	const sections: { key: DrugCategoryKey; title: any }[] = [
		{ key: "for_what", title: t("landing-parts.pages.drugs.label1") },
		{ key: "from_what", title: t("landing-parts.pages.drugs.label2") },
		{ key: "how_works", title: t("landing-parts.pages.drugs.label3") },
	];

	const onChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (!value.trim().length) {
			setQuerySearch("");
		}
		setQuerySearch(value);
	};

	function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
		if (event.key === "Enter") {
			handleSearchSubmit();
		}
	}

	function handleSearchSubmit(event?: React.FormEvent) {
		event?.preventDefault();
		setQuerySearch("");
		cancelDebouncedSearch();
	}

	if (isPending) {
		return (
			<PageWrapper className="min-h-screen bg-background space-y-4">
				<div className="container mx-auto space-y-4 py-8">
					<div className="flex flex-col gap-4">
						<Breadcrumb>
							<BreadcrumbList>
								<BreadcrumbItem className="text-sm text-foreground">
									<BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
								</BreadcrumbItem>
								<MoveRight size={12} />
								<BreadcrumbItem className="text-sm text-foreground">
									<BreadcrumbLink href="/medicines">
										{t("navigationLinks.medicines")}
									</BreadcrumbLink>
								</BreadcrumbItem>
								<MoveRight size={12} />
								<BreadcrumbItem className="text-sm text-foreground">
									{currentCategory}
								</BreadcrumbItem>
							</BreadcrumbList>
						</Breadcrumb>
						<div className="h-5 w-56 bg-gray-200 rounded-md py-4" />
					</div>
					<form className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full">
						<InputGroup
							variant="filled"
							aria-disabled={true}
							className="w-fit max-w-full"
						>
							<InputGroupInput
								disabled={false}
								variant="filled"
								placeholder={
									t("landing-parts.pages.drugs.searchTitle") || "Shifokor qidirish"
								}
								value={querySearch}
								onChange={onChangeValue}
								onKeyDown={handleKeyDown}
							/>
							<InputGroupAddon aria-disabled={true}>
								<Search className="cursor-not-allowed" />
							</InputGroupAddon>
						</InputGroup>
						<div className="flex justify-end items-center gap-3 flex-shrink-0">
							<RefinerDrawer isLoading={false} />
						</div>
					</form>

					<div className="grid grid-cols-12 items-start gap-4">
						<div className="col-span-9">
							<div className="grid-cols-9 grid gap-4">
								{Array.from({ length: 12 }).map((_, idx) => (
									<Card
										key={idx}
										className="col-span-3 h-[150px] grid grid-cols-7 p-3 items-center"
									>
										<div className="col-span-2 h-25 w-25 bg-gray-200 rounded-md p-12" />
										<div className="col-span-4 space-y-1 ml-2">
											<div className="h-4 w-40 bg-gray-200 rounded-md py-3" />
											<div className="h-4 w-40 bg-gray-200 rounded-md py-2" />
											<div className="h-4 w-40 bg-gray-200 rounded-md py-2" />
											<div className="h-4 w-40 bg-gray-200 rounded-md py-2" />
										</div>
									</Card>
								))}
							</div>
						</div>
						<div className="col-span-3 border  h-[97.5vh] overflow-y-auto rounded-lg mb-10">
							<div className="sticky top-0 px-4 space-y-4">
								<div className="h-5 w-25 bg-gray-200 rounded-md py-4 mt-5" />
								{Array.from({ length: 25 }).map((_, idx) => (
									<div className="h-3 w-25 bg-gray-200 rounded-md py-2" key={idx} />
								))}
							</div>
						</div>
					</div>
				</div>
			</PageWrapper>
		);
	}

	return (
		<PageWrapper className="min-h-screen bg-background space-y-4">
			<div className="container mx-auto space-y-4 py-8">
				<div className="flex flex-col gap-4">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/medicines">
									{t("navigationLinks.medicines")}
								</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								{currentCategory}
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>

					<h1 className={"text-foreground text-xl font-semibold font-montserrat "}>
						{currentCategory}
					</h1>
				</div>
				<form className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full">
					<InputGroup
						variant="filled"
						aria-disabled={true}
						className="w-fit max-w-full"
					>
						<InputGroupInput
							disabled={false}
							variant="filled"
							placeholder={
								t("landing-parts.pages.drugs.searchTitle") || "Shifokor qidirish"
							}
							value={querySearch}
							onChange={onChangeValue}
							onKeyDown={handleKeyDown}
						/>
						<InputGroupAddon aria-disabled={true}>
							<Search className="cursor-not-allowed" />
						</InputGroupAddon>
					</InputGroup>
					<div className="flex justify-end items-center gap-3 flex-shrink-0">
						<RefinerDrawer isLoading={false} />
					</div>
				</form>

				<div className="grid grid-cols-12 items-start gap-4">
					<div className="col-span-9">
						<div className="grid-cols-9 grid gap-4">
							{data?.data?.object?.map((drug) => (
								<DragCard
									data={drug}
									key={drug.id}
									variant="row"
									category={slug as string}
								/>
							))}
						</div>
						<RatePagination total={data?.data?.object?.length} />
					</div>
					<div className="col-span-3 border  h-[97.5vh] overflow-y-auto rounded-lg mb-10">
						<div className="sticky top-0 px-4 space-y-4">
							<DrugCategories
								title={sections[0].title}
								categories={drugData?.for_what as DrugCategoryItem[]}
							/>
							<DrugCategories
								title={sections[1].title}
								categories={drugData?.from_what as DrugCategoryItem[]}
							/>
							<DrugCategories
								title={sections[2].title}
								categories={drugData?.how_works as DrugCategoryItem[]}
							/>
						</div>
					</div>
				</div>
			</div>
			<div className="w-full px-10">
				<h1 className={"text-foreground text-xl font-semibold font-montserrat "}>
					{t("landing-parts.pages.drugs.newDrugs")}
				</h1>
				<AutoInfiniteCarousel>
					{data?.data?.object?.slice(0, 20)?.map((drug) => (
						<CarouselItem
							key={drug.id}
							className="pl-4 basis-full sm:basis-1/2 lg:basis-1/6"
						>
							<DragCard
								data={drug}
								key={drug.id}
								variant="col"
								category={slug as string}
							/>
						</CarouselItem>
					))}
				</AutoInfiniteCarousel>
			</div>
		</PageWrapper>
	);
}
	