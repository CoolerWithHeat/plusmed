import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormMessage,
} from "@/components/ui/form";
import { type IOtpValidationSchema, verifyOtpSchema } from "./otp/schema";
import { VerifyOtpService } from "@/services/auth/otp";
import { AuthLoginStatusCodeEnum } from "@/enums/auth";
import { toast } from "sonner";
import { setAuthToken } from "@/utils/token-service";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { useAuthStore } from "@/stores/auth-store";
import { handleLoginSubmitUtil, handleVerifyOtpSubmitUtil } from "@/utils/auth";
import { useVerifycationExpired } from "@/hooks/use-verification-expired";
import type { AuthSchemaType } from "./login/schema";

const { useVerifyOtp } = new VerifyOtpService();
const { clear, saveUserInfo } = new TempRegisteredUserStorage()

const VerfyOtp = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();
	const { auth: { setAccessToken } } = useAuthStore()

	const { timeLeft, isExpired, restart } = useVerifycationExpired(150);

	const form = useForm<IOtpValidationSchema>({
		mode: "onSubmit",
		resolver: zodResolver(verifyOtpSchema(t)),
	});

	const { mutateAsync } = useVerifyOtp();

	const tempRegisterData =
		localStorage.getItem("tempRegistredUser") &&
		JSON.parse(localStorage.getItem("tempRegistredUser") as string);

	const mobileNumber = tempRegisterData?.mobilePhoneNumber;

	function onVerifyOtpSubmit(values: IOtpValidationSchema) {
		handleVerifyOtpSubmitUtil(values, {
			mutateAsync,
			mobileNumber,
			toast,
			navigate,
			setAuthToken,
			setAccessToken,
			saveUserInfo,
			clear,
		});
	}

	function onResetOtpSubmit(values: IOtpValidationSchema) {
		const isSend = handleVerifyOtpSubmitUtil(values, {
			mutateAsync,
			mobileNumber,
			toast,
			navigate,
			setAuthToken,
			setAccessToken,
			saveUserInfo,
			clear,
			isReset: true
		});

		if (isSend) restart()
	}
	const [descriptionStart, descriptionEnd] = t('auth.verfy_otp.text', { returnObjects: true }) as string[]

	return (
		<div className="max-w-350 xl:w-350 mx-auto p-0 flex flex-col space-y-3">
			<h3 className="text-xl font-semibold leading-6">{t("auth.verfy_otp.title")}</h3>
			<p className="text-xs font-medium text-foreground">
				{descriptionStart}{" "}
				<span className="text-primary">
					{mobileNumber.replace(mobileNumber.slice(0, 9), "***")}
				</span>{" "}
				{descriptionEnd}
			</p>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onVerifyOtpSubmit)}>
					<FormField
						control={form.control}
						name="otp"
						render={({ field }) => (
							<FormItem className="flex flex-col items-center">
								<FormControl className="mb-5">
									<Input
										type="text"
										placeholder="Enter code"
										className="w-full text-start tracking-widest"
										{...field}
										disabled={isExpired}
									/>
								</FormControl>

								<FormMessage className="text-sm font-medium" />
							</FormItem>
						)}
					/>
					<p className="text-center text-sm">
						{t("auth.verfy_otp.expatriateTime")} <strong>{timeLeft}</strong>
					</p>
					<div className="space-y-2 mt-6">
						<Button
							onClick={() => navigate("")}
							size={"xl"}
							className="w-full rounded-xl text-base font-semibold"
							type="submit"
						>
							{t("auth.verfy_otp.verify_button")}
						</Button>
					</div>
				</form>
				{
					isExpired && (
						<Button
							size={"xl"}
							className="w-full rounded-xl text-base font-semibold"
							variant={"ghost"}
							onClick={() => onResetOtpSubmit(form.getValues())}
							type={"button"}
						>
							Qayta yuborish
						</Button>
					)
				}
			</Form>
		</div>
	);
};

export default VerfyOtp;
