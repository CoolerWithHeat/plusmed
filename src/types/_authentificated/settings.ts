export interface UpdateUserChangeParams {
	fullName: string;
	dob: string; // "DD.MM.YYYY" formatida
	email: string;
	experience: number;
	fee: number;
	education: string;
	aboutSelf: string;
	workPlaces: string;
	doctorEducationLevels: string[]; // "doctor" | "candidate" | "professor" | "dotsent"
	consultationLanguages: string[]; // "ru" | "uz" | "en"
	city: string;
	isChatMoney: boolean;
	gender: "0" | "1"; // "0" - female, "1" - male
	image?: string | null; // optional, profileImageUrl
	mobileNumber: string;
	profileImageUrl?: string;
}

export interface IVitals {
	blood_pressure?: string;
	blood_pressure2?: string;
	bmi?: string;
	familyMemberId?: string;
	heart_beat?: string;
	height?: string;
	weight?: string;
}
