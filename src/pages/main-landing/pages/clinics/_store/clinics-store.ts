import { create } from "zustand";
import type { Clinic } from "@/types/clinic";

interface ClinicStoreState {
	selectedClinic: Clinic | null;
	clinics: Clinic[];

	setClinics: (clinics: Clinic[]) => void;
	addClinic: (clinic: Clinic) => void;
	updateClinic: (id: number, updates: Partial<Clinic>) => void;
	deleteClinic: (id: number) => void;
	setSelectedClinic: (clinic: Clinic | null) => void;
	selectClinicById: (id: number) => void;
	clearSelectedClinic: () => void;
	clearAllClinics: () => void;
}

export const useClinicsStore = create<ClinicStoreState>()((set, _get) => ({
	selectedClinic: null,
	clinics: [],

	setClinics: (clinics) => set({ clinics }),

	addClinic: (clinic) =>
		set((state) => ({
			clinics: [...state.clinics, clinic],
		})),

	updateClinic: (id, updates) =>
		set((state) => ({
			clinics: state.clinics.map((clinic) =>
				clinic.id === id ? { ...clinic, ...updates } : clinic,
			),
			selectedClinic:
				state.selectedClinic?.id === id
					? { ...state.selectedClinic, ...updates }
					: state.selectedClinic,
		})),

	deleteClinic: (id) =>
		set((state) => ({
			clinics: state.clinics.filter((clinic) => clinic.id !== id),
			selectedClinic:
				state.selectedClinic?.id === id ? null : state.selectedClinic,
		})),

	setSelectedClinic: (clinic) => set({ selectedClinic: clinic }),

	selectClinicById: (id) =>
		set((state) => ({
			selectedClinic: state.clinics.find((clinic) => clinic.id === id) || null,
		})),

	clearSelectedClinic: () => set({ selectedClinic: null }),

	clearAllClinics: () => set({ clinics: [], selectedClinic: null }),
}));
