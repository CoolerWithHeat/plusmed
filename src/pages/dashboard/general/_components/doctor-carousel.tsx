import { useNavigate } from "react-router-dom";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components";
import {
	ExpertCard,
	ExpertCardSkeleton,
} from "@/components/common/experts-card";
import type { Doctor } from "@/types/doctor";

interface DoctorCarouselProps {
	doctors: Doctor[];
	isLoading: boolean;
	onClick?: (id: number) => void
}

export default function DoctorCarousel({
	doctors,
	isLoading,
	onClick
}: DoctorCarouselProps) {
	const navigate = useNavigate();

	if (isLoading) {
		return (
			<div className="relative">
				<div className="flex gap-4 overflow-hidden">
					{[...Array(3)].map((_, idx) => (
						<ExpertCardSkeleton key={idx} className="min-w-[280px]" />
					))}
				</div>
			</div>
		);
	}

	if (!doctors || doctors.length === 0) {
		return null;
	}

	return (
		<div className="relative">
			<Carousel
				className="w-full"
				opts={{
					align: "start",
					loop: false,
					slidesToScroll: 1,
				}}
			>
				<CarouselContent className="-ml-2">
					{doctors.map((doctor) => (
						<CarouselItem
							key={doctor.id}
							className="select-none basis-full md:basis-1/2 lg:basis-1/3 pl-2 my-2"
						>
							<ExpertCard
								expertInfo={doctor}
								onClick={() => {
									if (onClick) {
										onClick(doctor.id);
									} else {
										navigate(`/specialists/${doctor.id}`);
									}
								}}
								actions={{
									onChat: (id) => {
										console.log(id);

										navigate(`/dashboard/messages?doctorId=${id}`);
									},
									onCall: (id) => {
										navigate(`/dashboard/messages?doctorId=${id}`);
									},
								}}
							/>
						</CarouselItem>
					))}
				</CarouselContent>

				{doctors.length > 3 && (
					<div className="absolute -top-14 right-0 flex gap-2">
						<CarouselPrevious
							iconSize={20}
							variant={"customizable"}
							className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(348,81%,94%)] hover:bg-[hsl(348,81%,90%)] shadow-none hover:shadow-none rounded-full"
						/>
						<CarouselNext
							iconSize={20}
							variant={"customizable"}
							className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(348,81%,94%)] hover:bg-[hsl(348,81%,90%)] shadow-none hover:shadow-none rounded-full"
						/>
					</div>
				)}
			</Carousel>
		</div>
	);
}
