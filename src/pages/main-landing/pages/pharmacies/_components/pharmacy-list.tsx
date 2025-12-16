import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Separator, Spinner } from "@/components";
import type { Pharmacy } from "@/types/pharmacy";

type PharmacyListProps = {
	pharmacies: Pharmacy[];
	isLoading?: boolean;
};

export default function PharmacyList({
	pharmacies,
	isLoading,
}: PharmacyListProps) {
	const { t } = useTranslation();
	const navigate = useNavigate(); 
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
			{pharmacies.map((pharmacy, index) => (
				<div
					key={index}
					onClick={() => navigate(`/pharmacies/${pharmacy.id}`)}
					className="relative w-full  px-4 py-4 border border-[#000D241A] rounded-2xl space-y-2"
				>
					{/* Контент карточки */}
					<h2 className="text-foreground text-base font-semibold font-montserrat">
						{pharmacy.name}
					</h2>

					<Separator className="bg-line" />

					<div className="space-y-1.5">
						<div className="flex flex-row gap-7">
							<h3 className="text-[#000D2480] text-sm">
								{t("landing-parts.pharmacies.address")}:
							</h3>
							<h3 className="text-foreground text-sm">{pharmacy?.address}</h3>
						</div>

						<div className="flex flex-row gap-4">
							<h3 className="text-[#000D2480] text-sm">
								{t("landing-parts.pharmacies.work-hours")}:
							</h3>
							<h3 className="text-foreground text-sm">{pharmacy?.workingHours}</h3>
							<h3 className="text-foreground text-sm">{pharmacy?.days}</h3>
						</div>
					</div>

					{isLoading && (
						<div className="absolute inset-0 bg-white/70 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
							<Spinner />
						</div>
					)}
				</div>
			))}
		</div>
	);
}
