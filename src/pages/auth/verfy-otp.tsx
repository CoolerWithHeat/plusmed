import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Input} from "@/components";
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

const { useVerifyOtp } = new VerifyOtpService();
const { clear, saveUserInfo } = new TempRegisteredUserStorage()

const VerfyOtp = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();

	const [recaptchaToken, setRecaptchaToken] = useState<string>("");
	const [failedAttempts, setFailedAttempts] = useState<number>(0);
	const [time, setTime] = useState("00:00");

	const form = useForm<IOtpValidationSchema>({
		mode: "onChange",
		resolver: zodResolver(verifyOtpSchema(t)),
	});

	const { mutateAsync } = useVerifyOtp();

	const tempRegisterData =
		localStorage.getItem("tempRegistredUser") &&
		JSON.parse(localStorage.getItem("tempRegistredUser") as string);

	const mobileNumber = tempRegisterData?.mobilePhoneNumber;

	function onSubmit(values: IOtpValidationSchema) {
		mutateAsync(
			{
				mobileNumber: mobileNumber,
				otp: values.otp,
				recaptchaToken: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
			},
			{
				onSuccess: (res) => {
					console.log(res, "--- get otp res");
					if (res.statusName === AuthLoginStatusCodeEnum.user_wrong_otp) {
						toast.warning(res.message || "Wrong OTP code!");
						return;
					}

					if (res.statusName === AuthLoginStatusCodeEnum.user_logged_in) {
						setAuthToken(res.data?.token as string)
						clear()
						toast.success(res.message || "Successfully login!")
						saveUserInfo(res.data)
						navigate("/dashboard/general")
					}
				},
				onError: (err) => {
					console.log(err, "--- get otp err");
				},
			},
		);
	}

	return (
		<div className="max-w-350 xl:w-350 mx-auto p-0 flex flex-col space-y-3">
			<h3 className="text-xl font-semibold leading-6">Verificate code</h3>
			<p className="text-xs font-medium text-foreground">
				Tasdiqlash kodi{" "}
				<span className="text-primary">
					{mobileNumber.replace(mobileNumber.slice(0, 9), "***")}
				</span>{" "}
				raqamingizga yuborildi. Iltimos ushbu kodni quyiga kiriting.
			</p>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FormField
						control={form.control}
						name="otp"
						render={({ field }) => (
							<FormItem className="flex flex-col items-center">
								<FormControl>
									<Input
										type="text"
										placeholder="Enter code"
										className="w-full text-center tracking-widest"
										{...field}
									/>
								</FormControl>

								<FormMessage className="text-sm font-medium" />
							</FormItem>
						)}
					/>
					<p className="text-center text-sm">
						{t("auth.verfy_otp.expatriateTime")} <strong>2:39</strong>
					</p>
					<Button
						onClick={() => navigate("")}
						size={"xl"}
						className="w-full rounded-xl text-base font-semibold  !mt-6 "
					>
						{t("auth.verfy_otp.verify_button")}
					</Button>
				</form>
			</Form>
		</div>
	);
};

export default VerfyOtp;
