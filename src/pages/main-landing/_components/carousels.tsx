import {
	Card,
	CardContent,
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { SpecialitiesAPI } from "@/services/specialities";
import { getIconForSpecialtyCode } from "@/utils/specialty-icon-mapper";

const { useGetTopSpecialities } = new SpecialitiesAPI();

interface CarouselsProps {
	onSelectSpecialty?: (specialtyCode: string) => void;
	selectedSpecialtyCode?: string;
}


export default function Carousels({onSelectSpecialty, selectedSpecialtyCode}: CarouselsProps) {
	const { data, isLoading } = useGetTopSpecialities({
		platform: ClientFetcherEnum.web,
	});

	const specialties = data?.data || [];

	if (isLoading) {
		return (
			<div className="relative">
				<div className="flex gap-2 md:gap-4 overflow-hidden">
					{[...Array(9)].map((_, idx) => (
						<div
							key={idx}
							className="w-[152px] h-[188px] rounded-3xl bg-gray-200 animate-pulse"
						/>
					))}
				</div>
			</div>
		);
	}

	return (
		<div>
			<div className="relative">
				<Carousel
					className="w-full"
					opts={{
						align: "start",
						loop: true,
						slidesToScroll: "auto",
						axis: "x",
						breakpoints: {
							"(min-width: 768px)": {
								slidesToScroll: 1,
							},
						},
					}}
				>
					<CarouselContent className="-ml-2 md:-ml-4">
						{specialties.map((specialty) => (
							<CarouselItem key={specialty.id} className="pl-2 md:pl-4 basis-auto my-2">
								<Card className="w-[152px] h-[188px] rounded-3xl border border-gray-100 hover:drop-shadow-[0_1px_9px_hsla(0,0%,0%,0.05)] bg-background transition-all duration-300 cursor-pointer group py-4">
									<CardContent className="flex flex-col items-center justify-center h-full">
										<div className="w-16 h-16 flex items-center justify-center rounded-full transition-colors duration-300">
											<img
												src={getIconForSpecialtyCode(specialty.code)}
												alt={specialty.name}
												className="w-10 h-10 object-contain"
												loading="lazy"
											/>
										</div>
										<p
											title={specialty.name}
											className="text-center w-full line-clamp-2 text-base text-text-saturation leading-tight transition-colors duration-300 font-medium font-montserrat mt-1"
										>
											{specialty.name}
										</p>
									</CardContent>
								</Card>
							</CarouselItem>
						))}
					</CarouselContent>

					<CarouselPrevious
						iconSize={24}
						variant={"customizable"}
						className="left-0 md:-left-6 w-10 h-10 p-0  bg-[hsl(348,81%,94%)] shadow-none hover:shadow-none rounded-full py-5"
					/>
					<CarouselNext
						iconSize={24}
						variant={"customizable"}
						className="right-0 w-10 h-10 p-0 md:-right-2 bg-[hsl(348,81%,94%)] shadow-none hover:shadow-none rounded-full py-5"
					/>
				</Carousel>
			</div>
		</div>
	);
}
