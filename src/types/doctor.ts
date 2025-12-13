export interface Doctor {
	id: number;
	fullName: string;
	gender: "1" | string; // "1" appears to be male, but keeping as string for flexibility
	fee: number;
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
	specialityImages: (string | null)[];
	appVersion: string;
	hardwareInfo: string;
	platform: "ANDROID" | "IOS" | string;
	clientOs: string; // Could be parsed as number if always numeric version
}

// For better type safety with known values:
export type ConsultationLanguage = "ru" | "uz" | "en";
export type Platform = "ANDROID" | "IOS";

export interface StrictDoctor {
	id: number;
	fullName: string;
	gender: "1" | "0"; // Assuming "1" for male, "0" for female
	fee: number;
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
	doctorList: Array<Doctor>;
	maxPrice: number;
	minPrice: number;
	reviewCount: number;
	size: number;
	sizeByAboutSelf: number;
	totalElements: number;
	totalPages: number;
    doctorListByAboutSelf: Array<string>
}
