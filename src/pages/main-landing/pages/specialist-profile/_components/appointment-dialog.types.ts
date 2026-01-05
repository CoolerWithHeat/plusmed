import type { ReactNode } from "react";

export type AppointmentStep =
	| "select-time"
	| "select-specialty"
	| "confirm-booking";

export interface AppointmentData {
	plan: string;
	date: Date;
	timeSlot: string;
	specialtyId: number;
	symptoms: string;
}

export interface BookingData {
	specialtyId: number;
	symptoms: string;
}

export interface AppointmentDialogProps {
	children: React.ReactNode;
	onConfirm?: (data: AppointmentData) => void;
	localSetSelectedTimeSlot?: (timeSlot: string | null) => void;
	backgroundOnSelectDate?: (date: Date) => void;
}

export type BookingStep = "select-specialty" | "confirm-booking";

export type BookingConfirmationDialogProps = {
	children: ReactNode;
	onConfirm: (parms: { specialtyId: number; symptoms: string }) => void;
};

export interface ButtonLabels {
	cancel: string;
	next: string;
}
