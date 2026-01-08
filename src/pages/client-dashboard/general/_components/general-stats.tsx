import { Pen } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { formatPhoneNumberIntl } from "react-phone-number-input";
import { Link, useNavigate } from "react-router-dom";
import { Label, Switch } from "@/components";
import { DoctorStatus } from "@/enums/doctor-status";
import { useStompSocket } from "@/hooks/socket/use-general-socket";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { AuthCheck } from "../../../../services/auth/check";
import { AuthService } from "../../../../services/auth/log-in";
import { useAuthStore } from "../../../../stores/auth-store";

const { saveUserInfo, getUserInfo } = new TempRegisteredUserStorage();
const { useGetDoctorProfile } = new AuthCheck();
const { setLoggedInUser } = new AuthService();

export default function GeneralStats() {
	const { t } = useTranslation();
	const loginInfo = getUserInfo();
	const navigate = useNavigate();
	const socket = useStompSocket();
	const {
		auth: { setUser, user },
	} = useAuthStore();
	const isDoctor = user?.role === "doctor";

	console.log(user);

	const { data: doctorProfile } = useGetDoctorProfile(isDoctor);
	const [doctorStatus, setDoctorStatus] = useState(user?.isOnline || false);

	function handleDoctorStatusChange(open: boolean) {
		if (!socket.client) {
			console.log("Socket not connected yet");
			return;
		}

		setDoctorStatus(open);
		saveUserInfo({
			...user,
			isOnline: open,
			sharedUserCount: user?.sharedUserCount ?? 0,
			sharedUserTransactionCount: user?.sharedUserTransactionCount ?? 0,
		});

		socket.client.publish({
			destination: "/instantencounter",
			body: JSON.stringify({
				action: open ? DoctorStatus.ONLINE : DoctorStatus.OFFLINE,
				doctorId: user?.id,
			}),
		});

		setUser({
			...user,
			isOnline: open,
			sharedUserCount: user?.sharedUserCount ?? 0,
			sharedUserTransactionCount: user?.sharedUserTransactionCount ?? 0,
		});

		setLoggedInUser({ ...user, isOnline: open });
	}

	useEffect(() => {
		if (doctorProfile) {
			setUser({
				...user,
				id: user?.id,
				balance: doctorProfile?.data?.balance ?? 0,
				isOnline: doctorProfile?.data?.isOnline ?? false,
				sharedUserCount: doctorProfile?.data?.sharedUserCount ?? 0,
				sharedUserTransactionCount:
					doctorProfile?.data.sharedUserTransactionCount ?? 0,
				fullName: doctorProfile?.data?.fullName,
			});

			saveUserInfo({
				...user,
				id: user?.id,
				mobileNumber: loginInfo?.mobileNumber,
				balance: doctorProfile?.data?.balance ?? 0,
				isOnline: doctorProfile?.data?.isOnline ?? false,
				sharedUserCount: doctorProfile?.data?.sharedUserCount ?? 0,
				sharedUserTransactionCount:
					doctorProfile?.data.sharedUserTransactionCount ?? 0,
				fullName: doctorProfile?.data?.fullName,
			});
		}
	}, [doctorProfile]);

	return (
		<div className="flex flex-col w-200 space-y-1">
			<h2 className="text-2xl select-none inline-flex items-center gap-x-2 font-montserrat">
				<span className="font-medium">{t("dashboard.general.hello")}, </span>
				<span className="text-2xl font-semibold">{user?.fullName}!</span>
				<Pen
					className="size-5 text-gray-300 ml-2"
					role="button"
					onClick={() => navigate("/dashboard/settings")}
				/>
			</h2>

			{user?.id && <p className="text-gray-300 font-montserrat">ID: {user?.id}</p>}

			{user?.mobileNumber && (
				<Link to={`tel:${user?.mobileNumber}`} className="font-montserrat">
					{formatPhoneNumberIntl(user?.mobileNumber)}
				</Link>
			)}

			{user?.email !== "null" && (
				<Link to={`mailto:${user?.email}`} className="font-montserrat">
					{user?.email}
				</Link>
			)}

			{user?.role !== "patient" && (
				<div className="flex items-center gap-2">
					<Switch
						id="doctor-status"
						checked={doctorStatus}
						defaultChecked={user?.isOnline || false}
						onCheckedChange={(open) => handleDoctorStatusChange(open)}
					/>
					<Label
						htmlFor="doctor-status"
						className="text-sm cursor-pointer font-semibold font-montserrat"
					>
						{doctorStatus ? "Online" : "Offline"}
					</Label>
				</div>
			)}
		</div>
	);
}
