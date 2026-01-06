import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import CallSpecialties from "@/components/common/call-specialities";
import { ExpertCard } from "@/components/common/experts-card";
import PageWrapper from "@/components/common/page-wrapper";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { SymptomsService } from "@/services/symptoms";
import { useAuthStore } from "@/stores/auth-store";
import type { Doctor } from "@/types/doctor";
import AlphabetList from "../_components/alphabet-list";
import SpecialtyLinks from "../_components/specialty-links";

const symptomsService = new SymptomsService();

export default function SymptomsDetails() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const symptomSlug = params.id || "";

  const [selectedSymbol, setSelectedSymbol] = useState<string>("");
  const { page, take } = usePagination();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isCallSpecialtiesOpen, setIsCallSpecialtiesOpen] =
    useState<boolean>(false);

  const {
    auth: { isAuthenticated },
  } = useAuthStore();

  const { data: symptomData, isLoading: loadingSymptom } =
    symptomsService.useFetchSymptomInfo({ symptom: symptomSlug });

  const { data: categories, isLoading: loadingCategories } =
    symptomsService.useFetchCategoryBySymptom({ symptom: symptomSlug });

  const { mutateAsync: fetchDoctors } =
    symptomsService.useFetchDoctorsByCategory();

  useEffect(() => {
    const loadDoctors = async () => {
      if (categories && categories.length > 0) {
        setIsLoadingDoctors(true);
        try {
          const slugList = categories.map((cat) => cat.slug);

          const response = await fetchDoctors({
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

  const handleCall = (id: number) => {
    if (!isAuthenticated) {
      navigate("/auth/login");
      return;
    }
    const doctor = doctors.find((d) => d.id === id);
    if (doctor) {
      setSelectedDoctor(doctor);
      setIsCallSpecialtiesOpen(true);
    }
  };

  const isLoading = loadingSymptom || loadingCategories || isLoadingDoctors;

  return (
    <PageWrapper className="container mx-auto py-8 space-y-6 mb-20">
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
            <BreadcrumbLink href="/symptoms">
              {t("breadcrumbs.symptoms") || "Симптомы"}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>{symptomData?.label || symptomSlug}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Alphabet Navigation */}
      <AlphabetList
        selectedSymbol={selectedSymbol}
        setSelectedSymbol={setSelectedSymbol}
      />

      {loadingSymptom ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-8 w-2/3 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-5 w-full bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-5 w-4/5 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      ) : (
        <>
          {/* Symptom Title and Description */}
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">
              {symptomData?.label || "Загрузка..."}
            </h1>
            {symptomData?.description && (
              <p className="text-gray-600 text-lg">{symptomData.description}</p>
            )}
          </div>

          {/* Specialty Links */}
          {categories && categories.length > 0 && (
            <SpecialtyLinks categories={categories} />
          )}
        </>
      )}

      {/* Doctors Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">
          {t("landing-parts.symptom.doctors") || "Врачи по специальности"}
        </h2>

        {isLoadingDoctors ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3 animate-pulse"
              >
                {/* Doctor image */}
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded" />
                  </div>
                </div>

                {/* Info lines */}
                <div className="space-y-2">
                  <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 pt-2">
                  <div className="h-10 flex-1 bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-10 flex-1 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {doctors.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p>
                  {t("landing-parts.symptom.no-doctors") || "Врачи не найдены"}
                </p>
              </div>
            )}

            {doctors.length > 0 && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {doctors.map((doctor) => (
                    <ExpertCard
                      key={doctor.id}
                      expertInfo={doctor}
                      actions={{
                        onChat: () => handleChat(doctor.id),
                        onCall: () => handleCall(doctor.id),
                      }}
                    />
                  ))}
                </div>
                <RatePagination total={totalElements} />
              </>
            )}
          </>
        )}
      </div>
      <CallSpecialties
        dialogValues={{
          open: isCallSpecialtiesOpen,
          setOpen: setIsCallSpecialtiesOpen,
        }}
        specialties={selectedDoctor as Doctor}
      />
    </PageWrapper>
  );
}
