import { create } from "zustand";
import type { Doctor } from "@/types/doctor";

interface DoctorStoreState {
	selectedDoctor: Doctor | null;
	doctors: Doctor[];

	setDoctors: (doctors: Doctor[]) => void;
	setSelectedDoctor: (doctor: Doctor | null) => void;
	selectDoctorById: (id: number) => void;
	clearSelectedDoctor: () => void;
}

export const useDoctorStore = create<DoctorStoreState>()((set) => ({
	selectedDoctor: null,
	doctors: [],

	setDoctors: (doctors) => set({ doctors }),

	setSelectedDoctor: (doctor) => set({ selectedDoctor: doctor }),

	selectDoctorById: (id) =>
		set((state) => ({
			selectedDoctor: state.doctors.find((doctor) => doctor.id === id) || null,
		})),

	clearSelectedDoctor: () => set({ selectedDoctor: null }),
}));
