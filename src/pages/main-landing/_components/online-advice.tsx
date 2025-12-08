import { ChevronLeft, ChevronRight } from "lucide-react";
import { memo, useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import upMockupPhone from "@/assets/online-advice/online-advice-adverting.svg";
import upMockupVector from "@/assets/online-advice/online-advice-vector.svg";
import { H3 } from "@/components/typography";
import { Button } from "@/components/ui";

interface SlideConfig {
	id: string;
	image?: string;
}

const SLIDES: SlideConfig[] = [
	{ id: "slide1" },
	{ id: "slide2" },
	{ id: "slide3" },
] as const;

const AUTO_ADVANCE_DELAY = 9000;

const SlideContent = memo(({ slideId }: { slideId: string }) => {
	const { t } = useTranslation();

	return (
		<>
			<h1 className="text-lg sm:text-xl font-bold mb-3 md:mb-4">
				{t(`landing-parts.onlineAdvice.slides.${slideId}.title`)}
			</h1>
			<p className="mb-6 md:mb-8 text-sm sm:text-base text-gray-600 leading-relaxed">
				{t(`landing-parts.onlineAdvice.slides.${slideId}.description`)}
			</p>
		</>
	);
});

SlideContent.displayName = "SlideContent";

const OnlineAdvice = () => {
	const { t } = useTranslation();
	const [activeIndex, setActiveIndex] = useState(0);

	const goToSlide = useCallback((index: number) => {
		setActiveIndex((index + SLIDES.length) % SLIDES.length);
	}, []);

	const goToPrev = useCallback(() => {
		goToSlide(activeIndex - 1);
	}, [activeIndex, goToSlide]);

	const goToNext = useCallback(() => {
		goToSlide(activeIndex + 1);
	}, [activeIndex, goToSlide]);

	useEffect(() => {
		if (SLIDES.length <= 1) return;

		const interval = setInterval(goToNext, AUTO_ADVANCE_DELAY);
		return () => clearInterval(interval);
	}, [goToNext]);

	const currentSlide = SLIDES[activeIndex];

	return (
		<div className="py-8 overflow-hidden">
			<H3 className="font-montserrat uppercase leading-10">
				{t("landing-parts.onlineAdvice.title")}
			</H3>

			<div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 container mx-auto">
				<div className="flex flex-col justify-center w-full text-center lg:text-left">
					<SlideContent slideId={currentSlide.id} />

					<div className="flex flex-col gap-4 mb-6 md:mb-8">
						<div className="flex items-center justify-center lg:justify-start gap-3">
							<Button
								onClick={goToPrev}
								variant="customizable"
								aria-label="Previous slide"
								className="rounded-full w-10 h-10 p-0 text-primary bg-[hsl(348,81%,94%)] hover:bg-[hsl(348,81%,88%)] transition-colors"
							>
								<ChevronLeft className="w-5 h-5" />
							</Button>

							<Button
								onClick={goToNext}
								variant="customizable"
								aria-label="Next slide"
								className="rounded-full w-10 h-10 p-0 text-primary bg-[hsl(348,81%,94%)] hover:bg-[hsl(348,81%,88%)] transition-colors"
							>
								<ChevronRight className="w-5 h-5" />
							</Button>
						</div>
					</div>

					<Link
						to="#"
						target="_blank"
						rel="noopener noreferrer"
						className="mx-auto lg:mx-0 bg-primary text-white font-medium px-6 sm:px-8 py-3 rounded-full inline-block w-max uppercase text-xs sm:text-sm tracking-wide hover:bg-primary/90 transition-colors text-center"
					>
						{t("landing-parts.onlineAdvice.cta")}
					</Link>
				</div>

				<div className="relative">
					<img
						className="absolute -right-40 sm:-right-48 lg:-right-32 top-48 -translate-y-1/2 w-500 sm:w-[550px] lg:w-700 z-0 pointer-events-none opacity-100"
						src={upMockupVector}
						alt="Decorative background"
					/>
					<div className="relative w-full max-w-[400px] lg:w-500 h-500 overflow-hidden z-10">
						<img
							className="absolute right-12 top-1/2 -translate-y-1/2 w-[260px] animate-fade-in"
							src={upMockupPhone}
							alt="App preview"
						/>
						<div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white via-white/90 to-transparent z-20" />
					</div>
				</div>
			</div>
		</div>
	);
};

export default OnlineAdvice;
