import { PlayMarket } from "@/components/icons/playmarket";
import heroStat from "@/assets/hero-stat.svg";
import vector from "@/assets/vector-half.svg";
import { useTranslation } from "react-i18next";
import { AppStore } from "@/components/icons/app-store";

const Hero = () => {
	const { t } = useTranslation();

	return (
		<div>
			<div className='flex items-center justify-between gap-10 my-5'>
				<div className='relative w-96 h-96 flex-shrink-1'>
					<img
						src={vector}
						alt='vector'
						className='w-full h-full object-contain object-left'
					/>
				</div>

				<div className='flex flex-col items-start text-left max-w-md'>
					<h1 className='text-primary text-4xl font-bold min-w-[400px]'>
						{t("landing-parts.hero.title")}
					</h1>

					<span className='my-4 mb-11 min-w-[400px] font-bold text-gray-600'>
						{t("landing-parts.hero.description")}
					</span>

					<div className='pt-6'>
						<a
							href='#'
							target='_blank'
							rel='noopener noreferrer'
							className='border border-primary rounded-full bg-primary text-white px-6 py-3 inline-block'>
							{t("landing-parts.hero.cta")}
						</a>
					</div>
				</div>

				<div className='items-center hidden md:flex w-2/3'>
					<img src={heroStat} alt='hero-stat' />
				</div>
			</div>

			<div className='flex justify-around'>
				<div>
					<h1 className='text-primary text-4xl'>400+</h1>
					<span>Shifokorlar</span>
				</div>

				<div>
					<h1 className='text-primary text-4xl'>100 000+</h1>
					<span>Foydalanuvchilar</span>
				</div>

				<div className='flex gap-5'>
					<button className='w-full h-14 border border-black rounded-lg px-4 py-2 flex items-center justify-center gap-2'>
						<PlayMarket fill="black" />
						<span className='text-sm font-semibold'>PlayMarket</span>
					</button>

					<button className='w-full h-14 border border-black rounded-lg px-4 py-2 flex items-center justify-center gap-2'>
						<AppStore fill="black" />
						<span className='text-sm font-semibold'>AppStore</span>
					</button>
				</div>
			</div>
		</div>
	);
};

export default Hero;
