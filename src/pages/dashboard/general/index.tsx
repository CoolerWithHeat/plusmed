import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ExpertCard } from "@/components/common/experts-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { experts } from "@/mock-data";
import Carousels from "@/pages/main-landing/_components/carousels";
import GeneralStats from "./_components/general-stats";
import UserDialogram from "./_components/user-diogram";

export default function GeneralDashboardStats() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	return (
		<div className="space-y-8">
			<div className="w-full h-96  lg:h-52 xl:h-40 rounded-2xl bg-[hsl(219,52%,10%)] relative">
				<div className="absolute inset-0 flex justify-between items-start">
					<div className="w-64 h-6 rounded-half bg-gradient-to-b from-white/20 to-white blur-2xl"></div>
					<div className="w-full h-6 rounded-half bg-gradient-to-b from-white to-white/50 blur-2xl"></div>
					<div className="relative rounded-half">
						<div className=" rounded-half absolute -inset-6 bg-gradient-to-b from-white/80 to-white/60  blur-3xl w-[70px] h-[190px] -rotate-45"></div>
						<img
							src="/images/stat-vector.svg"
							alt=""
							className="relative w-20 h-40"
						/>
					</div>
				</div>

				<div className="relative z-10 text-white flex flex-col lg:flex-row justify-between items-start lg:items-center  px-10 py-7  space-y-6 lg:space-y-0 ">
					<div className="flex gap-3">
						<Avatar className="w-20 h-20">
							<AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
							<AvatarFallback>CN</AvatarFallback>
						</Avatar>
						<GeneralStats />
					</div>

					<UserDialogram
						userInfo={{
							bloodPressure: 20,
							heartRate: 10,
							height: 200,
							weight: 200,
						}}
					/>

					<div className="flex flex-col lg:text-end justify-start lg:justify-end gap-2">
						<p className="text-sm text-[#FFFFFFB2]">
							{t("dashboard.general.balans")}
						</p>
						<span className="text-3xl">450,000 UZS</span>
						<button
							type="button"
							className="w-100 rounded-sm bg-white h-8 text-black text-sm font-semibold"
						>
							{t("dashboard.general.recharge")}
						</button>
					</div>
				</div>
			</div>

			<div className="space-y-2 mx-5">
				<h2 className="text-xl font-semibold font-montserrat">
					{t("dashboard.general.quick")}
				</h2>
				<Carousels />
			</div>

			<div className="space-y-4">
				<h2 className="text-xl font-semibold font-montserrat">
					{t("dashboard.general.doctors")}
				</h2>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
					{experts.map((expert) => (
						<ExpertCard
							expertInfo={{
								id: Number(expert.id),
								fullName: expert.name,
								profileImageUrl: expert.avatar,
								rating: Number(expert.rating),
								speciality: [expert.direction || ""],
								experience: expert.experience ? parseInt(expert.experience) : 0,
								fee: expert.priceLabel ? parseInt(expert.priceLabel.split(" ")[0]) : 0,
							}}
							className="border border-[rgba(0, 13, 36, 0.1)]"
							key={expert.id}
							onClick={() => navigate(`/specialists/${expert.id}`)}
							actions={{
								onChat: (id) => console.log("Chat:", id),
								onCall: (id) => console.log("Call:", id),
							}}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
