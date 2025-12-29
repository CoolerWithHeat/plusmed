import { useNavigate } from "react-router-dom";
import {
	ExpertCard,
	ExpertCardSkeleton,
} from "@/components/common/experts-card";
import type { Doctor } from "@/types/doctor";
import CarouselComponent from "@/components/common/carousel";
import { CarouselContent, CarouselItem } from "@/components";

interface DoctorCarouselProps {
	doctors: Doctor[];
	isLoading: boolean;
	onClick?: (id: number) => void
}

export default function LeaderDoctorsSection({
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
						<ExpertCardSkeleton key={idx} className="min-w-[280px] max-w-[280px]" />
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
			<CarouselComponent total={doctors.length}>
				<CarouselContent className="-ml-2">
					{
						doctors.map((doctor) => (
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
						))
					}
				</CarouselContent>
			</CarouselComponent>
		</div>
	);
}
