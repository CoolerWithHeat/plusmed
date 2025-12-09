import Specialists from "./specialists";
import SymptomsCarousel from "./symptoms-carousel";

const SymptomsSection = () => {
	return (
		<div className="w-full flex flex-col gap-5 relative items-center">
			<div 
				className="absolute top-0 -z-10 w-full rounded-half h-200 sm:h-250 md:h-300 lg:h-500 xl:h-600 bg-gradient-to-b from-vibe-pure-pink to-background"
			/>
			<SymptomsCarousel />
			<Specialists />
		</div>
	);
};

export default SymptomsSection;
