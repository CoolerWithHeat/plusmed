import { useTranslation } from "react-i18next";
import { H3 } from "@/components/typography";
import {
	Card,
	CardContent,
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui";

interface SymptomCardProps {
	disease: string;
	icon: string;
	id: number;
}

const SymptomsCarousel = () => {
	const { t } = useTranslation();
	const symptoms: SymptomCardProps[] = [
		{ id: 1, disease: "Qandli diabet", icon: "/icons/Frame (1).svg" },
		{ id: 2, disease: "Yurakdagi muammolar", icon: "/icons/Frame (2).svg" },
		{ id: 3, disease: "Teri kasalliklari", icon: "/icons/Frame (3).svg" },
		{ id: 4, disease: "Ginekologik muammolar", icon: "/icons/Frame (4).svg" },
		{ id: 5, disease: "Bosh og'rig'i", icon: "/icons/Frame (5).svg" },
		{ id: 6, disease: "O'pka kasalligi", icon: "/icons/Frame (7).svg" },
		{ id: 7, disease: "Gormonal kasalliklar", icon: "/icons/Frame (8).svg" },
	];

	return (
		<section className="w-full px-4 py-10 md:px-6 lg:px-8">
			<div className="container mx-auto flex flex-col gap-3">
				<H3 className="font-montserrat uppercase leading-10">
					{t("landing-parts.specialists-carousel.title")}
				</H3>

				<div className="relative">
					<Carousel
						className="w-full"
						opts={{
							align: "start",
							loop: true,
							slidesToScroll: "auto",
						}}
					>
						<CarouselContent className="-ml-2 md:-ml-4">
							{symptoms.map((symptom) => (
								<CarouselItem key={symptom.id} className="pl-2 md:pl-4 basis-auto my-2">
									<Card className="w-44 h-44 rounded-3xl border border-gray-100 drop-shadow-[0_1px_2px_hsla(0,0%,0%,0.05)] bg-background transition-all duration-300 cursor-pointer group">
										<CardContent className="p-6 flex flex-col items-center justify-center h-full">
											<div className="w-16 h-16 flex items-center justify-center mb-4 rounded-full transition-colors duration-300">
												<img
													src={symptom.icon}
													alt={symptom.disease}
													className="w-10 h-10 object-contain"
													loading="lazy"
												/>
											</div>
											<p className="text-center text-base text-text-color leading-tight transition-colors duration-300 font-medium font-montserrat">
												{symptom.disease}
											</p>
										</CardContent>
									</Card>
								</CarouselItem>
							))}
						</CarouselContent>

						<CarouselPrevious
							size="icon-lg"
							className="left-0 md:-left-12 bg-veil hover:bg-primary/10 shadow-none hover:shadow-none"
						/>
						<CarouselNext
							size="icon-lg"
							className="right-0 md:-right-12 bg-veil hover:bg-primary/10 shadow-none hover:shadow-none"
						/>
					</Carousel>
				</div>
			</div>
		</section>
	);
};

export default SymptomsCarousel;
