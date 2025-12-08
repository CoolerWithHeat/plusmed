import { useTranslation } from "react-i18next";
import { H3 } from "../../../components/typography";
import { Button } from "../../../components/ui";

const OnlineConsultation = () => {
	const { t } = useTranslation();
	return (
		<div className="w-full flex flex-col items-center relative">
			<H3 className="font-montserrat uppercase leading-10">
				ONLAYN MASLAHAT XIZMATIDAN FOYDALANISH USULLARI
			</H3>
			<div className="absolute top-14 -z-10 w-full rounded-half h-200 sm:h-[250px] md:h-[300px] lg:h-500 xl:h-[620px] bg-gradient-to-b from-vibe-pure-pink to-background" />
			<div className="w-full lg:h-[1000px] flex lg:items-center flex-col-reverse lg:flex-row relative container">
				<div className="w-full lg:w-2/5 h-full flex items-center justify-center">
					<div className="w-1/2 h-1/2 flex gap-4 flex-col">
						<h1 className="font-montserrat font-bold">Voice & Video Calls</h1>
						<p className="leading-7">
							Connect with your doctor through high-quality audio or video when you
							need a consultation — without visiting the clinic.
						</p>
						<Button className="border border-primary rounded-full bg-primary uppercase h-16 font-montserrat px-10 font-medium">
							{t("landing-parts.hero.cta")}
						</Button>
					</div>
				</div>

				<div className="w-full lg:w-3/5 h-full border-black relative">
					<img
						src="/icons/iphone16pro.svg"
						alt=""
						className="absolute -top-4 left-0"
					/>
					<img
						src="/icons/background_image.svg"
						alt=""
						className="absolute -top-28"
					/>
				</div>
			</div>
		</div>
	);
};

export default OnlineConsultation;
