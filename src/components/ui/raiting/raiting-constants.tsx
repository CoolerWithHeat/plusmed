import { Star } from "lucide-react";

export const ratingVariants = {
	default: {
		full: "fill-current text-foreground",
		empty: "fill-transparent text-muted-foreground",
	},
	destructive: {
		full: "fill-current text-red-500",
		empty: "fill-transparent text-red-200",
	},
	yellow: {
		full: "fill-current text-yellow-400",
		empty: "fill-current text-gray-200",
	},
};

export const DEFAULT_PRECISION = 0.5;
export const DEFAULT_MAX_STARS = 5;
export const DEFAULT_STAR_SIZE = 20;
export const DEFAULT_ICON = <Star className="px-0.5" />;

export const checkPrecision = (precision: number) => {
	if (precision <= 0 || precision > 1) {
		console.error("Precision must be greater than 0 and less than 1");
		return false;
	}
	return true;
};
