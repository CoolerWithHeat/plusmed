import { CheckCircle, Phone, Star, XCircle } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { formatPhoneNumberIntl } from "react-phone-number-input";
import type { IAppointment } from "@/types/_authentificated/appointment";

interface AppointmentCardProps {
	appointment: IAppointment;
	onMessageClick?: (appointmentId: number) => void;
	onCallClick?: (appointmentId: number) => void;
	className?: string;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
	appointment,
	onMessageClick,
	onCallClick,
	className = "",
}) => {
	const { t } = useTranslation();
	const [imageError, setImageError] = useState(false);

	// Status configuration based on the new data
	const getStatusConfig = () => {
		if (
			appointment.isCanceled ||
			appointment.status === "REJECTED" ||
			appointment.status === "CANCELLED"
		) {
			return {
				color: "text-red-600 bg-red-50",
				text: "Cancelled",
				icon: <XCircle className="w-3 h-3" />,
			};
		}

		if (appointment.status === "COMPLETED") {
			return {
				color: "text-green-600 bg-green-50",
				text: "Completed",
				icon: <CheckCircle className="w-3 h-3" />,
			};
		}

		if (appointment.status === "CONFIRMED") {
			return {
				color: "text-blue-600 bg-blue-50",
				text: "Confirmed",
				icon: null,
			};
		}

		return {
			color: "text-yellow-600 bg-yellow-50",
			text: "Pending",
			icon: null,
		};
	};

	return (
		<div
			className={`border border-gray-200 rounded-xl p-4 space-y-4 transition-all hover:shadow-md ${className} ${
				appointment.isCanceled ? "opacity-80" : ""
			}`}
		>
			{/* Header - Patient Info */}
			<div className="flex items-center gap-3 pb-3 border-b">
				<div className="relative">
					<img
						className="w-12 h-12 rounded-full object-cover border"
						src={appointment.patientImage || "/api/placeholder/48/48"}
						alt={appointment.patientName}
						onError={() => setImageError(true)}
					/>
				</div>
				<div className="flex-1 min-w-0">
					<h3 className="font-medium text-gray-900 truncate">
						{appointment.patientName}
					</h3>
					<div className="flex items-center gap-2 text-sm text-gray-600">
						<Phone className="w-3 h-3" />
						<span>{formatPhoneNumberIntl(appointment.mobileNumber)}</span>
					</div>
				</div>
				<div className="flex items-center gap-1">
					<Star className="w-4 h-4 text-yellow-500 fill-current" />
					<span className="font-medium">{appointment.rating.toFixed(1)}</span>
				</div>
			</div>

			{/* Main Content - Doctor & Appointment Info */}
			<div className="flex gap-4">
				{/* Appointment Details */}
				<div className="flex-1 min-w-0 space-y-3">
					{/* Doctor Name */}
					<div className="flex items-center gap-2">
						<h2 className="text-lg font-semibold text-gray-900 truncate">
							Dr. {appointment.doctorName}
						</h2>
					</div>

					<div className="grid grid-cols-2 gap-3">
						<div className="space-y-1">
							<div className="text-sm text-gray-600 pl-5">{appointment.date}</div>
						</div>
						<div className="space-y-1">
							<div className="text-sm text-gray-600 pl-5">{appointment.timeSlot}</div>
						</div>
					</div>

					{/* Cancellation Info */}
					{appointment?.isCanceled && appointment?.cancelledBy && (
						<div className="pt-2 border-t">
							{appointment.cancelledReason && (
								<div className="text-xs text-gray-500 mt-1">
									<span>{t("Reason")}</span>:{" "}
									{appointment.cancelledReason || "No reason provided"}
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};
