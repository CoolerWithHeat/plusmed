import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components";
import { Button } from "@/components/ui/button";

const VerfyOtp = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();
	return (
		<div className="max-w-350 xl:w-350 mx-auto p-0 flex flex-col space-y-3">
			<h3 className="text-[20px] font-bold">{t("auth.verfy_otp.title")}</h3>
			<p className="text-sm font-semibold text-[#000D24B2]">
				{t("auth.verfy_otp.text")}
			</p>

			<InputOTP maxLength={6} autoFocus>
				<InputOTPGroup className="gap-x-3 mx-auto">
					{[0, 1, 2, 3].map((i) => (
						<InputOTPSlot
							key={i}
							index={i}
							
							className="!rounded-xl bg-accent w-10 h-12 border"
						/>
					))}
				</InputOTPGroup>
			</InputOTP>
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
