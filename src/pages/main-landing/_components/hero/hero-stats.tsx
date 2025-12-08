import { useTranslation } from "react-i18next";
import { AppStore } from "@/components/icons/app-store";
import { PlayMarket } from "@/components/icons/playmarket";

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
		<div className="flex items-center rounded-xs justify-between container">
			<div className="flex items-center gap-16">
				{stats?.map((stat, index) => {
					return (
						<div key={index} className="space-y-2">
							<h2 className="text-primary font-bold text-3xl">{stat.value}+</h2>
							<p className="text-[hsla(218, 100%, 7%, 1)] font-montserrat text-base">{stat.label}</p>
						</div>
					);
				})}
			</div>

			<div className="flex items-center gap-4">
				<button
					type="button"
					className="h-12 border border-black rounded-xl px-4 py-2.5 flex items-center justify-center gap-2 transition "
				>
					<PlayMarket width={34} height={34} fill="black" />
					<span className="text-sm font-semibold">PlayMarket</span>
				</button>

				<button
					type="button"
					className="h-12 border border-black rounded-xl px-4 py-2.5 flex items-center justify-center gap-2 transition"
				>
					<AppStore width={34} height={34} fill="black" />
					<span className="text-sm font-semibold">AppStore</span>
				</button>
			</div>
		</div>
	);
}
