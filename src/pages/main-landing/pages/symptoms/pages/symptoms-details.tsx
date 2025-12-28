import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronRight } from "lucide-react";
import PageWrapper from "@/components/common/page-wrapper";
import { FullScreenLoader } from "@/components/loader";
import { ExpertCard } from "@/components/common/experts-card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useAuthStore } from "@/stores/auth-store";
import { SymptomsService } from "@/services/symptoms";
import AlphabetList from "../_components/alphabet-list";
import SpecialtyLinks from "../_components/specialty-links";
import SymptomPagination from "../_components/symptom-pagination";

const symptomsService = new SymptomsService();

export default function SymptomsDetails() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const params = useParams<{ id: string; page?: string }>();
  const symptomSlug = params.id || "";
  const currentPage = Number(params.page) || 1;

  const [selectedSymbol, setSelectedSymbol] = useState<string>("");

  const {
    auth: { isAuthenticated },
  } = useAuthStore();

  // Fetch symptom info
  const { data: symptomData, isLoading: loadingSymptom } =
    symptomsService.useFetchSymptomInfo({ symptom: symptomSlug });

  // Fetch categories for this symptom
  const { data: categories, isLoading: loadingCategories } =
    symptomsService.useFetchCategoryBySymptom({ symptom: symptomSlug });

  // Fetch doctors by category
  const {
    mutateAsync: fetchDoctors,
    data: doctorsData,
    isPending: loadingDoctors,
  } = symptomsService.useFetchDoctorsByCategory();

  useEffect(() => {
    if (categories && categories.length > 0) {
      const slugList = categories.map((cat) => cat.slug);
      fetchDoctors({
        slugList,
        page: currentPage,
        pageSize: 20,
        name: "",
      });
    }
  }, [categories, currentPage, fetchDoctors]);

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
    // Handle call logic
    console.log("Call doctor:", id);
  };

  const isLoading = loadingSymptom || loadingCategories || loadingDoctors;
  const doctors = doctorsData?.doctorList || [];
  const totalPages = doctorsData?.totalPages || 1;

  return (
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

      {/* Symptom Title and Description */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">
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

      {/* Doctors Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">
          {t("landing-parts.symptom.doctors") || "Врачи по специальности"}
        </h2>

        {isLoading && <FullScreenLoader />}

        {!isLoading && doctors.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>{t("landing-parts.symptom.no-doctors") || "Врачи не найдены"}</p>
          </div>
        )}

        {!isLoading && doctors.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {doctors.map((doctor) => (
                <ExpertCard
                  key={doctor.id}
                  specialist={doctor}
                  onChat={() => handleChat(doctor.id)}
                  onCall={() => handleCall(doctor.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            <SymptomPagination
              currentPage={currentPage}
              totalPages={totalPages}
              symptomSlug={symptomSlug}
            />
          </>
        )}
      </div>
    </PageWrapper>
  );
}
