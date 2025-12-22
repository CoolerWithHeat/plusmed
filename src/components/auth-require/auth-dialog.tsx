import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
} from "@/components/ui/dialog";
import { PhoneInput } from "../ui/phone-input";
import { authSchema, type AuthSchemaType } from "@/pages/auth/login/schema";
import { AuthService } from "@/services/auth/log-in";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { createOtpExpireTime, getRemainingOtpTime } from "@/utils/otp-utils";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { useState } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { verifyOtpSchema, type IOtpValidationSchema } from "@/pages/auth/otp/schema";
import { VerifyOtpService } from "@/services/auth/otp";
import { setAuthToken } from "@/utils/token-service";
import { useAuthStore } from "@/stores/auth-store";
import { Input } from "../ui/input";
import { handleLoginSubmitUtil, handleVerifyOtpSubmitUtil } from "@/utils/auth";

interface AuthModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

const { usePatientLogin, useCheckPhoneNumber, useDoctorLogin } =
	new AuthService();
const { useVerifyOtp } = new VerifyOtpService();

const { save, clear, saveUserInfo } = new TempRegisteredUserStorage();


export function AuthModal({ open, onOpenChange }: AuthModalProps) {
	const [modalType, setModalType] = useState<"login_modal" | "verify_modal">("login_modal");
	const { auth: { setAccessToken } } = useAuthStore()

	const { t } = useTranslation();
	const navigate = useNavigate();

	const loginSchemaInstance = authSchema(t);
	const { mutateAsync: patientLoginMutation, isPending } = usePatientLogin();
	const { mutateAsync: doctorLoginMutation } = useDoctorLogin();
	const { mutateAsync: checkPhoneNumber, isPending: checkPhoneNumberPending } = useCheckPhoneNumber();

	const loginForm = useForm<AuthSchemaType>({
		mode: "onSubmit",
		resolver: zodResolver(loginSchemaInstance),
	});

	const verifyOtpForm = useForm<IOtpValidationSchema>({
		mode: "onSubmit",
		resolver: zodResolver(verifyOtpSchema(t)),
	});

	// Handle login form submission
	async function onLoginSubmit(values: AuthSchemaType) {
		await handleLoginSubmitUtil(values, {
			checkPhoneNumber,
			patientLoginMutation,
			doctorLoginMutation,
			navigate,
			toast,
			save,
			setModalType,
			createOtpExpireTime,
		});
	}

	const { mutateAsync } = useVerifyOtp();

	const tempRegisterData =
		localStorage.getItem("tempRegistredUser") &&
		JSON.parse(localStorage.getItem("tempRegistredUser") as string);

	const mobileNumber = tempRegisterData?.mobilePhoneNumber;

	const [descriptionStart, descriptionEnd] = t('auth.verfy_otp.text', { returnObjects: true }) as string[]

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

	const isLoading = checkPhoneNumberPending || isPending;

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			{
				modalType === "login_modal" && (
					<DialogContent className="sm:max-w-[440px] p-0 gap-0 bg-white">
						<DialogHeader className="px-8 pt-8 pb-6 space-y-3">
							<DialogDescription className="text-center text-gray-600 text-base leading-relaxed">
								{t("auth.modal.description")}
							</DialogDescription>
						</DialogHeader>
						<div className="px-8 pb-8 space-y-4">
							<Form {...loginForm}>
								<form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-2">
									<FormField
										name="mobileNumber"
										control={loginForm.control}
										render={({ field }) => (
											<FormItem>
												<FormLabel className="font-sans font-semibold text-foreground">
													{t("auth.login.inputPhone")}
												</FormLabel>
												<FormControl>
													<PhoneInput
														variant="outline"
														value={field.value}
														onChange={field.onChange}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<Button
										type="submit"
										size={"xl"}
										className="w-full rounded-xl text-base font-semibold  !mt-6 "
										disabled={isLoading}
										isLoading={isLoading}
									>
										{t("auth.login.loginButton")}
									</Button>
								</form>
							</Form>
						</div>
					</DialogContent>
				)
			}
			{
				modalType === "verify_modal" && (
					<DialogContent className="sm:max-w-[440px] p-0 gap-0 bg-white">
						<DialogHeader className="px-8 pt-8 pb-6 space-y-3">
							<DialogDescription className="text-center text-gray-600 text-base leading-relaxed">
								{/* {t("auth.modal.description")} */}
								<h3 className="text-xl font-semibold leading-6">{t("auth.verfy_otp.title")}</h3>
								<p className="text-xs font-medium text-foreground">
									{descriptionStart}{" "}
									<span className="text-primary">
										{mobileNumber.replace(mobileNumber.slice(0, 9), "***")}
									</span>{" "}
									{descriptionEnd}
								</p>
							</DialogDescription>
						</DialogHeader>

						<div className="px-8 pb-8 space-y-4">
							<Form {...verifyOtpForm}>
								<form onSubmit={verifyOtpForm.handleSubmit(onVerifyOtpSubmit)}>
									<FormField
										control={verifyOtpForm.control}
										name="otp"
										render={({ field }) => (
											<FormItem className="flex flex-col items-center">
												<FormControl className="mb-5">
													<Input
														type="text"
														placeholder="Enter code"
														className="w-full text-start tracking-widest"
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
					</DialogContent>
				)
			}

		</Dialog>
	);
}
