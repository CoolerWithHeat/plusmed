import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PageWrapper from "@/components/common/page-wrapper";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Carousels from "@/pages/main-landing/_components/carousels";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { DoctorsAPI } from "@/services/docstors";
import { SpecialitiesAPI } from "@/services/specialities";
import type { Doctor } from "@/types/doctor";
import type { ISpecialities } from "@/types/specialities";
import DoctorCarousel from "./_components/doctor-carousel";
import GeneralStats from "./_components/general-stats";

const { getUserInfo } = new TempRegisteredUserStorage();
const { useGetAllSpecialities } = new SpecialitiesAPI();
const { useFetchFavouriteDoctors, useFetchLeaders, useGetMyDoctors } = new DoctorsAPI();

export default function GeneralDashboardStats() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const user = getUserInfo() ? JSON.parse(JSON.stringify(getUserInfo())) : null;

	const { data: specialties, isLoading } = useGetAllSpecialities();

	const {
		data: favoriteDoctors,
		isLoading: isLoadingFavorites,
		isFetched: isFavoritesFetched,
	} = useFetchFavouriteDoctors();

	const { data: leaderDoctorsData, isLoading: isLoadingLeaders } =
		useFetchLeaders(10, 1, true);

	const hasFavoriteDoctors = isFavoritesFetched && Array.isArray(favoriteDoctors) && favoriteDoctors.length > 0;

	const leaderDoctors: Doctor[] = leaderDoctorsData?.object && Array.isArray(leaderDoctorsData.object)
		? leaderDoctorsData.object
		: [];

	const displayDoctors: Doctor[] = hasFavoriteDoctors ? favoriteDoctors : leaderDoctors;
	const isDoctorsLoading = isLoadingFavorites || isLoadingLeaders;

	const { data: myDoctors } = useGetMyDoctors()
	console.log(myDoctors?.data);

	return (
		<PageWrapper className="space-y-8">
			<div className="w-full h-96  lg:h-52 xl:h-40 rounded-2xl bg-[hsl(219,52%,10%)] relative">
				<div className="absolute inset-0 flex justify-between items-start">
					<div className="w-64 h-6 rounded-half bg-gradient-to-b from-white/20 to-white blur-2xl"></div>
					<div className="w-full h-6 rounded-half bg-gradient-to-b from-white to-white/50 blur-2xl"></div>
					<div className="relative rounded-half">
						<div className=" rounded-half absolute -inset-6 bg-gradient-to-b from-white/80 to-white/60  blur-3xl w-[70px] h-[190px] -rotate-45"></div>
						<img
							src={"/images/stat-vector.svg"}
							alt=""
							className="relative w-20 h-40"
						/>
					</div>
				</div>

				<div className="relative z-10 text-white flex flex-col lg:flex-row justify-between items-start lg:items-center  px-10 py-7  space-y-6 lg:space-y-0 ">
					<div className="flex gap-3">
						<Avatar className="relative w-20 h-20 overflow-visible">
							<AvatarImage
								className={cn(
									"rounded-full",
									user?.isOnline ? "border-4 border-green-500" : "",
								)}
								src={user?.profileImageUrl || "https://github.com/shadcn.png"}
								alt="@shadcn"
							/>
							<AvatarFallback>CN</AvatarFallback>
							{user?.isOnline && (
								<Badge className="absolute bottom-0 right-2 w-[17.5px] h-[17.5px] rounded-full flex items-center justify-center font-montserrat bg-green-500" />
							)}
						</Avatar>
						<GeneralStats user={user} />
					</div>

					<div className="flex flex-col lg:text-end justify-start lg:justify-end gap-2">
						<p className="text-sm text-[#FFFFFFB2]">
							{t("dashboard.general.balans")}
						</p>
						<span className="text-3xl">450,000 UZS</span>
						<button
							type="button"
							className="w-100 rounded-sm bg-background h-8 text-black text-sm font-semibold"
							onClick={() => navigate("/dashboard/credit-cards")}
						>
							{t("dashboard.general.recharge")}
						</button>
					</div>
				</div>
			</div>

			<div className="space-y-2">
				<h2 className="text-xl font-semibold font-montserrat">
					{t("dashboard.general.quick")}
				</h2>
				<Carousels
					specialists={specialties?.data as Array<ISpecialities>}
					isLoading={isLoading}
					navPosition="top-right"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="text-xl font-semibold font-montserrat">
					{t("dashboard.general.doctors")}
				</h2>
				<DoctorCarousel doctors={displayDoctors} isLoading={isDoctorsLoading} />
			</div>
		</PageWrapper>
	);
}
