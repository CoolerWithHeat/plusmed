// src/pages/main-landing/pages/treatments/pages/treatment-details.tsx

import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import CallSpecialties from "@/components/common/call-specialities";
import {
  ExpertCard,
  ExpertCardSkeleton,
} from "@/components/common/experts-card";
import PageWrapper from "@/components/common/page-wrapper";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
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
import { TreatmentsService } from "@/services/treatments";
import { useAuthStore } from "@/stores/auth-store";
import type { Doctor } from "@/types/doctor";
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
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isCallSpecialtiesOpen, setIsCallSpecialtiesOpen] =
    useState<boolean>(false);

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
          const slugList = categories.map(
            (cat: { slug: string; label: string }) => cat.slug
          );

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
            <BreadcrumbLink href="/treatments">
              {t("breadcrumbs.treatments") || "Лечение"}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage className="text-foreground">
              {treatmentData?.title || treatmentSlug}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Alphabet Navigation */}
      <AlphabetList
        selectedLetter={selectedLetter}
        setSelectedLetter={setSelectedLetter}
      />

      {loadingTreatment ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-8 w-2/3 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-5 w-full bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-5 w-4/5 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      ) : (
        <>
          {/* Treatment Title and Description */}
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">
              {treatmentData?.title || "Загрузка..."}
            </h1>
            {treatmentData?.metaDesc && (
              <p className="text-gray-600 text-lg dark:text-gray-400">
                {treatmentData.metaDesc}
              </p>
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
        <h2 className="text-xl font-semibold text-foreground">
          {t("landing-parts.treatment.doctors") || "Врачи по специальности"}
        </h2>

        {isLoadingDoctors ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <ExpertCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            {doctors.length === 0 && (
              <EmptyPlaceholder className="h-[400px]">
                <EmptyPlaceholder.Icon
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-8 h-8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                  }
                />
                <EmptyPlaceholder.Title>
                  {t("landing-parts.treatment.no-doctors") ||
                    "Врачи не найдены"}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description>
                  {t("landing-parts.treatment.no-doctors-description") ||
                    "К сожалению, по данной специальности врачи не найдены. Попробуйте выбрать другую категорию."}
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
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
