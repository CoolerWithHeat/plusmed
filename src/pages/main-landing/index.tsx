import Hero from "./_components/hero";
import SymptomsSection from "./_components/symptoms";

export default function MainLanding() {
	return (
		<div className="flex flex-col gap-5">
			<Hero />
			<SymptomsSection />
		</div>
	);
}
