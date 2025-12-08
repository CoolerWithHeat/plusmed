import heroStat from "@/assets/hero-stat.svg";
import vector from "@/assets/vector.svg";
import { Button } from "@/components/ui";

const Hero = () => {
	return (
		<section className="relative min-h-[calc(100vh-100px)] overflow-hidden bg-background flex flex-col justify-center">
			<div className="flex justify-center items-center">
				<div className="relative w-96 h-96 flex-shrink-1">
					<img
						src={vector}
						alt="vector"
						className="w-full h-full object-contaixn object-left"
					/>
				</div>

				<div className="flex items-start gap-4 flex-col">
					<h1 className="text-primary font-bold text-7xl leading-tight">
						Zamonaviy Tibbiyot Sizning Qo'lingizda
					</h1>
					<span className="text-[hsla(218, 100%, 7%, 1)] font-montserrat leading-7 font-medium">
						Mutaxassislar bilan Internet orqali videoqo'ng'iroq formatida
						to'g'ridan-to'g'ri bog'lanish imkoniyati. Xuddi an'anaviy qabuldagidek,
						yuzma-yuz muloqot qiling.
					</span>

					<Button size="xl" className="uppercase rounded-3xl text-base h-14">
						Shifokor qabuliga yozilish
					</Button>
				</div>
				<div className=" justify-between items-center hidden md:flex w-2/3">
					<img className="" src={heroStat} alt="group svg" />
				</div>
			</div>
		</section>
	);
};

export default Hero;
