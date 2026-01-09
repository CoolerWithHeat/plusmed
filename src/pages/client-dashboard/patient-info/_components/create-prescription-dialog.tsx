// create-prescription-dialog.tsx
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import CreatePrescriptionStepOne from "./create-prescription-step-one";
import CreatePrescriptionStepTwo from "./create-prescription-step-two";
import CreatePrescriptionStepZero from "./create-prescription-step-zero";
import type { Appointment, IAppointment } from "@/types/_authenticated/appointment";
import type { IPrescription } from "@/types/_authenticated/patient";

interface Props {
	open: boolean;
	onClose: () => void;
	patientId: number;
	appointmentId?: number | null;
	prescription?: IPrescription | null;
}

export type BaseData = {
	consultationDate: Date;
	diagnosis: string;
};



// Helper function to convert IAppointment to our local Appointment type
const convertIAppointmentToAppointment = (
	iAppointment: IAppointment,
): Appointment => {
	// Parse date from backend format (YYYY-MM-DD)
	const parseAppointmentDate = (dateString?: string): Date => {
		if (!dateString) return new Date();

		try {
			// Backend sends YYYY-MM-DD format
			const [year, month, day] = dateString.split("-").map(Number);
			return new Date(year, month - 1, day); // month is 0-indexed in JS Date
		} catch (error) {
			console.warn("Failed to parse appointment date:", dateString, error);
			return new Date();
		}
	};

	return {
		appointmentId: iAppointment.appointmentId || 0,
		date: parseAppointmentDate(iAppointment.date),
		doctorName: iAppointment.doctorName || "",
		complaint: iAppointment.complaint,
		reason: iAppointment.appointmentType,
	};
};

export default function CreatePrescriptionDialog({
	open,
	onClose,
	patientId,
	appointmentId: initialAppointmentId,
	prescription,
}: Props) {
	const isEdit = Boolean(prescription);
	const [step, setStep] = useState<0 | 1 | 2>(0);
	const [baseData, setBaseData] = useState<BaseData | undefined>(undefined);
	const [selectedAppointment, setSelectedAppointment] =
		useState<Appointment | null>(null);

	const { t } = useTranslation();

	// Reset state when dialog is closed
	useEffect(() => {
		if (!open) {
			setStep(0);
			setBaseData(undefined);
			setSelectedAppointment(null);
		}
	}, [open]);

	// Initialize edit mode when prescription is provided
	useEffect(() => {
		if (open && prescription) {
			// For edit mode, go directly to step 2 with existing data
			setStep(2);
			
			// Set base data from prescription
			setBaseData({
				consultationDate: new Date(selectedAppointment?.date || Date.now()),
				diagnosis: prescription.plan || "",
			});
			
			// Set selected appointment if available
			if (prescription.appointmentId) {
				const mockAppointment: Appointment = {
					appointmentId: prescription.appointmentId,
					date: new Date(selectedAppointment?.date || Date.now()),
					doctorName: prescription.doctorName || "Doctor",
					reason: "Follow-up",
				};
				setSelectedAppointment(mockAppointment);
			}
		}
	}, [open, prescription]);

	const handleAppointmentSelected = (iAppointment: IAppointment) => {
		const appointment = convertIAppointmentToAppointment(iAppointment);
		setSelectedAppointment(appointment);
		setStep(1);
	};

	const handleContinueFromStepOne = (data: BaseData) => {
		setBaseData(data);
		setStep(2);
	};

	const handleBackFromStepOne = () => {
		setStep(0);
		setBaseData(undefined);
	};

	const handleBackFromStepTwo = () => {
		// If editing, go back to step 1 with existing data
		if (isEdit && baseData && selectedAppointment) {
			setStep(1);
		} else {
			// If creating new, go back to step 0
			setStep(0);
			setBaseData(undefined);
			setSelectedAppointment(null);
		}
	};

	const handleCancel = () => {
		setStep(0);
		setBaseData(undefined);
		setSelectedAppointment(null);
		onClose?.();
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="rounded-2xl max-w-2xl">
				<DialogHeader>
					<DialogTitle>
						{step === 0
							? t("dashboard.prescriptions.choose-appointment") || "Choose appointment"
							: step === 1
								? t("dashboard.prescriptions.new-prescription")
								: isEdit
									? t("dashboard.prescriptions.edit-prescription") // Add translation for edit
									: t("dashboard.prescriptions.create-prescription")}
					</DialogTitle>
					<DialogDescription className="sr-only">
						{step === 0
							? t("dashboard.prescriptions.choose-appointment-description") ||
								"Choose an appointment to create prescription for"
							: step === 1
								? t("dashboard.prescriptions.new-prescription-description") ||
									"Create a new prescription for the patient"
								: isEdit
									? t("dashboard.prescriptions.edit-prescription-description") || // Add translation
										"Edit existing prescription"
									: t("dashboard.prescriptions.add-medication-description") ||
										"Add medication details to the prescription"}
					</DialogDescription>
				</DialogHeader>

				{step === 0 && (
					<CreatePrescriptionStepZero
						patientId={patientId}
						onCancel={handleCancel}
						onAppointmentSelected={handleAppointmentSelected}
					/>
				)}

				{step === 1 && (
					<CreatePrescriptionStepOne
						initialData={baseData}
						appointmentData={selectedAppointment}
						onCancel={handleCancel}
						onBack={handleBackFromStepOne}
						onContinue={handleContinueFromStepOne}
					/>
				)}

				{step === 2 && baseData && (
					<CreatePrescriptionStepTwo
						baseData={baseData}
						patientId={patientId}
						appointmentId={selectedAppointment?.appointmentId || initialAppointmentId}
						prescription={prescription} // Pass the prescription for edit mode
						onBack={handleBackFromStepTwo}
						onClose={handleCancel}
					/>
				)}
			</DialogContent>
		</Dialog>
	);
}
