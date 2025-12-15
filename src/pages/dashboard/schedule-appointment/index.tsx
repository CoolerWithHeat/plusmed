import { Search } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ExpertCard } from "@/components/common/experts-card";
import { H2 } from "@/components/typography";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { cn } from "@/lib/utils";
import { experts } from "@/mock-data";
import { DoctorsAPI } from "@/services/docstors";
import { useSidebar } from "@/stores/sidebar-store";
import { formatDateDDMMYYYY } from "@/utils/date-format";

const { useFetchDoctorsByFilter } = new DoctorsAPI();

export default function ScheduleAppointmentPage() {
	const navigate = useNavigate();
	const { t } = useTranslation();
	const { addQueryParams, queryParams } = useQueryParamUtils();
	const selectedProfession = queryParams.profession || "";
	const selectedRegion = queryParams.region || "";
	const sidebarStore = useSidebar();

	const { page, take } = usePagination();

	const { mutateAsync } = useFetchDoctorsByFilter();

	useEffect(() => {
		const today = new Date();
		mutateAsync({
			name: "",
			pageSize: Number(take),
			isOnline: null,
			minFee: 0,
			maxFee: null,
			experience: 0,
			rating: 0,
			sort: 1,
			date: formatDateDDMMYYYY(today),
			page: Number(page),
			speciality: queryParams.profession ? [queryParams.profession] : [],
		});
	}, [queryParams, mutateAsync, page, take]);

	function onProfessionChange(value: string) {
		addQueryParams({ profession: value });
	}

	function onRegionChange(value: string) {
		addQueryParams({ region: value });
	}

	return (
		<div className="space-y-4">
			<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
				{t("dashboard.schedule-appointment")}
			</H2>
			
			<div className="flex flex-col gap-3">
				<div className="flex flex-col md:flex-row items-start md:justify-between md:items-center gap-4">
					<div>
						<InputGroup variant="filled" className="w-fit">
							<InputGroupInput
								variant="filled"
								placeholder={t("landing-parts.specialists.search-doctor") || "Shifokor qidirish"}
							/>
							<InputGroupAddon>
								<Search />
							</InputGroupAddon>
						</InputGroup>
					</div>
					<div className="flex flex-col md:flex-row gap-3">
							{/* Region Select */}
							<Select
								onValueChange={onRegionChange}
								defaultValue={selectedRegion}
								value={selectedRegion}
							>
								<SelectTrigger className="w-full md:w-[300px] bg-input">
									<SelectValue placeholder={t("dashboard.select-region") || "Hududni tanlang"} />
								</SelectTrigger>
								<SelectContent align="end" className="max-h-72">
									<SelectGroup>
										<SelectLabel>{t("dashboard.region") || "Hudud"}</SelectLabel>
										<SelectItem value="toshkent">Toshkent</SelectItem>
										<SelectItem value="toshkent-vil">Toshkent viloyati</SelectItem>
										<SelectItem value="andijon">Andijon</SelectItem>
										<SelectItem value="buhoro">Buxoro</SelectItem>
										<SelectItem value="fergana">Farg'ona</SelectItem>
										<SelectItem value="jizzah">Jizzax</SelectItem>
										<SelectItem value="namangan">Namangan</SelectItem>
										<SelectItem value="navoiy">Navoiy</SelectItem>
										<SelectItem value="qashqadaryo">Qashqadaryo</SelectItem>
										<SelectItem value="samarqand">Samarqand</SelectItem>
										<SelectItem value="sirdaryo">Sirdaryo</SelectItem>
										<SelectItem value="surxondaryo">Surxondaryo</SelectItem>
										<SelectItem value="xorazm">Xorazm</SelectItem>
										<SelectItem value="qoraqalpogiston">Qoraqalpog'iston Respublikasi</SelectItem>
									</SelectGroup>
								</SelectContent>
							</Select>

							{/* Profession Select */}
							<Select
								onValueChange={onProfessionChange}
								defaultValue={selectedProfession}
								value={selectedProfession}
							>
								<SelectTrigger className="w-full md:w-[300px] bg-input">
									<SelectValue
										placeholder={t("landing-parts.specialists.profession-selector") || "Kasb turini tanlang"}
									/>
								</SelectTrigger>
								<SelectContent align="end" className="max-h-72">
									<SelectGroup>
										<SelectLabel>{t("landing-parts.specialists.profession") || "Kasb"}</SelectLabel>
										<SelectItem value="urolog">Urolog</SelectItem>
										<SelectItem value="kardiolog">Kardiolog</SelectItem>
										<SelectItem value="nevrolog">Nevrolog</SelectItem>
										<SelectItem value="pediatr">Pediatr</SelectItem>
										<SelectItem value="terapevt">Terapevt</SelectItem>
										<SelectItem value="ginekolog">Ginekolog</SelectItem>
										<SelectItem value="dermatolog">Dermatolog</SelectItem>
										<SelectItem value="endokrinolog">Endokrinolog</SelectItem>
										<SelectItem value="oftalmolog">Oftalmolog</SelectItem>
										<SelectItem value="lor">LOR</SelectItem>
									</SelectGroup>
								</SelectContent>
							</Select>
						</div>
					</div>

				<div className={cn(
					"grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6",
					sidebarStore?.isOpen ? "lg:grid-cols-3" : "lg:grid-cols-3 xl:grid-cols-4"
				)}>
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
	);
}
