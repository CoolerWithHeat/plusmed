import { useTranslation } from "react-i18next";
import { AppStore } from "@/components/icons/brand-icons/app-store";
import { PlayMarket } from "@/components/icons/brand-icons/playmarket";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/constants/external-links";
import { openLink } from "@/lib/utils";

export default function HeroStats() {
	const { t } = useTranslation();

	const stats = [
		{
			value: "400",
			label: t("navigationLinks.doctors"),
		},
		{
			value: "100 000",
			label: t("navigationLinks.users"),
		},
	];

	return (
		<div className="flex md:flex-row flex-col items-center gap-5 rounded-xs justify-between container mx-auto h-full">
			<div className="flex items-center gap-16">
				{stats?.map((stat, index) => {
					return (
						<div key={index} className="space-y-2">
							<h2 className="text-primary font-semibold text-3xl font-montserrat">
								{stat.value} +
							</h2>
							<p className="text-[hsla(218, 100%, 7%, 1)] font-montserrat font-medium leading-7 text-base">
								{stat.label}
							</p>
						</div>
					);
				})}
			</div>

			<div className="flex sm:flex-row items-center sm:gap-10 gap-5 flex-col w-full sm:w-max">
				<button
					onClick={() => openLink(PLAY_STORE_URL)}
					type="button"
					className="h-12 w-full border border-foreground px-3 py-2 rounded-xl flex items-center justify-center gap-2.5 transition"
				>
					<PlayMarket width={27} height={27} className="fill-foreground" />
					<span className="sm:text-sm text-base font-semibold font-montserrat">
						PlayMarket
					</span>
				</button>

				<button
					onClick={() => openLink(APP_STORE_URL)}
					type="button"
					className="h-12 w-full border border-foreground px-3 py-2 rounded-xl flex items-center justify-center gap-2.5 transition"
				>
					<AppStore width={27} height={27} className="fill-foreground" />
					<span className="sm:text-sm text-base font-semibold font-montserrat">
						AppStore
					</span>
				</button>
			</div>
		</div>
	);
}
