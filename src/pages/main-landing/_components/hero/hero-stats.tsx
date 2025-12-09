import { useTranslation } from "react-i18next";
import { AppStore } from "@/components/icons/app-store";
import { PlayMarket } from "@/components/icons/playmarket";
import { APPSTORE_URL, PLAYSTORE_URL } from "@/constants/external-links";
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
		<div className="flex md:flex-row flex-col items-center rounded-xs justify-between container mx-auto h-full">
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

			<div className="flex flex-row items-center gap-4">
				<button
					onClick={() => openLink(PLAYSTORE_URL)}
					type="button"
					className="h-12 w-full border border-foreground px-2 py-2 rounded-xl flex items-center justify-center gap-2 transition"
				>
					<PlayMarket width={30} height={30} fill="black" />
					<span className="text-sm font-semibold">PlayMarket</span>
				</button>

				<button
					onClick={() => openLink(APPSTORE_URL)}
					type="button"
					className="h-12 w-full border border-foreground rounded-xl px-4 py-2 flex items-center justify-center gap-2 transition"
				>
					<AppStore width={30} height={30} fill="black" />
					<span className="text-sm font-semibold">AppStore</span>
				</button>
			</div>
		</div>
	);
}
