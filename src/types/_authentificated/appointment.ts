export interface IAppointment {
    appointmentId: number;
    doctorId: number;
    doctorName: string;
    patientId: number;
    patientName: string;
    patientImage: string;
    date: string; // Format: "DD-MM-YYYY"
    timeSlot: string;
    cancelledBy: string;
    status: "REJECTED" | string; // Could have other status values like "PENDING", "CONFIRMED", etc.
    appointmentType: "DIRECT_CALL" | string; // Could have other types
    mobileNumber: string;
    rating: number;
    hasCalls: boolean;
    callCount: number;
    charge: number;
    fee: number;
    isCanceled: boolean;
    cancelledReason: string;
    encounterStatus: "END_CALL" | string; // Could have other encounter statuses
    doctorImage: string;
    doctorGender: "Female" | "Male" | string;
    callState: number;
    offline: boolean;
}