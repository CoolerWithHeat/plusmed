
export const APPOINTMENT_DURATION_OPTIONS = [5, 10, 15, 20, 25, 30] as const;


export const TIME_SLOT_INTERVAL_MINUTES = 30;


export const CAROUSEL_NAV_BUTTON_CLASSES = {
	base: "w-10 h-10 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full z-30 py-5",
	small: "w-8 h-8 p-0 bg-[hsl(349,43%,85%)] shadow-none hover:shadow-none rounded-full z-30",
} as const;


export const CAROUSEL_ITEM_CLASSES = {
	wrapper: "-ml-2",
	item: "pl-2",
} as const;


export const MONTH_SHORT_UZ = [
	"Yan",
	"Fev",
	"Mar",
	"Apr",
	"May",
	"Iyun",
	"Iyul",
	"Avg",
	"Sen",
	"Okt",
	"Noy",
	"Dek",
] as const;


export const DAY_SHORT_UZ = ["Yak", "Dush", "Sesh", "Chor", "Pay", "Jum", "Shan"] as const;
