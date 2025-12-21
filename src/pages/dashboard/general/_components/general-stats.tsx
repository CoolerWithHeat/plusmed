import type { VerifiedOtpResponse } from "@/services/auth/otp";
import { phoneNumberAutoFormat } from "@/utils/phone-number-formatter";
import { useTranslation } from "react-i18next";

export default function GeneralStats({ user }: {user: VerifiedOtpResponse | null}) {
	const { t } = useTranslation();
	
	return (
		<div className=" flex flex-col w-200 ">
			<h2 className="text-2xl font-montserrat">
				{t("dashboard.general.hello")}{" "}
				<span className="text-2xl font-montserrat font-bold"> {user?.fullName || "Hasanjon"}!</span>
			</h2>
			<p className="text-gray-300 font-montserrat">ID: {user?.id}</p>
			<span className="font-montserrat">{phoneNumberAutoFormat(user?.mobileNumber.slice(1) as string)}</span>
		</div>
	);
}
