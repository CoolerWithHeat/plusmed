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
			<h1 className="text-xl font-bold ">
				{t(`landing-parts.onlineAdvice.slides.${slideId}.title`)}
			</h1>
			<p className="text-sm sm:text-base text-gray-600 leading-relaxed w-96">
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
		<div className="py-8 overflow-hidden container mx-auto">
			<H3 className="font-montserrat uppercase leading-10 ">
				{t("landing-parts.onlineAdvice.title")}
			</H3>

			<div className="flex items-center justify-between w-full">
				<div className="flex flex-col justify-start space-y-6 items-start">
					<SlideContent slideId={currentSlide.id} />

					<div className="flex flex-col ">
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

				<div className="relative w-800 h-800">
					<img
						className="absolute left-32 -top-20 inset-0 w-full h-full object-cover z-0 pointer-events-none"
						src={upMockupVector}
						alt="Vector background"
					/>

					<img
						className="relative  left-60 z-10  h-[600px] mt-32 pointer-events-none"
						src={upMockupPhone}
						alt=""
					/>
					<div className="absolute inset-x-0 bottom-0 left-60 h-72 bg-gradient-to-t from-white via-white/90 to-transparent z-20" />

				</div>
			</div>
		</div>
	);
};

export default OnlineAdvice;

