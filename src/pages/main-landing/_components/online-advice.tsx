import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import twentyforSupport from "@/assets/online-advice/phone-employer.png";
import inAppMesssageImg from "@/assets/online-advice/phone-monitoring.png";
import { Button } from "@/components";
import { H3 } from "@/components/typography";

const OnlineAdvice = () => {
	const [active, setActive] = useState(0);
	const { t } = useTranslation();
	
	
	const slides = [
		{
			title: t("landing-parts.onlineAdvice.slides.slide1.title"),
			description: t("landing-parts.onlineAdvice.slides.slide1.description"),
			phone: inAppMesssageImg,
		},
		{
			title: t("landing-parts.onlineAdvice.slides.slide2.title"),
			description: t("landing-parts.onlineAdvice.slides.slide2.description"),
			phone: twentyforSupport,
		},
	];

	const prev = () => {
		setActive((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
	};

	const next = () => {
		setActive((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
	};

	const { title, description, phone } = slides[active];

	return (
		<div className="overflow-hidden flex flex-col relative gap-5 justify-center items-center xl:h-900 h-full py-6">
			<H3 className="font-montserrat uppercase leading-10">
				{t("landing-parts.online-consulution.ways-to-use-online-consultation")}
			</H3>
			<div className="container mx-auto">
				<div className="flex flex-col-reverse lg:flex-row items-center">
					<div
						className="
  flex flex-col justify-center 
  items-start
  w-full lg:w-2/5 xl:w-2/3
  text-left
  min-h-[420px] lg:min-h-[500px] 
  px-4 lg:px-8
"
					>
						<h1 className="text-lg sm:text-xl font-bold mb-3 md:mb-4">{title}</h1>
						<p className="mb-6 md:mb-8 text-sm sm:text-base text-gray-600 leading-relaxed xl:w-400 w-full">
							{description}
						</p>

						<div className="flex items-center justify-center lg:justify-start gap-3 mb-6 md:mb-8">
							<Button
								onClick={prev}
								variant="customizable"
								className="rounded-full w-10 h-10 p-0 text-primary bg-[hsl(348,81%,94%)]"
							>
								<ChevronLeft className="w-5 h-5" />
							</Button>

							<Button
								onClick={next}
								variant="customizable"
								className="rounded-full w-10 h-10 p-0 text-primary bg-[hsl(348,81%,94%)]"
							>
								<ChevronRight className="w-5 h-5" />
							</Button>
						</div>

						<Button className="border border-primary rounded-full bg-primary uppercase h-[60px] max-h-[60px] font-montserrat font-semibold text-base px-8">
							{t("landing-parts.hero.cta")}
						</Button>
					</div>

					<div className="relative w-full lg:w-3/5 xl:w-3/4 flex justify-center lg:justify-end">
						<div
							className="relative w-full h-500 sm:h-600 md:h-700 lg:h-800 xl:h-700
                  overflow-hidden z-10 flex items-center justify-center"
						>
							<img
								key={phone}
								className="w-full h-full object-contain transition-all duration-500"
								src={phone}
								alt="phone"
								draggable={false}
							/>
							<div className="absolute inset-x-0 bottom-0 h-48 sm:h-56 bg-gradient-to-t from-white via-white/90 to-transparent z-20" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default OnlineAdvice;
