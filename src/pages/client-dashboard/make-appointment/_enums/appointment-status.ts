export enum AppointmentStatus {
	PENDING = "PENDING",
	REJECTED = "REJECTED",
	APPROVED = "APPROVED",
	CANCELED = "CANCELED",
	COMPLETE = "COMPLETE",
	COMPLETED = "COMPLETED",
	END_CALL = "END_CALL",
}


export const appointmentStatusMap: Record<AppointmentStatus, string> = {
	[AppointmentStatus.PENDING]: "dashboard.prescriptions.pending",
	[AppointmentStatus.REJECTED]: "dashboard.prescriptions.rejected",
	[AppointmentStatus.APPROVED]: "dashboard.prescriptions.approved",
	[AppointmentStatus.CANCELED]: "dashboard.prescriptions.cancelled",
	[AppointmentStatus.COMPLETE]: "dashboard.prescriptions.completed",
	[AppointmentStatus.COMPLETED]: "dashboard.prescriptions.completed",
	[AppointmentStatus.END_CALL]: "dashboard.prescriptions.completed",
};
