import type { VerifiedOtpResponse } from "@/services/auth/otp";
import { phoneNumberAutoFormat } from "@/utils/phone-number-formatter";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function GeneralStats({ user }: {user: VerifiedOtpResponse | null}) {
	const { t } = useTranslation();
	
	return (
		<div className=" flex flex-col w-200 ">
			<h2 className="text-2xl select-none">
				<span className="font-medium">{t("dashboard.general.hello")}{", "}</span>
				<span className="text-2xl font-semibold"> {user?.fullName || "Hasanjon"}!</span>
			</h2>
			<p className="text-gray-300 font-montserrat">ID: {user?.id}</p>
			<Link to={`tel:${user?.mobileNumber}`} className="font-montserrat">{phoneNumberAutoFormat(user?.mobileNumber.slice(1) as string)}</Link>
			{
				user?.email !== "null" && <Link to={`mailto:${user?.email}`} className="font-montserrat">{user?.email}</Link>
			}
		</div>
	);
}
