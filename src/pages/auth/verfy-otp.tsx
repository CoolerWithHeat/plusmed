import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components";
import { Button } from "@/components/ui/button";
import {
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { type IOtpValidationSchema, verifyOtpSchema } from "./otp/schema";

const VerfyOtp = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();

	const form = useForm<IOtpValidationSchema>({
		mode: "onChange",
		resolver: zodResolver(verifyOtpSchema(t)),
	});

	const tempRegistratedUser = localStorage.getItem("tempRegistratedUser");

	function onSubmit(values: IOtpValidationSchema) {}

	return (
		<div className="max-w-350 xl:w-350 mx-auto p-0 flex flex-col space-y-3">
			<h3 className="text-lg font-bold">{t("auth.verfy_otp.title")}</h3>
			<p className="text-sm font-semibold text-foreground">
				{t("auth.verfy_otp.text")} {}
			</p>

			<FormField
				control={form.control}
				name="otp"
				render={({ field }) => (
					<FormItem>
						<FormLabel>Otp</FormLabel>
						<FormControl>
							<InputOTP
								maxLength={4} // Define the OTP length
								{...field}
								onComplete={() => form.handleSubmit(onSubmit)()} // Optional: auto-submit on complete
							>
								<InputOTPGroup>
									{/* Map over the length to generate slots dynamically or manually */}
									<InputOTPSlot index={0} />
									<InputOTPSlot index={1} />
									<InputOTPSlot index={2} />
									<InputOTPSlot index={3} />
								</InputOTPGroup>
							</InputOTP>
						</FormControl>
						<FormDescription>
							Please enter the 4-digit code sent to your phone
						</FormDescription>
						<FormMessage />
					</FormItem>
				)}
			/>
			<p className="text-center text-base">
				{t("auth.verfy_otp.expatriateTime")} <strong>2:39</strong>
			</p>
			<Button
				onClick={() => navigate("")}
				size={"xl"}
				className="w-full rounded-xl text-base font-semibold  !mt-6 "
			>
				{t("auth.verfy_otp.submit_Button")}
			</Button>
		</div>
	);
};

export default VerfyOtp;
