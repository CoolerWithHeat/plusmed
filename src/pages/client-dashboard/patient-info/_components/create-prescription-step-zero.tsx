// create-prescription-step-zero.tsx
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, User, FileText, AlertCircle } from "lucide-react";
import {
	AppointmentStatus,
	type IAppointment,
} from "@/types/_authenticated/appointment";
import { AppointmentsService } from "@/services/_authenticated/appointments";
import { appointmentStatusMap } from "../../make-appointment/_enums/appointment-status";
import { formatDateLocal } from "@/utils/date-format";
import { getStatusBadgeClass, getStatusIcon } from "../../make-appointment/_components/appointment-refiner";

interface Props {
	patientId: number;
	onCancel: () => void;
	onAppointmentSelected: (appointment: IAppointment) => void;
}

const appointmentService = new AppointmentsService();

// Interface for the API response
interface ApiAppointment {
	id: number;
	patientId: number;
	patientName: string;
	status: string;
	appointmentDate: string; // "2023-10-15"
	// Add other fields from the response as needed
	complaint?: string;
	doctorName?: string;
	appointmentType?: string;
	timeSlot?: string;
}

interface ApiResponse {
	status: number;
	message: string;
	statusName: string;
	data: ApiAppointment[];
}

export default function CreatePrescriptionStepZero({
	patientId,
	onCancel,
	onAppointmentSelected,
}: Props) {
	const [appointments, setAppointments] = useState<IAppointment[]>([]);
	const [loading, setLoading] = useState(true);
	const [selectedAppointmentId, setSelectedAppointmentId] = useState<
		number | null
	>(null);
	const { t } = useTranslation();

	// Use the React Query hook for better state management
	const { data, isLoading, error } =
		appointmentService.usePatientAppointments(patientId);

	const isAppointmentStatus = (value: string): value is AppointmentStatus => {
		return Object.values(AppointmentStatus).includes(value as AppointmentStatus);
	};

	useEffect(() => {
		if (data) {
			const apiData = data as unknown as ApiResponse;

			if (apiData.status === 2000 && apiData.data && apiData.data.length > 0) {
				// Convert API appointments to IAppointment format
				const convertedAppointments: IAppointment[] = apiData.data.map(
					(apiAppointment) => ({
						appointmentId: apiAppointment.id,
						patientId: apiAppointment.patientId,
						patientName: apiAppointment.patientName,
						status: isAppointmentStatus(apiAppointment.status)
							? apiAppointment.status
							: undefined,
						date: apiAppointment.appointmentDate,
						complaint: apiAppointment.complaint ?? "",
						doctorName: apiAppointment.doctorName ?? "",
						appointmentType: apiAppointment.appointmentType,
						timeSlot: apiAppointment.timeSlot,
					}),
				);

				// Filter for completed appointments only
				const completedAppointments = convertedAppointments.filter(
					(appointment: IAppointment) =>
						appointment.status === "COMPLETE" ||
						appointment.status === "END_CALL" ||
						appointment.status === "COMPLETED",
				);

				// Sort by date (most recent first)
				const sortedAppointments = completedAppointments.sort(
					(a: IAppointment, b: IAppointment) => {
						if (!a.date || !b.date) return 0;
						const dateA = parseDate(a.date);
						const dateB = parseDate(b.date);
						return dateB.getTime() - dateA.getTime();
					},
				);

				setAppointments(sortedAppointments);
			} else {
				console.warn("No appointments found or empty response");
				setAppointments([]);
			}
			setLoading(false);
		}
	}, [data]);

	const parseDate = (dateString?: string): Date => {
		if (!dateString) return new Date();

		// Parse date in format "YYYY-MM-DD" (from your response)
		try {
			const [year, month, day] = dateString.split("-").map(Number);
			return new Date(year, month - 1, day);
		} catch {
			// Try other date formats
			console.warn("Failed to parse date:", dateString);
			return new Date(dateString);
		}
	};

	const handleSelectAppointment = (appointment: IAppointment) => {
		if (appointment.appointmentId) {
			setSelectedAppointmentId(appointment.appointmentId);
		}
	};

	const handleContinue = () => {
		const selected = appointments.find(
			(a) => a.appointmentId === selectedAppointmentId,
		);
		if (selected) {
            
			onAppointmentSelected(selected);
		}
	};

	const getAppointmentStatusText = (appointment: IAppointment) => {
		const status = appointment.status;
		if (!status) return t("dashboard.prescriptions.unknown");

		return t(appointmentStatusMap[status] ?? "dashboard.prescriptions.unknown");
	};

	if (isLoading || loading) {
		return (
			<div className="flex justify-center items-center p-8">
				<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
			</div>
		);
	}

	if (error) {
		return (
			<Card>
				<CardContent className="p-4 text-center">
					<AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
					<h3 className="font-medium mb-2 text-destructive">
						Error Loading Appointments
					</h3>
					<p className="text-sm text-muted-foreground">
						Failed to load appointments. Please try again.
					</p>
					<Button
						variant="outline"
						className="mt-4"
						onClick={() => window.location.reload()}
					>
						Retry
					</Button>
				</CardContent>
			</Card>
		);
	}

	console.log("Rendering appointments:", appointments.length);

	return (
		<div className="space-y-4">
			<div className="space-y-2">
				<p className="text-sm text-muted-foreground">
					{t("dashboard.prescriptions.select-appointment-message") ||
						"Select an appointment to create a prescription for:"}
				</p>
			</div>

			{appointments.length === 0 ? (
				<Card>
					<CardContent className="p-6 text-center">
						<AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
						<h3 className="font-medium mb-2">
							{t("dashboard.prescriptions.no-appointments") || "No appointments found"}
						</h3>
						<p className="text-sm text-muted-foreground">
							{t("dashboard.prescriptions.no-appointments-description") ||
								"There are no completed appointments available for this patient."}
						</p>
						<Button variant="outline" className="mt-4" onClick={onCancel}>
							{t("common.close") || "Close"}
						</Button>
					</CardContent>
				</Card>
			) : (
				<>
					<div className="space-y-3 max-h-96 overflow-y-auto pr-2">
						{appointments.map((appointment) => {
							const appointmentDate = parseDate(appointment.date);
							return (
								<Card
									key={appointment.appointmentId}
									className={`cursor-pointer transition-all hover:border-primary ${
										selectedAppointmentId === appointment.appointmentId
											? "border-primary bg-primary/5"
											: ""
									}`}
									onClick={() => handleSelectAppointment(appointment)}
								>
									<CardContent>
										<div className="flex items-start justify-between">
											<div className="space-y-2">
												<div className="flex items-center gap-2">
													<Calendar className="h-4 w-4 text-muted-foreground" />
													<span className="font-medium">
														{formatDateLocal(appointmentDate)}
													</span>
													{appointment.timeSlot && (
														<span className="text-sm text-muted-foreground ml-2">
															{appointment.timeSlot}
														</span>
													)}
												</div>
												{appointment.doctorName && (
													<div className="flex items-center gap-2">
														<User className="h-4 w-4 text-muted-foreground" />
														<span className="text-sm">{appointment.doctorName}</span>
													</div>
												)}
												{appointment.complaint && (
													<div className="flex items-start gap-2">
														<FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
														<div>
															<p className="text-sm font-medium">
																{t("dashboard.prescriptions.complaint") || "Complaint"}:
															</p>
															<p className="text-sm text-muted-foreground line-clamp-2">
																{appointment.complaint}
															</p>
														</div>
													</div>
												)}
												{appointment.appointmentType && (
													<div className="text-xs text-muted-foreground">
														{`${t("dashboard.prescriptions.type")} `}
														{appointment.appointmentType.replace("_", " ").toLowerCase()}
													</div>
												)}
											</div>
											<div className="flex flex-col items-end gap-2">
												
												<span
													className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full whitespace-nowrap ${getStatusBadgeClass(
														appointment.status,
													)}`}
												>
													{getStatusIcon(appointment.status)}
													{getAppointmentStatusText(appointment)}
												</span>
											</div>
										</div>
									</CardContent>
								</Card>
							);
						})}
					</div>

					<div className="flex justify-between">
						<Button variant="outline" onClick={onCancel}>
							{t("common.cancel") || "Cancel"}
						</Button>
						<Button
							onClick={handleContinue}
							disabled={!selectedAppointmentId || appointments.length === 0}
						>
							{t("common.continue") || "Continue"}
						</Button>
					</div>
				</>
			)}
		</div>
	);
}
