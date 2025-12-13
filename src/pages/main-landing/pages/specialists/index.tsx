/** @format */

import { MoveRight, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ExpertCard } from "@/components/common/experts-card";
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
import { experts } from "@/mock-data";
import { DoctorsAPI } from "@/services/docstors";
import { formatDateDDMMYYYY } from "@/utils/date-format";
import { RefinerDrawer } from "./_components/refiner";
import { SelectProfession } from "./_components/select-profesion";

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

	const { mutateAsync, data } = useFetchDoctorsByFilter();

	useEffect(() => {
		mutateAsync({
			name: "",
			pageSize: Number(take),
			isOnline: null,
			minFee: 0,
			maxFee: null,
			experience: queryParams.experience ? Number(queryParams.experience) : 0,
			rating: queryParams.rating ? Number(queryParams.rating) : 0,
			sort: 1,
			date: formatDateDDMMYYYY(today),
			page: Number(page),
			speciality: queryParams.profession ? [queryParams.profession] : [] 
		});
	}, [queryParams]);

	console.log('data', data)

	useEffect(() => {
		setSelectedProfession(queryParams.profession);
	}, [queryParams.profession]);

	function onValueChange(value: string) {
		addQueryParams({ profession: value });
		setSelectedProfession(value);
	}

	
	return (
		<section className="overflow-hidden py-2">
			<div className="container mx-auto">
				<div className="*:my-3">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/">Bosh sahifa</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/specialists">Shifokorlar</BreadcrumbLink>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>

					<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
						{t("landing-parts.specialists.all-specialists")}
					</H2>
				</div>
				<div className="flex flex-col gap-3">
					<div className="flex flex-col *:my-4  md:flex-row items-start md:justify-between md:items-center">
						<div>
							<InputGroup variant="filled" className="w-fit">
								<InputGroupInput variant="filled" placeholder="Shifokor qidirish" />
								<InputGroupAddon>
									<Search />
								</InputGroupAddon>
							</InputGroup>
						</div>
						<div className="flex flex-col md:flex-row gap-3">
							<SelectProfession
								value={selectedProfession}
								defaultValue={queryParams.profession}
								onValueChange={(value) => onValueChange(value)}
							/>
							<RefinerDrawer />
						</div>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
						{experts.map((expert) => (
							<ExpertCard
								className="border border-[rgba(0, 13, 36, 0.1)]"
								key={expert.id}
								{...expert}
								onClick={() => navigate(`/specialists/${expert.id}`)}
								actions={{
									onChat: (id) => console.log("Chat:", id),
									onCall: (id) => console.log("Call:", id),
								}}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Specialists;
