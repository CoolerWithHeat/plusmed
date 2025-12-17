import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { MoveRight, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { RefinerDrawer } from "../specialists/_components/refiner";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { useEffect, useState } from "react";
import { DrugsAPI } from "@/services/drugs";
import { AxiosError } from "axios";
import { Link, useParams } from "react-router-dom";
import type { DrugCategoriesData, DrugCategoryKey } from ".";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import DragCard from "@/components/common/drud-card";

export default function DrugDetails() {
	const { t } = useTranslation();
	const { slug } = useParams<{ slug: string }>();
    const [currentCategory, setCurrentCategory] = useState<string>("")

    const { take, page } = usePagination();

	const { useFetchDrugsList, useGetDrugCategories } = new DrugsAPI();

	const { addQueryParams, queryParams, clearQueryParams } = useQueryParamUtils();
	console.log(queryParams, "--- get query params", "--- 23 line");

	const [selectedDrug, setSelectedDrug] = useState<string>(
		queryParams.search,
	);

	const { data, error, mutateAsync } = useFetchDrugsList();
	useEffect(() => {
		mutateAsync({
			categorySlug: queryParams.search ? "" : slug,
			search: queryParams.search,
            limit: take || initialPaginationParams.pageSize,
			page: page || initialPaginationParams.page,
		});
	}, [slug, queryParams, mutateAsync]);

    const { data:  categories, error: cError } = useGetDrugCategories()

	if ((error as unknown as AxiosError) instanceof AxiosError) {
		throw new Error("An error occurred !");
	}

    if((cError as unknown as AxiosError) instanceof AxiosError) {
        throw new Error("An error occurred !");
    }
    const drugData = categories?.data as DrugCategoriesData | undefined;
    const { for_what, from_what, how_works } = drugData ?? {};

	const categoriesList = [...(for_what ?? []), ...(from_what ?? []), ...(how_works ?? [])];

    useEffect(() => {
        const categoryItem = categoriesList.find(item => item.slug === slug);
        if(categoryItem) {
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
        if(!value.trim().length) {
            clearQueryParams()
        }
        setSelectedDrug(value);
        addQueryParams({ search: value });
    }

	return (
		<PageWrapper className="min-h-screen bg-background space-y-4">
			<div className="container mx-auto space-y-4">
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
				<form
					// onSubmit={handleSearchSubmit}
					className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-full container pl-0"
				>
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
							value={selectedDrug}
							onChange={onChangeValue}
							// onKeyDown={handleKeyDown}
						/>
						<InputGroupAddon aria-disabled={true}>
							<Search className="cursor-not-allowed" />
						</InputGroupAddon>
					</InputGroup>
					<div className="flex items-center gap-3 flex-shrink-0">
						<RefinerDrawer isLoading={false} />
					</div>
				</form>

                <div className="grid grid-cols-12 items-start gap-4">
					<div className="col-span-9">
                        <div className="grid-cols-9 grid gap-4">
                            {data?.data.object.map((drug) => (
                                <DragCard data={drug} key={drug.id} variant="row" />
                            ))}
                        </div>
                        <RatePagination total={data?.data.object.length}/>
					</div>
                    <div className="col-span-3 border h-[97.5vh] overflow-y-auto rounded-lg">
                        <div className="sticky top-0 px-4 ">
                            <ul className="">
                                <h3 className="text-gray-500 sticky -top-0 bg-white py-3">{sections[0].title}</h3>
                                {
                                    drugData?.for_what.map(drug => (
                                        <li key={drug.id} className="">
                                            <Link className="inline-flex w-full hover:cursor-pointer" to={`/medicines/${drug.slug}`}>{drug.name}</Link>
                                        </li>
                                    ))
                                }
                            </ul>
                            <ul className={""}>
                                <h3 className="text-gray-500 sticky -top-0 bg-white py-3">{sections[1].title}</h3>
                                {
                                    drugData?.from_what.map(drug => (
                                        <li key={drug.id} className="">
                                            <Link className="inline-flex w-full hover:cursor-pointer" to={`/medicines/${drug.slug}`}>{drug.name}</Link>
                                        </li>
                                    ))
                                }
                            </ul>
                            <ul className="">
                                <h3 className="text-gray-500 sticky -top-0 bg-white py-3">{sections[2].title}</h3>
                                {
                                    drugData?.how_works.map(drug => (
                                        <li key={drug.id} className="">
                                            <Link className="inline-flex w-full hover:cursor-pointer" to={`/medicines/${drug.slug}`}>{drug.name}</Link>
                                        </li>
                                    ))
                                }
                            </ul>
                        </div>
                    </div>
				</div>
			</div>
		</PageWrapper>
	);
}
