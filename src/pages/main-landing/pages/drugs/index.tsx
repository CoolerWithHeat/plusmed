/** @format */

import { Link } from "react-router-dom";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { MoveRight, Search } from "lucide-react";
import { DrugsAPI } from "@/services/drugs";
import { useTranslation } from "react-i18next";
import PageWrapper from "@/components/common/page-wrapper";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components";
import { AxiosError } from "axios";
import { FullScreenLoader } from "@/components/loader";

export interface DrugCategoryItem {
	id: number;
	name: string;
	slug: string;
}

export type DrugCategoryKey = "for_what" | "from_what" | "how_works";

export interface DrugCategoriesData {
	[key: string]: DrugCategoryItem[];
	for_what: DrugCategoryItem[];
	from_what: DrugCategoryItem[];
	how_works: DrugCategoryItem[];
}

const splitIntoColumns = (items: DrugCategoryItem[], numColumns: number) => {
	const totalItems = items.length;
	const chunkSize = Math.ceil(totalItems / numColumns);
	const columns: DrugCategoryItem[][] = Array.from(
		{ length: numColumns },
		(_, i) => {
			const start = i * chunkSize;
			const end = start + chunkSize;
			return items.slice(start, end);
		},
	);
	return columns;
};

const Drugs = () => {
	const { useGetDrugCategories } = new DrugsAPI();
	const { t } = useTranslation();

	const { data: categoriesData, isLoading, error } = useGetDrugCategories();

	if (isLoading) {
		return <FullScreenLoader />;
	}

	const drugData = categoriesData?.data as DrugCategoriesData | undefined;

	if (!drugData) {
		return <div className="p-6">No data available</div>;
	}

	if ((error as unknown as AxiosError) instanceof AxiosError) {
		throw new Error("An error occurred !");
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const sections: { key: DrugCategoryKey; title: any }[] = [
		{ key: "for_what", title: t("landing-parts.pages.drugs.label1") },
		{ key: "from_what", title: t("landing-parts.pages.drugs.label2") },
		{ key: "how_works", title: t("landing-parts.pages.drugs.label3") },
	];

	const NUM_COLUMNS = 4;

	return (
		<PageWrapper className="min-h-screen bg-background py-8">
			<div className="container mx-auto space-y-4 py-8">
				<div className="flex flex-col items-start gap-4">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								{t("navigationLinks.medicines")}
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
					<h1 className="font-semibold text-2xl">
						{t("landing-parts.pages.drugs.title")}
					</h1>
					<div>
						<InputGroup variant="filled" className="w-fit">
							<InputGroupInput
								variant="filled"
								placeholder={t("landing-parts.pages.drugs.searchTitle")}
							/>
							<InputGroupAddon>
								<Search />
							</InputGroupAddon>
						</InputGroup>
					</div>
				</div>
				{sections.map(({ key, title }) => {
					const currentItems = drugData[key] || [];

					const columns = splitIntoColumns(currentItems, NUM_COLUMNS);

					return (
						<div key={key}>
							<h2 className="text-xl font-semibold mb-4">{title}</h2>

							<div className="flex justify-between gap-8">
								{columns.map((columnItems, colIndex) => (
									<div
										key={colIndex}
										className="flex flex-col text-[rgba(0,13,36,1)] space-y-2 flex-1 min-w-0"
									>
										{columnItems.map((item) => (
											<div
												key={item.id}
												className="text-sm text-[rgba(22,82,188,1)] whitespace-nowrap overflow-hidden text-ellipsis"
											>
												<Link to={`/medicines/${item.slug}`}>{item.name}</Link>
											</div>
										))}
									</div>
								))}
							</div>
						</div>
					);
				})}
			</div>
		</PageWrapper>
	);
};

export default Drugs;
