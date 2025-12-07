import Specialists from "./specialists";
import SymptomsCarousel from "./symptoms-carousel";

const SymptomsSection = () => {
	return (
		<div className="w-full flex flex-col gap-5">
			<SymptomsCarousel />
			<Specialists />
		</div>
	);
};

export default SymptomsSection;
