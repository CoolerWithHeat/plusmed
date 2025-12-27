import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { EmptyPlaceholder } from "@/components/empty-placeholder";
import { useClinicsStore } from "../_store/clinics-store";

const SkeletonLoader = () => (
  <div className="space-y-2">
    <div className="h-4 w-64 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
    <div className="h-4 w-52 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
  </div>
);

interface ClinicsInfoProps {
  isLoading?: boolean;
}

export default function ClinicsInfo({ isLoading = false }: ClinicsInfoProps) {
  const { clinics } = useClinicsStore();
  const { t } = useTranslation();
  const navigate = useNavigate();

<<<<<<< HEAD
	if (isLoading) {
		return (
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3">
				{Array.from({ length: 9 }).map((_, i) => (
					<div
						key={i}
						className="w-full border border-gray-200 dark:border-gray-600 h-full rounded-lg p-3 space-y-2"
					>
						<SkeletonLoader />
						<div className="border-t border-gray-200 dark:border-gray-600 w-full"></div>
						<SkeletonLoader />
					</div>
				))}
			</div>
		);
	}
=======
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="w-full border border-gray-200 dark:border-gray-600 h-full rounded-lg p-3 space-y-2"
          >
            <SkeletonLoader />
            <div className="border-t border-gray-200 dark:border-gray-600 w-full"></div>
            <SkeletonLoader />
          </div>
        ))}
      </div>
    );
  }
>>>>>>> d2afaf7a78f32cae977c7209e7726cb191aed383

  if (!clinics.length) {
    return (
      <EmptyPlaceholder>
        <EmptyPlaceholder.Title>
          {t("common.empty-clinics.title")}
        </EmptyPlaceholder.Title>
      </EmptyPlaceholder>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-2 cursor-pointer">
      {clinics.map((clinic) => (
        <div
          key={clinic.id}
          onClick={() => navigate(`/clinics/${clinic.slug}`)}
          className="w-full border h-full rounded-lg p-3 space-y-2 "
        >
          <h2 className="font-montserrat font-semibold text-base">
            {clinic.name}
          </h2>
          <div className="border-t w-full"></div>

          <div className="flex flex-row space-x-9">
            <p className="text-sm text-muted-foreground">
              {t("landing-parts.clinics-details.address")}:
            </p>
            <p className="text-sm text-foreground truncate">{clinic.address}</p>
          </div>

          {clinic.phone && (
            <div className="flex flex-row space-x-6">
              <p className="text-sm text-muted-foreground">
                {t("landing-parts.clinics-details.phone-number")}:
              </p>
              <p className="text-sm text-foreground truncate ">
                {clinic.phone}
              </p>
            </div>
          )}

          {clinic.mode && (
            <div className="flex flex-row space-x-3">
              <p className="text-sm text-muted-foreground">
                {t("landing-parts.clinics-details.work-hours")}:
              </p>
              <p className="text-sm text-foreground truncate ">{clinic.mode}</p>
            </div>
          )}

          {clinic.landmark && (
            <div className="flex flex-row space-x-4">
              <p className="text-sm text-muted-foreground">
                {t("landing-parts.clinics-details.landmark")}:
              </p>
              <p className="text-sm text-foreground truncate">
                {clinic.landmark}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
