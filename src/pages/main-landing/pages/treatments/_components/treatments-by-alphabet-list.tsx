import { Link } from "react-router-dom";

interface Treatment {
	slug: string;
	title: string;
	label: string; // Translated field from backend
}

interface TreatmentsByAlphabetListProps {
	treatments: Treatment[];
}

export default function TreatmentsByAlphabetList({
	treatments,
}: TreatmentsByAlphabetListProps) {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
			{treatments.map((treatment) => (
				<Link
					key={treatment.slug}
					to={`/treatments/${treatment.slug}`}
					className="p-4 border rounded-lg hover:shadow-md hover:border-primary transition-all duration-200 bg-white"
				>
					<p className="text-blue-600 hover:underline font-medium">
						{treatment.label || treatment.title}
					</p>
				</Link>
			))}
		</div>
	);
}
