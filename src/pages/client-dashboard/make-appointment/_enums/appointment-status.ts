export enum AppointmentStatus {
	PENDING = "PENDING",
	REJECTED = "REJECTED",
	APPROVED = "APPROVED",
	CANCELED = "CANCELED",
	COMPLETE = "COMPLETE",
	COMPLETED = "COMPLETED",
	END_CALL = "END_CALL",
	IN_PROGRESS = "IN_PROGRESS",
	MISSED = "MISSED",
	EXPIRED = "EXPIRED",
	UPCOMING = 'UPCOMING',
	CANCELLED = 'CANCELLED',
	WAITING = 'WAITING'
}

export const appointmentStatusMap: Record<AppointmentStatus, string> = {
	[AppointmentStatus.PENDING]: "dashboard.prescriptions.pending",
	[AppointmentStatus.REJECTED]: "dashboard.prescriptions.rejected",
	[AppointmentStatus.APPROVED]: "dashboard.prescriptions.approved",
	[AppointmentStatus.CANCELED]: "dashboard.prescriptions.cancelled",
	[AppointmentStatus.COMPLETE]: "dashboard.prescriptions.completed",
	[AppointmentStatus.COMPLETED]: "dashboard.prescriptions.completed",
	[AppointmentStatus.END_CALL]: "dashboard.prescriptions.completed",
	[AppointmentStatus.IN_PROGRESS]: "dashboard.prescriptions.in_progress",
	[AppointmentStatus.MISSED]: "dashboard.prescriptions.missed",
	[AppointmentStatus.EXPIRED]: "dashboard.prescriptions.expired",
	[AppointmentStatus.UPCOMING]: "dashboard.prescriptions.upcoming",
	[AppointmentStatus.CANCELLED]: "dashboard.prescriptions.cancelled",
	[AppointmentStatus.WAITING]: "dashboard.prescriptions.waiting",
};
