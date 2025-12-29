import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import type { SymptomCategory } from "@/services/symptoms";

interface SpecialtyLinksProps {
  categories: SymptomCategory[];
}

export default function SpecialtyLinks({ categories }: SpecialtyLinksProps) {
  const { t } = useTranslation();

  if (!categories || categories.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold">
        {t("landing-parts.symptom.specialties-title")}
      </h3>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Link
            key={category.slug}
            to={`/specialists?profession=${category.slug}`}
          >
            <Badge
              variant="secondary"
              className="px-3 py-1.5 text-xs bg-[#E8F1FC] text-foreground hover:bg-primary hover:text-white transition-colors cursor-pointer"
            >
              {category.label}
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}
