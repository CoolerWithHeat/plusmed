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
          className="p-4 border rounded-lg hover:shadow-md hover:border-primary transition-all duration-200 bg-white"
        >
          <p className="text-blue-600 hover:underline font-medium">
            {symptom.label}
          </p>
        </Link>
      ))}
    </div>
  );
}
