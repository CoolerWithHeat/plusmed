import { useTranslation } from "react-i18next";
import { pharmacies } from "@/mock-data";
import PharmaciesRefiner from "./_components/pharmacies-refiner";
import PharmacyList from "./_components/pharmacy-list";

export default function Pharmacies() {
	const { t } = useTranslation();
	return (
		<div className="py-8">
			<div className="container mx-auto space-y-5 ">
				<h2 className="text-foreground text-xl font-semibold font-montserrat ">
					{t("landing-parts.pharmacies.title")}
				</h2>
				<PharmaciesRefiner />
				<PharmacyList pharmacies={pharmacies} isLoading={false} />
			</div>
		</div>
	);
}
