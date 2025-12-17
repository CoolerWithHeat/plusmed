import { Card, CardContent } from "@/components/ui/card";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { getIconForSpecialtyCode } from "@/utils/specialty-icon-mapper";
import { CAROUSEL_ITEM_CLASSES, CAROUSEL_NAV_BUTTON_CLASSES } from "./appointment-dialog.constants";

interface Specialty {
	id: number;
	name: string;
	code: string;
}

interface SpecialtyCarouselProps {
	specialties: Specialty[];
	selectedSpecialtyId: number | null;
	isLoading?: boolean;
	onSelectSpecialty: (specialtyId: number) => void;
	setCarouselApi?: (api: CarouselApi) => void;
}


export function SpecialtyCarousel({
	specialties,
	selectedSpecialtyId,
	isLoading = false,
	onSelectSpecialty,
	setCarouselApi,
}: SpecialtyCarouselProps) {
	if (isLoading) {
		return (
			<div className="flex gap-2 overflow-hidden">
				{[...Array(6)].map((_, idx) => (
					<div
						key={idx}
						className="w-[120px] h-[140px] rounded-3xl bg-gray-200 animate-pulse"
					/>
				))}
			</div>
		);
	}

	return (
		<Carousel
			className="w-full"
			opts={{
				align: "start",
				loop: true,
				slidesToScroll: "auto",
			}}
			setApi={setCarouselApi}
		>
			<CarouselPrevious
				iconSize={20}
				variant="customizable"
				className={cn(
					CAROUSEL_NAV_BUTTON_CLASSES.small,
					"left-0 md:-left-4"
				)}
			/>
			<CarouselNext
				iconSize={20}
				variant="customizable"
				className={cn(
					CAROUSEL_NAV_BUTTON_CLASSES.small,
					"right-0 md:-right-2"
				)}
			/>
			<CarouselContent className={CAROUSEL_ITEM_CLASSES.wrapper}>
				{specialties.map((specialty) => (
					<CarouselItem key={specialty.id} className={cn(CAROUSEL_ITEM_CLASSES.item, "basis-auto")}>
						<button
							type="button"
							onClick={() => onSelectSpecialty(specialty.id)}
							className="w-full"
						>
							<Card
								className={cn(
									"w-[120px] h-[140px] rounded-3xl border transition-all duration-300 cursor-pointer py-4",
									selectedSpecialtyId === specialty.id
										? "border-primary bg-primary/5 shadow-md"
										: "border-gray-100 hover:drop-shadow-[0_1px_9px_hsla(0,0%,0%,0.05)] bg-background"
								)}
							>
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
										className="text-center w-full line-clamp-2 text-sm text-text-saturation leading-tight transition-colors duration-300 font-medium font-montserrat mt-1"
									>
										{specialty.name}
									</p>
								</CardContent>
							</Card>
						</button>
					</CarouselItem>
				))}
			</CarouselContent>
		</Carousel>
	);
}
