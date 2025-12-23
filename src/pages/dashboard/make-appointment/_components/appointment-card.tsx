import {
	Calendar,
	CheckCircle,
	Clock,
	DollarSign,
	MessageCircleMore,
	Phone,
	Star,
	User,
	XCircle,
} from "lucide-react";
import type React from "react";
import { useState } from "react";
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

	// Appointment type display
	const getAppointmentTypeDisplay = (type: string) => {
		switch (type) {
			case "DIRECT_CALL":
				return "Direct Call";
			case "VIDEO_CALL":
				return "Video Call";
			case "IN_PERSON":
				return "In Person";
			default:
				return type;
		}
	};

	// Format currency
	const formatCurrency = (amount: number) => {
		return new Intl.NumberFormat("en-US", {
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		}).format(amount);
	};

	// Call state indicator
	const getCallStateIndicator = (callState: number) => {
		if (callState === 1) return "text-green-500";
		if (callState === 0) return "text-red-500";
		return "text-gray-400";
	};

	const statusConfig = getStatusConfig();

	const handleMessageClick = () => {
		if (onMessageClick) {
			onMessageClick(appointment.appointmentId);
		}
	};

	const handleCallClick = () => {
		if (onCallClick && !appointment.isCanceled) {
			onCallClick(appointment.appointmentId);
		}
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
						<span>{appointment.mobileNumber}</span>
					</div>
				</div>
				<div className="flex items-center gap-1">
					<Star className="w-4 h-4 text-yellow-500 fill-current" />
					<span className="font-medium">{appointment.rating.toFixed(1)}</span>
				</div>
			</div>

			{/* Main Content - Doctor & Appointment Info */}
			<div className="flex gap-4">
				{/* Doctor Info */}
				<div className="flex-shrink-0">
					<div className="relative">
						<img
							className="w-20 h-20 rounded-lg object-cover border"
							src={imageError ? "/api/placeholder/80/80" : appointment.doctorImage}
							alt={`Dr. ${appointment.doctorName}`}
							onError={() => setImageError(true)}
						/>
						<div
							className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${getCallStateIndicator(appointment.callState)}`}
						>
							<div className="w-full h-full rounded-full bg-current animate-pulse"></div>
						</div>
					</div>
					<div className="mt-2 text-center text-xs">
						<div className="font-medium">ID: {appointment.doctorId}</div>
						<div className="text-gray-500">{appointment.doctorGender}</div>
					</div>
				</div>

				{/* Appointment Details */}
				<div className="flex-1 min-w-0 space-y-3">
					{/* Doctor Name */}
					<div className="flex items-center gap-2">
						<User className="w-4 h-4 text-gray-400 flex-shrink-0" />
						<h2 className="text-lg font-semibold text-gray-900 truncate">
							Dr. {appointment.doctorName}
						</h2>
					</div>

					{/* Appointment Date & Time */}
					<div className="grid grid-cols-2 gap-3">
						<div className="space-y-1">
							<div className="flex items-center gap-2 text-sm">
								<Calendar className="w-3 h-3 text-gray-400" />
								<span className="font-medium">Date:</span>
							</div>
							<div className="text-sm text-gray-600 pl-5">{appointment.date}</div>
						</div>
						<div className="space-y-1">
							<div className="flex items-center gap-2 text-sm">
								<Clock className="w-3 h-3 text-gray-400" />
								<span className="font-medium">Time:</span>
							</div>
							<div className="text-sm text-gray-600 pl-5">{appointment.timeSlot}</div>
						</div>
					</div>

					{/* Status & Type */}
					<div className="flex flex-wrap gap-2">
						<div className="flex items-center gap-1">
							<span
								className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${statusConfig.color}`}
							>
								{statusConfig.icon}
								{statusConfig.text}
							</span>
						</div>
						<span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium">
							{getAppointmentTypeDisplay(appointment.appointmentType)}
						</span>
						{appointment.encounterStatus && (
							<span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
								{appointment.encounterStatus.replace("_", " ")}
							</span>
						)}
					</div>

					{/* Call & Payment Info */}
					<div className="grid grid-cols-2 gap-4 pt-2 border-t">
						<div className="space-y-1">
							<div className="flex items-center gap-2 text-sm text-gray-600">
								<Phone className="w-3 h-3" />
								<span>Calls: {appointment.callCount}</span>
								{appointment.hasCalls && (
									<span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
										Active
									</span>
								)}
							</div>
							<div className="text-xs text-gray-500 pl-5">
								{appointment.offline ? "Offline" : "Online"}
							</div>
						</div>
						<div className="space-y-1">
							<div className="flex items-center gap-2 text-sm text-gray-600">
								<DollarSign className="w-3 h-3" />
								<span>Fee: {formatCurrency(appointment.fee)}</span>
							</div>
							<div className="text-xs text-gray-500 pl-5">
								Charge: {formatCurrency(appointment.charge)}
							</div>
						</div>
					</div>

					{/* Cancellation Info */}
					{appointment.isCanceled && appointment.cancelledBy && (
						<div className="pt-2 border-t">
							<div className="text-sm text-gray-600">
								<span className="font-medium">Cancelled by:</span>{" "}
								{appointment.cancelledBy}
							</div>
							{appointment.cancelledReason && (
								<div className="text-xs text-gray-500 mt-1">
									Reason: {appointment.cancelledReason || "No reason provided"}
								</div>
							)}
						</div>
					)}
				</div>

				{/* Action Buttons */}
				<div className="flex flex-col gap-2">
					<button
						type="button"
						className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 ${
							!appointment.isCanceled
								? "bg-pink-100 hover:bg-pink-200 focus:ring-pink-300"
								: "bg-gray-100 cursor-not-allowed"
						}`}
						onClick={handleMessageClick}
						disabled={appointment.isCanceled}
						aria-label={`Message Dr. ${appointment.doctorName}`}
					>
						<MessageCircleMore className="text-pink-600" />
					</button>

					<button
						type="button"
						className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 ${
							!appointment.isCanceled && appointment.callState === 1
								? "bg-green-100 hover:bg-green-200 focus:ring-green-300"
								: "bg-gray-100 cursor-not-allowed"
						}`}
						onClick={handleCallClick}
						disabled={appointment.isCanceled || appointment.callState !== 1}
						aria-label="Call doctor"
					>
						<Phone className="text-green-600" />
					</button>
				</div>
			</div>
		</div>
	);
};
