import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Separator } from "@/components";
import type { PharmacyLocation } from "@/types/pharmacies";
import { PharmacyCardSkeleton } from "./pharmacy-card-skeleton";

type PharmacyListProps = {
  pharmacies: PharmacyLocation[];
  isLoading?: boolean;
};

export default function PharmacyList({
  pharmacies,
  isLoading,
}: PharmacyListProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <PharmacyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {pharmacies.length === 0 ? (
        // Show empty state
        <div className="col-span-full text-center py-12 text-muted-foreground">
          {t("landing-parts.pharmacies.no-pharmacies") || "No pharmacies found"}
        </div>
      ) : (
        pharmacies?.map((pharmacy) => (
          <div
            key={pharmacy.id}
            onClick={() => navigate(`/pharmacies/${pharmacy.slug}`)}
            className="relative w-full px-4 py-4 border rounded-2xl space-y-2 cursor-pointer transition-shadow"
          >
            <h2 className="text-foreground text-base font-semibold font-montserrat">
              {pharmacy.name}
            </h2>

            <Separator className="bg-line" />

            <div className="space-y-1.5">
              <div className="flex flex-row gap-3">
                <h3 className="text-muted-foreground text-sm ">
                  {t("landing-parts.pharmacies.address")}:
                </h3>
                <h3
                  title={pharmacy?.address}
                  className="text-foreground text-sm truncate"
                >
                  {pharmacy?.address}
                </h3>
              </div>

              <div className="flex flex-row gap-3">
                <h3 className="text-muted-foreground text-sm text-nowrap">
                  {t("landing-parts.pharmacies.work-hours")}:
                </h3>
                <h3
                  title={pharmacy?.mode}
                  className="text-foreground text-sm truncate "
                >
                  {pharmacy?.mode}
                </h3>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
