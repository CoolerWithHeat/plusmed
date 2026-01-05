// src/pages/main-landing/pages/treatments/pages/treatment-details.tsx
import { ExpertCard } from "@/components/common/experts-card";
import PageWrapper from "@/components/common/page-wrapper";
import { FullScreenLoader } from "@/components/loader";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { RatePagination } from "@/components/ui/rate-pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { TreatmentsService } from "@/services/treatments";
import { initialPaginationParams } from "@/constants/pagination";
import { useAuthStore } from "@/stores/auth-store";
import type { Doctor } from "@/types/doctor";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import AlphabetList from "../_components/alphabet-list";
import SpecialtyLinks from "../_components/specialty-links";

const treatmentsService = new TreatmentsService();

export default function TreatmentDetails() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const params = useParams<{ slug: string }>();
	const treatmentSlug = params.slug || "";

	const [selectedLetter, setSelectedLetter] = useState<string>("");
	const { page, take } = usePagination();
	const [doctors, setDoctors] = useState<Doctor[]>([]);
	const [totalElements, setTotalElements] = useState(0);
	const [isLoadingDoctors, setIsLoadingDoctors] = useState(false);

	const {
		auth: { isAuthenticated },
	} = useAuthStore();

	const { data: treatmentData, isLoading: loadingTreatment } =
		treatmentsService.useFetchTreatmentInfo({ treatment: treatmentSlug });

	const { data: categories, isLoading: loadingCategories } =
		treatmentsService.useFetchSymptomByThreatment({ category: treatmentSlug });
	
	useEffect(() => {
		const loadDoctors = async () => {
			if (categories && categories.length > 0) {
				setIsLoadingDoctors(true);
				try {
					const slugList = categories.map((cat: { slug: string; label: string }) => cat.slug);
					
					const response = await TreatmentsService.fetchDoctorsByTreatments({
						slugList,
						page: Number(page) || +initialPaginationParams.page,
						pageSize: Number(take) || +initialPaginationParams.pageSize,
						name: "",
					});
					
					if (response) {
						const doctorsList = response.doctorList || [];
						const total = response?.totalElements || doctorsList.length;

						setDoctors(doctorsList);
						setTotalElements(total);
					} else {
						setDoctors([]);
						setTotalElements(0);
					}
				} catch {
					setDoctors([]);
					setTotalElements(0);
				} finally {
					setIsLoadingDoctors(false);
				}
			} else if (categories && categories.length === 0) {
				setDoctors([]);
				setTotalElements(0);
			}
		};

		loadDoctors();
	}, [categories, page, take]);

	const handleChat = (id: number) => {
		if (!isAuthenticated) {
			// Show auth modal or redirect to login
			navigate("/auth/login");
			return;
		}

		navigate({
			pathname: "/dashboard/messages",
			search: `?doctorId=${id}`,
		});
	};

	const handleCall = () => {
		if (!isAuthenticated) {
			navigate("/auth/login");
			return;
		}
		// Handle call logic
	};

	const isLoading = loadingTreatment || loadingCategories || isLoadingDoctors;

	return (
<<<<<<< HEAD
		<PageWrapper className="py-10">
			<div className="container mx-auto">
				<H2 className="text-2xl font-bold mb-4 border-none">Treatment Details</H2>
				<p>This is the treatment details page.</p>
=======
		<PageWrapper className="container mx-auto py-8 space-y-6">
			{/* Breadcrumbs */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href="/">
							{t("breadcrumbs.home") || "Главная"}
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator>
						<ChevronRight className="h-4 w-4" />
					</BreadcrumbSeparator>
					<BreadcrumbItem>
						<BreadcrumbLink href="/treatments">
							{t("breadcrumbs.treatments") || "Лечение"}
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator>
						<ChevronRight className="h-4 w-4" />
					</BreadcrumbSeparator>
					<BreadcrumbItem>
						<BreadcrumbPage>{treatmentData?.title || treatmentSlug}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* Alphabet Navigation */}
			<AlphabetList
				selectedLetter={selectedLetter}
				setSelectedLetter={setSelectedLetter}
			/>

			{/* Treatment Title and Description */}
			<div className="space-y-4">
				<h1 className="text-2xl font-bold">
					{treatmentData?.title || "Загрузка..."}
				</h1>
				{treatmentData?.metaDesc && (
					<p className="text-gray-600 text-lg">{treatmentData.metaDesc}</p>
				)}
			</div>

			{/* Specialty Links */}
			{categories && categories.length > 0 && (
				<SpecialtyLinks categories={categories} />
			)}

			{/* Doctors Section */}
			<div className="space-y-4">
				<h2 className="text-xl font-semibold">
					{t("landing-parts.treatment.doctors") || "Врачи по специальности"}
				</h2>

				{isLoading && <FullScreenLoader />}

				{!isLoading && doctors.length === 0 && (
					<div className="text-center py-12 text-gray-500">
						<p>{t("landing-parts.treatment.no-doctors") || "Врачи не найдены"}</p>
					</div>
				)}

				{!isLoading && doctors.length > 0 && (
					<>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{doctors.map((doctor) => (
								<ExpertCard
									key={doctor.id}
									expertInfo={doctor}
									actions={{
										onChat: () => handleChat(doctor.id),
										onCall: () => handleCall(),
									}}
								/>
							))}
						</div>
						<RatePagination total={totalElements} />
					</>
				)}
>>>>>>> d0caee3462b6d1bdfe3d5d0f6e8944ac1202644b
			</div>
		</PageWrapper>
	);
}
