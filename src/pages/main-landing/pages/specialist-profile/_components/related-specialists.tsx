import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { AuthModal } from "@/components/auth-require/auth-dialog";
import {
	ExpertCard,
	ExpertCardSkeleton,
} from "@/components/common/experts-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { useAuthStore } from "@/stores/auth-store";
import type { Doctor } from "@/types/doctor";

interface RelatedSpecialistsProps {
	title?: string;
	specialists: Doctor[];
	isLoading?: boolean;
	specialtyName?: string;
}

export function RelatedSpecialists({
	title,
	specialists,
	isLoading = false,
	specialtyName,
}: RelatedSpecialistsProps) {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const {
		auth: { isAuthenticated },
	} = useAuthStore();
	const [showAuthModal, setShowAuthModal] = useState(false);

	// Build dynamic title using the specialty name
	const dynamicTitle = specialtyName
		? `${t("landing-parts.doctor-profile.related-specialists.prefix")} ${specialtyName.toLowerCase()} ${t("landing-parts.doctor-profile.related-specialists.suffix")}`
		: t("landing-parts.doctor-profile.related-specialists.title");

	const handleChat = (id: number) => {
		if (!isAuthenticated) {
			setShowAuthModal(true);
			return;
		}
		console.log("Chat:", id);
	};

	const handleCall = (id: number) => {
		if (!isAuthenticated) {
			setShowAuthModal(true);
			return;
		}
		console.log("Call:", id);
	};

	return (
		<div className="bg-background py-8">
			<div className="">
				<Carousel
					opts={{
						align: "start",
						loop: true,
					}}
					className="w-full"
				>
					<div className="flex items-center justify-between mb-6">
						<h2 className="text-lg font-semibold text-foreground">
							{title || dynamicTitle}
						</h2>
						<div className="flex gap-2">
							<CarouselPrevious
								iconSize={24}
								variant={"customizable"}
								className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full py-5"
							/>
							<CarouselNext
								iconSize={24}
								variant={"customizable"}
								className="static translate-y-0 w-10 h-10 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full py-5"
							/>
						</div>
					</div>

					<CarouselContent className="-ml-4">
						{isLoading
							? Array.from({ length: 4 }).map((_, index) => (
									<CarouselItem
										key={`skeleton-${index}`}
										className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4"
									>
										<ExpertCardSkeleton className="border border-border/50 bg-background" />
									</CarouselItem>
								))
							: specialists?.map((specialist) => (
									<CarouselItem
										key={specialist.id}
										className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4"
									>
										<ExpertCard
											className="border border-border/50 bg-background"
											expertInfo={specialist}
											onClick={() => navigate(`/specialists/${specialist.id}`)}
											actions={{
												onChat: handleChat,
												onCall: handleCall,
											}}
										/>
									</CarouselItem>
								))}
					</CarouselContent>
				</Carousel>
				<AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
			</div>
		</div>
	);
}
