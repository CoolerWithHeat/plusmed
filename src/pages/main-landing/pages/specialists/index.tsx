import { AxiosError } from "axios";
import { MoveRight, Search, UserX } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ExpertCard } from "@/components/common/experts-card";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { H2 } from "@/components/typography";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components/ui/breadcrumb";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import { RefinerDrawer } from "./_components/refiner";
import { SelectProfession } from "./_components/select-profesion";
import { ExpertCardLoadingGrid } from "./_components/specialists-loading";

const { useFetchDoctorsByFilter } = new DoctorsAPI();

const Specialists = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();
	const { addQueryParams, queryParams } = useQueryParamUtils();
	const [selectedProfession, setSelectedProfession] = useState<string>(
		queryParams.profesion,
	);

	const { page, take } = usePagination();

	const today = new Date();

	const { mutateAsync, data, isPending, error } = useFetchDoctorsByFilter();

	useEffect(() => {
		mutateAsync({
			name: "",
			pageSize: Number(take),
			isOnline: queryParams.consultation === "online",
			minFee: queryParams.priceFrom ? Number(queryParams.priceFrom) : 0,
			maxFee: queryParams.priceTo ? Number(queryParams.priceTo) : null,
			experience: queryParams.experience ? Number(queryParams.experience) : 0,
			rating: queryParams.rating ? Number(queryParams.rating) : 0,
			sort: queryParams.sort ? Number(queryParams.sort) : 1,
			date: queryParams?.date
				? formatDateDDMMYYYY(new Date(queryParams?.date))
				: formatDateDDMMYYYY(today),
			page: Number(page),
			speciality: queryParams.profession ? [queryParams.profession] : [],
		});
	}, [queryParams]);

	useEffect(() => {
		setSelectedProfession(queryParams.profession);
	}, [queryParams.profession]);

	function onValueChange(value: string) {
		addQueryParams({ profession: value });
		setSelectedProfession(value);
	}

	// Handle loading state first
	if (isPending) {
		return (
			<section className="overflow-hidden py-5">
				<div className="container mx-auto space-y-4">
					<div className="flex flex-col gap-4">
						<Breadcrumb>
							<BreadcrumbList>
								<BreadcrumbItem className="text-sm text-foreground">
									<BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
								</BreadcrumbItem>
								<MoveRight size={12} />
								<BreadcrumbItem className="text-sm text-foreground">
									{t("navigationLinks.doctors")}
								</BreadcrumbItem>
							</BreadcrumbList>
						</Breadcrumb>

						<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
							{t("landing-parts.specialists.all-specialists")}
						</H2>
					</div>

					<div className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-[96.6%]">
						<InputGroup variant="filled" aria-disabled={true} className="w-fit">
							<InputGroupInput
								disabled={true}
								variant="filled"
								placeholder="Shifokor qidirish"
							/>
							<InputGroupAddon aria-disabled={true}>
								<Search />
							</InputGroupAddon>
						</InputGroup>
						<div className="flex items-center gap-3">
							<SelectProfession
								value={selectedProfession}
								defaultValue={queryParams.profession}
								onValueChange={(value) => onValueChange(value)}
							/>
							<RefinerDrawer isLoading={true} />
						</div>
					</div>

					<ExpertCardLoadingGrid count={12} />
				</div>
			</section>
		);
	}

	// Handle error state
	if ((error as unknown as AxiosError) instanceof AxiosError) {
		throw new Error("An error occurred !");
	}

	// Handle empty data state
	if (!data?.doctorList?.length) {
		return (
			<section className="overflow-hidden py-5">
				<div className="container mx-auto space-y-4">
					<div className="flex flex-col gap-4">
						<Breadcrumb>
							<BreadcrumbList>
								<BreadcrumbItem className="text-sm text-foreground">
									<BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
								</BreadcrumbItem>
								<MoveRight size={12} />
								<BreadcrumbItem className="text-sm text-foreground">
									{t("navigationLinks.doctors")}
								</BreadcrumbItem>
							</BreadcrumbList>
						</Breadcrumb>

						<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
							{t("landing-parts.specialists.all-specialists")}
						</H2>
					</div>

					<div className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-[96.6%]">
						<InputGroup variant="filled" className="w-fit">
							<InputGroupInput variant="filled" placeholder="Shifokor qidirish" />
							<InputGroupAddon>
								<Search />
							</InputGroupAddon>
						</InputGroup>
						<div className="flex items-center gap-3">
							<SelectProfession
								value={selectedProfession}
								defaultValue={queryParams.profession}
								onValueChange={(value) => onValueChange(value)}
							/>
							<RefinerDrawer isLoading={false} />
						</div>
					</div>

					<EmptyPlaceholder>
						<EmptyPlaceholder.Icon icon={<UserX />} />
						<EmptyPlaceholder.Title>
							{t("landing-parts.specialists.no-doctors")}
						</EmptyPlaceholder.Title>
						<EmptyPlaceholder.Description>
							{t("landing-parts.specialists.no-doctors-description")}
						</EmptyPlaceholder.Description>
					</EmptyPlaceholder>
				</div>
			</section>
		);
	}

	return (
		<section className="overflow-hidden py-5">
			<div className="container mx-auto space-y-4">
				<div className="flex flex-col gap-4">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/">{t("navigationLinks.home")}</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								{t("navigationLinks.doctors")}
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>

					<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
						{t("landing-parts.specialists.all-specialists")}
					</H2>
				</div>

				<div className="flex flex-col lg:items-center lg:flex-row justify-between gap-2 w-[96.6%]">
					<InputGroup variant="filled" className="w-fit">
						<InputGroupInput variant="filled" placeholder="Shifokor qidirish" />
						<InputGroupAddon>
							<Search />
						</InputGroupAddon>
					</InputGroup>
					<div className="flex items-center gap-3">
						<SelectProfession
							value={selectedProfession}
							defaultValue={queryParams.profession}
							onValueChange={(value) => onValueChange(value)}
						/>
						<RefinerDrawer isLoading={false} />
					</div>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
					{data?.doctorList?.map((expert) => (
						<ExpertCard
							key={expert.id}
							actions={{
								onChat: (id) => console.log("Chat:", id),
								onCall: (id) => console.log("Call:", id),
							}}
							onClick={() => navigate(`/specialists/${expert.id}`)}
							className="border border-[rgba(0, 13, 36, 0.1)]"
							expertInfo={expert}
						/>
					))}
				</div>
			</div>
		</section>
	);
};

export default Specialists;
