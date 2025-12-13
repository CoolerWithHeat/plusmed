import { MoveRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components";
import { pharmacies } from "@/mock-data";
import { ClinicsAPI } from "@/services/clinics";
import PharmaciesRefiner from "./_components/pharmacies-refiner";
import PharmacyList from "./_components/pharmacy-list";

const { useFetchClincsSlugs } = new ClinicsAPI();

export default function Pharmacies() {
	const { t } = useTranslation();

	const { data } = useFetchClincsSlugs();

	console.log(data);

	return (
		<div className="py-8">
			<div className="container mx-auto space-y-4">
				<div className="*:my-2">
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/">
									{t("navigationLinks.pharmacies")}
								</BreadcrumbLink>
							</BreadcrumbItem>
							<MoveRight size={12} />
							<BreadcrumbItem className="text-sm text-foreground">
								<BreadcrumbLink href="/specialists">
									{t("navigationLinks.pharmacies")}
								</BreadcrumbLink>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</div>
				<h2 className="text-foreground text-xl font-semibold font-montserrat ">
					{t("landing-parts.pharmacies.title")}
				</h2>
				<PharmaciesRefiner />
				<PharmacyList pharmacies={pharmacies} isLoading={false} />
			</div>
		</div>
	);
}
