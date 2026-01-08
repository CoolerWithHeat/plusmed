export interface Doctor {
	id: number;
	fullName: string;
	gender: "0" | "1" | string; // "1" = male, "0" = female. Use mapGender() from @/components/common/gender-mapper to convert
	fee: number;
	oldFee?: number; // Original price before discount (optional)
	speciality: string[];
	specialityCodes: (
		| "surgeon"
		| "kovidolog"
		| "phlebologist"
		| "plastic_surgeon"
		| string
	)[];
	activityType: "Councellor" | string; // Note: "Councellor" might be typo for "Counselor"
	aboutSelf: string;
	experience: number;
	certificate: string;
	street1: string;
	profileImageUrl: string;
	isOnline: boolean;
	inBackground: boolean;
	rating: number;
	age: number;
	workPlaces: string;
	education: string;
	doctorEducationLevels: unknown[]; // Empty array in example
	consultationLanguages: ("ru" | "uz" | "en" | string)[];
	lastAccessTime: string; // ISO 8601 format
	isFavoriteDoctor: boolean;
	isLeader: boolean;
	ratingCount: number;
	allRatingCount: Array<{ count: number; rating: number }>;
	specialityImages: (string | null)[];
	appVersion: string;
	hardwareInfo: string;
	platform: "ANDROID" | "IOS" | string;
	lastUpdatedDate: string;
	clientOs: string; // Could be parsed as number if always numeric version
	mobileNumber?: string;
	sharedUserCount: number;
	sharedUserTransactionCount: number;
	balance: number;
	dob: string;
	email: string;
	patientId?: number;
}

// For better type safety with known values:
export type ConsultationLanguage = "ru" | "uz" | "en";
export type Platform = "ANDROID" | "IOS";

export interface StrictDoctor {
	id: number;
	fullName: string;
	gender: "0" | "1"; // "1" = male, "0" = female. Use mapGender() from @/components/common/gender-mapper
	fee: number;
	oldFee?: number; // Original price before discount (optional)
	speciality: string[];
	specialityCodes: string[];
	activityType: string;
	aboutSelf: string;
	experience: number;
	certificate: string;
	street1: string;
	profileImageUrl: string;
	isOnline: boolean;
	inBackground: boolean;
	rating: number;
	age: number;
	workPlaces: string;
	education: string;
	doctorEducationLevels: unknown[];
	consultationLanguages: ConsultationLanguage[];
	lastAccessTime: string;
	isFavoriteDoctor: boolean;
	isLeader: boolean;
	ratingCount: number;
	specialityImages: (string | null)[];
	appVersion: string;
	hardwareInfo: string;
	platform: Platform;
	clientOs: string;
}

export interface GetDoctorsResponse {
	doctorList?: Array<Doctor>;
	maxPrice?: number;
	minPrice?: number;
	reviewCount?: number;
	size?: number;
	sizeByAboutSelf?: number;
	totalElements?: number;
	totalPages?: number;
	doctorListByAboutSelf?: Array<string>;
	page?: number | string;
}
