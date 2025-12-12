import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ExpertCard } from "@/components/common/experts-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";

interface Expert {
	id: string;
	name: string;
	avatar: string;
	rating: number;
	direction: string;
	experience: string;
	priceLabel: string;
}

interface RelatedSpecialistsProps {
	title?: string;
	specialists: Expert[];
	onShowMore?: () => void;
}

export function RelatedSpecialists({
	title = "Eng tajribali urologik hastaliklar shifokorlari",
	specialists,
	onShowMore,
}: RelatedSpecialistsProps) {
	const navigate = useNavigate();

	return (
		<div className="bg-muted/30 py-8">
			<div className="px-10">
				{/* Show More Link */}
				<div className="flex items-center justify-center mb-6">
					<button
						type="button"
						onClick={onShowMore}
						className="flex items-center gap-1 font-montserrat text-foreground font-semibold text-lg hover:text-foreground transition-colors"
					>
						<span>Ko'proq ko'rsatish</span>
						<ChevronDown className="size-5" />
					</button>
				</div>

				{/* Carousel */}
				<Carousel
					opts={{
						align: "start",
						loop: true,
					}}
					className="w-full"
				>
					{/* Title and Navigation */}
					<div className="flex items-center justify-between mb-6">
						<h2 className="text-xl font-semibold text-foreground">{title}</h2>
						<div className="flex gap-2">
							<CarouselPrevious className="static translate-y-0 size-9 rounded-full border border-border/50" />
							<CarouselNext className="static translate-y-0 size-9 rounded-full border border-border/50" />
						</div>
					</div>

					<CarouselContent className="-ml-4">
						{specialists.map((specialist) => (
							<CarouselItem
								key={specialist.id}
								className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4"
							>
								<ExpertCard
									className="border border-border/50 bg-background"
									{...specialist}
									onClick={() => navigate(`/specialists/${specialist.id}`)}
									actions={{
										onChat: (id) => console.log("Chat:", id),
										onCall: (id) => console.log("Call:", id),
									}}
								/>
							</CarouselItem>
						))}
					</CarouselContent>
				</Carousel>
			</div>
		</div>
	);
}
