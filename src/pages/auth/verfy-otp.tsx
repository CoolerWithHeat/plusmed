import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormMessage,
} from "@/components/ui/form";
import { type IOtpValidationSchema, verifyOtpSchema } from "./otp/schema";

const VerfyOtp = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();

	  const [recaptchaToken, setRecaptchaToken] = useState<string>("");
	const [failedAttempts, setFailedAttempts] = useState<number>(0); // Track failed attempts

	const form = useForm<IOtpValidationSchema>({
		mode: "onChange",
		resolver: zodResolver(verifyOtpSchema(t)),
	});

	function onSubmit(values: IOtpValidationSchema) {
		console.log(values);
	}

	return (
		<div className="max-w-350 xl:w-350 mx-auto p-0 flex flex-col space-y-3">
			<h3 className="text-lg font-bold">{t("auth.verfy_otp.title")}</h3>
			<p className="text-sm font-semibold text-foreground">
				{t("auth.verfy_otp.text")} {}
			</p>

			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FormField
						control={form.control}
						name="otp"
						render={({ field }) => (
							<FormItem>
								<FormControl>
									<InputOTP
										className="w-full flex items-center justify-center text-center"
										maxLength={4}
										{...field}
									>
										<InputOTPGroup>
											<InputOTPSlot index={0} />
											<InputOTPSlot index={1} />
											<InputOTPSlot index={2} />
											<InputOTPSlot index={3} />
										</InputOTPGroup>
									</InputOTP>
								</FormControl>
								<FormMessage className="font-sans text-sm font-medium" />
								<FormDescription className="mb-2">
									Please enter the 4-digit code sent to your phone
								</FormDescription>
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
