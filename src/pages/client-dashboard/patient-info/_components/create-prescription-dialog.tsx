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
import type { IAppointment } from "@/types/_authenticated/appointment";
import CreatePrescriptionStepOne from "./create-prescription-step-one";
import CreatePrescriptionStepTwo from "./create-prescription-step-two";
import CreatePrescriptionStepZero from "./create-prescription-step-zero";

interface Props {
	open: boolean;
	onClose: () => void;
	patientId: number;
	appointmentId?: number | null;
}

export type BaseData = {
	consultationDate: Date;
	diagnosis: string;
};

// Update Appointment type to match IAppointment structure
type Appointment = {
	appointmentId: number; // Changed from 'id' to 'appointmentId'
	date: Date;
	doctorName: string;
	complaint?: string;
	reason?: string;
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
}: Props) {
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

	// If initial appointment ID is provided, skip step 0
	useEffect(() => {
		if (open && initialAppointmentId) {
			// Fetch appointment details based on initialAppointmentId
			// For now, we'll create a mock appointment
			// You should implement actual API call here
			const mockAppointment: Appointment = {
				appointmentId: initialAppointmentId,
				date: new Date(),
				doctorName: "Doctor",
				reason: "Follow-up",
			};
			setSelectedAppointment(mockAppointment);
			setStep(1);
		}
	}, [open, initialAppointmentId]);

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
		setStep(1);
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
								: t("dashboard.prescriptions.create-prescription")}
					</DialogTitle>
					<DialogDescription className="sr-only">
						{step === 0
							? t("dashboard.prescriptions.choose-appointment-description") ||
								"Choose an appointment to create prescription for"
							: step === 1
								? t("dashboard.prescriptions.new-prescription-description") ||
									"Create a new prescription for the patient"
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
						appointmentId={selectedAppointment?.appointmentId || initialAppointmentId} // Updated to use appointmentId
						onBack={handleBackFromStepTwo}
						onClose={handleCancel}
					/>
				)}
			</DialogContent>
		</Dialog>
	);
}
