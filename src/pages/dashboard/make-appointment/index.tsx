import { Input } from "@/components";
import { MessageCircleMore, Search } from "lucide-react";
import { useState } from "react";

const TABS = [
	"So'rovlar",
	"Kelgusi",
	"Rad etilgan",
	"Bekor qilingan",
	"O'tgan",
	"Barcha",
] as const;

type TabType = (typeof TABS)[number];

export default function MakeAppointmentPage() {
	const [active, setActive] = useState<TabType>("So'rovlar");
	return (
		<div className="bg-white border border-gray-200 p-4 rounded-xl space-y-5">
			<div className="flex justify-between">
				<form className="relative w-[324px]">
					<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
					<Input
						placeholder="Shifokor qidirish"
						className="pl-10 h-11 rounded-xl bg-muted border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
					/>
				</form>

				<div className="relative flex bg-gray-100 rounded-xl p-1 w-[650px] flex-nowrap">
					<div
						className="absolute top-1 left-1 h-[calc(100%-0.5rem)] bg-white rounded-lg transition-transform duration-300"
						style={{
							width: `${100 / TABS.length}%`,
							transform: `translateX(${TABS.indexOf(active) * 100}%)`,
						}}
					/>

					{TABS.map((tab) => (
						<button
							type="button"
							key={tab}
							onClick={() => setActive(tab)}
							className={`relative  flex-1 py-2 text-sm whitespace-nowrap
        ${active === tab ? "text-black" : "text-gray-500"}`}
						>
							{tab}
						</button>
					))}
				</div>
			</div>

			<div className="grid grid-cols-4 gap-3">
				<div className="border border-gray-200 rounded-xl p-3 space-y-3">
					<div className="flex justify-between items-center ">
						<img
							className="w-24 h-24 rounded-lg"
							src="https://fastly.picsum.photos/id/58/1280/853.jpg?hmac=YO3QnOm9TpyM5DqsJjoM4CHg8oIq4cMWLpd9ALoP908"
							alt="Фото"
						/>
						<div className="space-y-2">
							<h2 className="text-lg font-semibold">Dr. Prem Sharma</h2>
							<p className="text-sm text-gray-400">Today | 16:00 PM</p>
							<p className="text-sm font-semibold text-primary">Upcoming</p>
						</div>
						<div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center">
							<MessageCircleMore className="text-primary" />
						</div>
					</div>
					{/* <div className="border-t border-gray-200"></div>
		  <div className="flex justify-between">
			<button type="button" className="flex justify-center items-center border border-primary text-primary rounded-lg p-2">Cancel Appointment</button>
			<button type="button" className="flex justify-center items-center bg-primary text-white rounded-lg p-2">Reschedule</button>
		  </div> */}
				</div>
			</div>
		</div>
	);
}
