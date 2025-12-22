import { Calendar, Clock, MessageCircleMore, User } from "lucide-react";
import type React from "react";
import { useState } from "react";

interface Appointment {
	id: string;
	doctorName: string;
	doctorImage: string;
	appointmentDate: string;
	appointmentTime: string;
	status: "upcoming" | "completed" | "cancelled";
	specialty?: string;
	appointmentType?: string;
}

interface AppointmentCardProps {
	appointment: Appointment;
	onMessageClick?: (appointmentId: string) => void;
	className?: string;
}


export const AppointmentCard: React.FC<AppointmentCardProps> = ({
	appointment,
	onMessageClick,
	className = "",
}) => {
	const [imageError, setImageError] = useState(false);

	const statusColors = {
		upcoming: "text-blue-600 bg-blue-50",
		completed: "text-green-600 bg-green-50",
		cancelled: "text-red-600 bg-red-50",
	};

	// Status display text
	const statusText = {
		upcoming: "Upcoming",
		completed: "Completed",
		cancelled: "Cancelled",
	};

	const handleMessageClick = () => {
		if (onMessageClick) {
			onMessageClick(appointment.id);
		}
	};

	return (
		<div
			className={`border border-gray-200 rounded-xl p-3 space-y-3 transition-all hover:shadow-md ${className}`}
		>
			<div className="flex justify-between items-center gap-3">
				<div className="relative">
					<img
						className="w-20 h-20 md:w-20 md:h-20 xl:w-24 xl:h-24 rounded-lg object-cover"
						src={imageError ? "/api/placeholder/96/96" : appointment.doctorImage}
						alt={`Dr. ${appointment.doctorName}`}
						onError={() => setImageError(true)}
					/>
					{appointment.specialty && (
						<div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded-md shadow-sm border text-xs">
							{appointment.specialty}
						</div>
					)}
				</div>

				<div className="space-y-2 flex-1 min-w-0">
					<div className="flex items-center gap-2">
						<User className="w-4 h-4 text-gray-400" />
						<h2 className="text-lg md:text-sm lg:text-base xl:text-base 2xl:text-xl font-semibold truncate">
							Dr. {appointment.doctorName}
						</h2>
					</div>

					<div className="flex flex-wrap gap-2 items-center text-sm text-gray-600">
						<div className="flex items-center gap-1">
							<Calendar className="w-3 h-3" />
							<span>{appointment.appointmentDate}</span>
						</div>
						<div className="flex items-center gap-1">
							<Clock className="w-3 h-3" />
							<span>{appointment.appointmentTime}</span>
						</div>
					</div>

					<div className="flex items-center gap-2">
						<span
							className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[appointment.status]}`}
						>
							{statusText[appointment.status]}
						</span>
						{appointment.appointmentType && (
							<span className="px-2 py-1 bg-gray-100 rounded text-xs">
								{appointment.appointmentType}
							</span>
						)}
					</div>
				</div>

				<button
					type="button"
					className="w-12 h-12 md:w-16 md:h-16 xl:w-12 xl:h-12 bg-pink-100 rounded-full flex items-center justify-center hover:bg-pink-200 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-300"
					onClick={handleMessageClick}
					aria-label={`Message Dr. ${appointment.doctorName}`}
				>
					<MessageCircleMore className="text-pink-600" />
				</button>
			</div>
		</div>
	);
};
