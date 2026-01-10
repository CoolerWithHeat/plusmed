import { Link } from "react-router-dom";
import type { SymptomLink } from "@/services/symptoms";

interface SymptomsListProps {
  symptoms: SymptomLink[];
}

export default function SymptomsList({ symptoms }: SymptomsListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {symptoms.map((symptom) => (
        <Link
          key={symptom.slug}
          to={`/symptoms/${symptom.slug}`}
          className="text-blue-600 dark:text-blue-400 hover:underline font-medium transition-all duration-200"
        >
          {symptom.label}
        </Link>
      ))}
    </div>
  );
}
