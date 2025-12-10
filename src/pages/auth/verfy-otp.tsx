import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components";
import { Button } from "@/components/ui/button";

const VerfyOtp = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();
	return (
		<div className="max-w-[360px] xl:w-[360px] mx-auto p-0 flex flex-col space-y-3">
			<h3 className="text-[20px] font-bold">{t("auth.verfy_otp.title")}</h3>
			<p className="text-[14px] font-semibold text-[#000D24B2]">
				{t("auth.verfy_otp.text")}
			</p>

			<InputOTP maxLength={6} autoFocus>
				<InputOTPGroup className="gap-x-3 mx-auto">
					{[0, 1, 2, 3, 4, 5].map((i) => (
						<InputOTPSlot
							key={i}
							index={i}
							className="!rounded-xl w-[40px] h-[48px] border"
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
