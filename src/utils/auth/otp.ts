import { AxiosError } from "axios";
import { toast } from "sonner";
import type {
	IVerifyOtpParams,
	IVerifyOtpResponse,
	VerifiedOtpResponse,
} from "@/services/auth/otp";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { StatusCodeEnum } from "../../enums/status-code";
import { queryClient } from "@/providers/global-provider";
import type { UserInfo } from "@/types/auth-user";

interface VerifyOtpDeps {
	mutateAsync: (data: IVerifyOtpParams) => Promise<IVerifyOtpResponse>;
	mobileNumber: string;
	navigate: (path: string) => void;
	setAuthToken: (t: string) => void;
	setAccessToken: (t: string) => void;
	saveUserInfo: (d: VerifiedOtpResponse) => void;
	clear: () => void;
	setUser: (user: UserInfo | null) => void
}

export async function handleVerifyOtpSubmitUtil(
	values: { otp: string },
	deps: VerifyOtpDeps,
): Promise<boolean> {
	const {
		mutateAsync,
		mobileNumber,
		navigate,
		setAuthToken,
		setAccessToken,
		saveUserInfo,
		clear,
		setUser
	} = deps;

	try {
		const res = await mutateAsync({
			mobileNumber,
			otp: values.otp,
			recaptchaToken: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
		});

		if (res.statusName === "user_wrong_otp") {
			toast.warning(res.message || "Wrong OTP code!");
			return false;
		}

		if (res.statusName === "user_logged_in") {
			setAuthToken(res?.data?.token as string);
			setAccessToken(res?.data?.token as string);
			const tempRegisteredUser = new TempRegisteredUserStorage().tempRegisteredUser;
			saveUserInfo({
				...res?.data,
				role: !tempRegisteredUser?.isPatient ? "doctor" : "patient",
			});
			clear();
			queryClient?.invalidateQueries({ queryKey: ['user-info'] });
			queryClient.invalidateQueries({ queryKey: ['register-patient'] });
			toast.success(res.message || "Successfully login!");
			navigate("/dashboard/general");
			setUser({
				...res?.data,
				role: !tempRegisteredUser?.isPatient ? "doctor" : "patient",
			} as UserInfo);
			return true;
		}

		if (res.statusName === "user_not_registered") {
			clear();
			toast.error(res.message || "User cannot login!");
			navigate("/auth/sign-up");
			return false;
		}

		return false;
	} catch (error) {
		console.error("Verify OTP error:", error);
		toast.error("OTP verification failed");

		if (error instanceof AxiosError) {
			if (
				error?.response?.data?.statusName === StatusCodeEnum.code_has_been_expired
			) {
				toast.error(error?.response?.data?.message || "Code has been expired!");
			}
		}

		return false;
	}
}
