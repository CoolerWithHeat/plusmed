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
	setAppointmentDialogDate: (date: Date | null) => void;
	setAppointmentDialogTimeSlot: (timeSlot: string | null) => void;	
	
	openBookingDialog: () => void;
	closeBookingDialog: () => void;
	setBookingDialogOpen: (open: boolean) => void;
}

export const useDialogStore = create<DialogStoreState>()((set) => ({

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

	setAppointmentDialogDate: (date) =>
		set((state) => {
			const dateChanged = 
				!state.appointmentDialogDate || 
				!date ||
				date.toDateString() !== state.appointmentDialogDate.toDateString();
			
			return {
				appointmentDialogDate: date,
				appointmentDialogTimeSlot: dateChanged ? null : state.appointmentDialogTimeSlot,
			};
		}),

	setAppointmentDialogTimeSlot: (timeSlot) =>
		set({ appointmentDialogTimeSlot: timeSlot }),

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
