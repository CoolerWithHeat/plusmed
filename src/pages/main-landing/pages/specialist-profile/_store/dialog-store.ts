import { create } from "zustand";

interface DialogStoreState {
	// Dialog open states
	isAppointmentDialogOpen: boolean;
	isBookingDialogOpen: boolean;
	
	// Dialog data
	appointmentDialogDate: Date | null;
	appointmentDialogTimeSlot: string | null;

	// Actions
	openAppointmentDialog: (date?: Date, timeSlot?: string | null) => void;
	closeAppointmentDialog: () => void;
	setAppointmentDialogOpen: (open: boolean) => void;
	
	openBookingDialog: () => void;
	closeBookingDialog: () => void;
	setBookingDialogOpen: (open: boolean) => void;
}

export const useDialogStore = create<DialogStoreState>()((set) => ({
	// Initial state
	isAppointmentDialogOpen: false,
	isBookingDialogOpen: false,
	appointmentDialogDate: null,
	appointmentDialogTimeSlot: null,

	// Actions
	openAppointmentDialog: (date, timeSlot) =>
		set({
			isAppointmentDialogOpen: true,
			appointmentDialogDate: date || null,
			appointmentDialogTimeSlot: timeSlot || null,
		}),

	closeAppointmentDialog: () =>
		set({
			isAppointmentDialogOpen: false,
		}),

	setAppointmentDialogOpen: (open) =>
		set({ isAppointmentDialogOpen: open }),

	openBookingDialog: () =>
		set({
			isBookingDialogOpen: true,
		}),

	closeBookingDialog: () =>
		set({
			isBookingDialogOpen: false,
		}),

	setBookingDialogOpen: (open) =>
		set({ isBookingDialogOpen: open }),
}));
