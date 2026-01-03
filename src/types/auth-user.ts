import type { UserRole } from "@/config/configure-route";
import type { IVitals } from "./_authenticated/settings";

export type ActivityType = "Councellor" | "Doctor" | string;

export type Speciality = "Gynecologist" | "Pediatrician" | string;

export type DoctorEducationLevel =
	| "doctor"
	| "candidate"
	| "professor"
	| "dotsent"
	| "category_the_highest";

export interface UserInfo {
	accountNo?: string;
	email?: string;
	role?: UserRole;
	exp?: number;

	id?: number;
	fullName?: string;
	aboutSelf?: string;

	activityType?: ActivityType;
	speciality?: Speciality[];
	doctorEducationLevels?: DoctorEducationLevel[];

	gender?: number;
	dob?: string;

	experience?: number;
	fee?: number;
	oldFee?: number;

	mobileNumber?: string;

	city?: string;
	street1?: string;

	language?: string;
	consultationLanguages?: string[];

	certificate?: string;
	profileImageUrl?: string;

	isActive?: boolean;
	isLeader?: boolean;
	isOnline?: boolean;
	isOTPVerified?: boolean;

	message?: string;

	isOffline?: boolean;

	education?: string;
	workPlaces?: string;

	doctorEducationLevelsMap?: Array<{
		value?: string;
		label?: string;
	}>;

	vitals?: IVitals;

	sharedUserCount?: number;
	sharedUserTransactionCount?: number;

	balance?: number;
}
