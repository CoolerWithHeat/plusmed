import { useTranslation } from "react-i18next";
import heroStat from "@/assets/hero-stat.svg";
import vectorHalf from "@/assets/vector-half.svg";
import { Button } from "@/components/ui";
import HeroStats from "./hero-stats";

const Hero = () => {
	const { t } = useTranslation();

	return (
		<>
			<div style={{ backgroundImage: `url(${vectorHalf})` }} className="min-h-[calc(100vh-100px)] flex flex-col justify-center overflow-hidden relative">
				<div className="flex items-center justify-between container mx-auto">
					<div className="flex flex-col items-start text-left w-2/3 gap-5 max-w-2xl">
						<h1 className="text-primary text-6xl leading-tight font-bold min-w-400">
							{t("landing-parts.hero.title")}
						</h1>

						<span className="min-w-400 font-medium text-[hsla(218, 100%, 7%, 1)] leading-7 font-montserrat">
							{t("landing-parts.hero.description")}
						</span>

						<div className="mt-3" />
						<Button className="border border-primary rounded-full bg-primary uppercase h-16 font-montserrat px-10 font-medium">
							{t("landing-parts.hero.cta")}
						</Button>
					</div>

					<div className="items-center hidden md:flex w-2/3 absolute -right-72">
						<img src={heroStat} alt="hero-stat" />
					</div>
				</div>
			</div>
			<div className="my-3">
			<HeroStats />
			</div>
		</>
	);
};

export default Hero;
