import { Pen } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { Label, Switch } from "@/components";
import { useSocket } from "@/config/socket";
import { DoctorStatus } from "@/enums/doctor-status";
import type { VerifiedOtpResponse } from "@/services/auth/otp";
import { phoneNumberAutoFormat } from "@/utils/phone-number-formatter";

export default function GeneralStats({
	user,
}: {
	user: VerifiedOtpResponse | null;
}) {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const [doctorStatus, setDoctorStatus] = useState(false);
	const { socket } = useSocket();

	console.log(socket);

	function handleDoctorStatusChange(open: boolean) {
		if (!socket) {
			console.log("Socket is not available");
			return;
		}
		setDoctorStatus(open);
		socket.send("/instantencounter", {
			action: open ? DoctorStatus.ONLINE : DoctorStatus.OFFLINE,
		});
	}

	return (
		<div className=" flex flex-col w-200 space-y-1">
			<h2 className="text-2xl select-none inline-flex items-center gap-x-2 font-montserrat">
				<span className="font-medium">
					{t("dashboard.general.hello")}
					{", "}
				</span>
				<span className="text-2xl font-semibold">
					{" "}
					{user?.fullName || "Hasanjon"}!
				</span>
				<Pen
					className="size-5 text-gray-300 ml-2 "
					role="button"
					onClick={() => navigate("/dashboard/settings")}
				/>
			</h2>
			<p className="text-gray-300 font-montserrat">ID: {user?.id}</p>
			<Link to={`tel:${user?.mobileNumber}`} className="font-montserrat">
				{phoneNumberAutoFormat(user?.mobileNumber.slice(1) as string)}
			</Link>
			{user?.email !== "null" && (
				<Link to={`mailto:${user?.email}`} className="font-montserrat">
					{user?.email}
				</Link>
			)}

			{
				user?.role !== "patient" && (
					<div className="flex items-center gap-2">
						<Switch
							id="doctor-status"
							checked={doctorStatus}
							onCheckedChange={(open) => handleDoctorStatusChange(open)}
						/>
						<Label
							htmlFor="doctor-status"
							className="text-sm cursor-pointer font-semibold font-montserrat"
						>
							{doctorStatus ? "Online" : "Offline"}
						</Label>
					</div>
				)
			}
		</div>
	);
}
