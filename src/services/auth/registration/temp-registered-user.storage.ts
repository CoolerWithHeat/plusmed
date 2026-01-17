import type { VerifiedOtpResponse } from "../otp";

export interface TempRegisteredUser {
	mobilePhoneNumber: string;
	registeredDate?: string | number;
	expireDate?: number;
	isPatient?: boolean;
}

const STORAGE_KEY = "tempRegistredUser";

export class TempRegisteredUserStorage {
	save(user: TempRegisteredUser): void {
		if (typeof window === "undefined") return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
	}

	get tempRegisteredUser(): TempRegisteredUser | null {
		if (typeof window === "undefined") return null;
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		try {
			return JSON.parse(raw) as TempRegisteredUser;
		} catch {
			return null;
		}
	}

	saveUserInfo(user: VerifiedOtpResponse) {
		localStorage.setItem("logined_user", JSON.stringify(user));
	}

	getUserInfo(): VerifiedOtpResponse | null {
		if (typeof window === "undefined") return null;
		const raw = localStorage.getItem("logined_user");
		if (!raw) return null;
		try {
			return JSON.parse(raw) as VerifiedOtpResponse;
		} catch {
			return null;
		}
	}

	clear(): void {
		if (typeof window === "undefined") return;
		localStorage.removeItem(STORAGE_KEY);
	}

	removeUserInfo(): void {
		if (typeof window === "undefined") return;
		localStorage.setItem("logined_user", JSON.stringify({}));
	}
}
