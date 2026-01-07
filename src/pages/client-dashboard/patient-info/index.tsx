import { Download, FileText, Mars, PhoneIcon, Share2Icon, Venus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import type { ExtendedColumnDef } from "@/components/types/data-table";
import UserDialogram from "@/pages/client-dashboard/general/_components/user-diogram";
import type { IPatientDocument } from "@/services/documents";
import { formatDateLocal } from "@/utils/date-format";
import { useClipboard } from "@/hooks/use-copy";
import { PatientsService } from "@/services/_authenticated/patients";
import MessageIcon from "@/components/icons/message";
import { formatPhoneNumberIntl } from "react-phone-number-input";
<<<<<<< HEAD
import PrescriptionCard from "./_components/prescription-card";
import { NewPrescriptionCard } from "./_components/create-prescription";
import { useTheme } from "@/providers/theme-provider";
import { useState } from "react";
import CreatePrescriptionDialog from "./_components/create-prescription-dialog";
=======
>>>>>>> 6450b976595d061b9dd7ebc35990dd46b810cb70

const PatientInfo = () => {
	const { t } = useTranslation();
	const { patientId } = useParams();
	const navigate = useNavigate();
	const location = useLocation();
	const mobileNumber = location.state?.mobileNumber || "-";
	const { copyToClipboard } = useClipboard();
	const { resolvedTheme } = useTheme();

	const [prescriptionOpen, setPrescriptionOpen] = useState(false);

	const { data: patient, isLoading } =
		new PatientsService().useFetchPatientProfile(
			Number(patientId),
		);

	const handleShare = () => {
		const fullUrl = `${window.location.origin}${location.pathname}${location.search}`;
		copyToClipboard(fullUrl, "landing-parts.doctor-profile.link-copied");
	};

	const handleMessage = () => {
		navigate(`/dashboard/messages?patientId=${patient?.id}`);
	};

	if (isLoading) return <div>{t("common.loading")}</div>;
	if (!patient) return <div>{t("common.patient-not-found")}</div>;
	const birthDate = formatDateLocal(patient.dob);


	// Documents table columns
	const documentsColumns: ExtendedColumnDef<IPatientDocument, string>[] = [
		{
			accessorKey: "id",
			header: "ID",
			cell: ({ row }) => row.index + 1,
			cellId: "0",
		},
		{
			accessorKey: "documentName",
			header: t("dashboard.myDocuments.documentName_column"),
			cell: ({ row }) => (
				<div className="flex items-center gap-2">
					<FileText className="w-4 h-4 text-primary" />
					<span>{row.original.documentName}</span>
				</div>
			),
			cellId: "1",
		},
		{
			accessorKey: "actions",
			header: t("common.actions"),
			cell: ({ row }) => (
				<a
					href={row.original.fileUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					<Button variant="ghost" size="sm" className="h-8 w-8 p-0">
						<Download className="w-4 h-4" />
					</Button>
				</a>
			),
			cellId: "2",
		},
	];

	return (
		<>
			<div className="mb-5 ml-2 cursor-pointer">
				<DynamicBreadcrumbs
					items={[
						{
							link: "/dashboard/my-patients",
							title: t("navigationLinks.my-patients"),
						},
						{
							link: location.pathname,
							title: patient.fullName,
						},
					]}
				/>
			</div>
			<div className="flex flex-col gap-4">
				<PageWrapper className="bg-background p-4 rounded-lg space-y-4">
					<div className=" rounded-lg flex items-start justify-between p-4">
						<div className="flex flex-col space-y-5">
							<div className="flex gap-3">
								<img
									src={patient.profileImageUrl ?? "/avatar.png"}
									alt={patient.fullName}
									className="rounded-lg w-40 h-40 object-cover"
								/>

								<div className="space-y-2 flex flex-col justify-center">
									<h2 className="text-2xl font-semibold">
										{patient.fullName}
									</h2>

									<span>
										{birthDate}
									</span>
									<span>
										{formatPhoneNumberIntl(mobileNumber)}
									</span>
									{patient?.email && <span>{patient.email}</span>}
									<div className="flex mb-8 gap-2 justify-start">
										<Badge className="flex items-center gap-2 w-40 bg-vibe-pure-pink text-primary hover:bg-vibe-pure-pink px-6 py-2 rounded-lg border-0 [&>svg]:size-6">
											{patient.gender === "1" ? <Mars size={20} /> : <Venus size={20} />}
											<p className="font-semibold font-montserrat text-base">
												{patient.gender === "1"
													? t("landing-parts.doctor-profile.male")
													: t("landing-parts.doctor-profile.female")}
											</p>
										</Badge>
									</div>
								</div>
							</div>
							<div className="flex gap-3">
								<Button
									size="icon-xl"
									className="col-span-1 bg-primary hover:bg-specialist-primary-hover rounded-xl"
									onClick={handleShare}
								>
									<Share2Icon />
								</Button>
								<Button
									size="icon-xl"
									className="col-span-1 bg-primary hover:bg-specialist-primary-hover rounded-xl"
									onClick={handleMessage}
								>
									<MessageIcon />
								</Button>
								<Button
									size="icon-xl"
									className="col-span-1 bg-primary hover:bg-specialist-primary-hover rounded-xl"
								>
									<PhoneIcon className="fill-white" size={18} />
								</Button>
							</div>
						</div>
						{patient.vitals && (
							<UserDialogram
								userInfo={{
									height: patient.vitals.height?.toString() ?? "-",
									weight: patient.vitals.weight?.toString() ?? "-",
									heartRate: patient?.vitals?.heart_beat && patient?.vitals?.heart_beat > 0 ? String(patient.vitals.heart_beat) : "-",
									bloodPressure: patient.vitals.blood_pressure?.toString() ?? "-",
								}}
								variant={resolvedTheme === "dark" ? "secondary" : "compact"}
							/>
						)}


					</div>
				</PageWrapper>
				<PageWrapper className="bg-background p-4 rounded-lg space-y-4">
					<div className="rounded-lg p-4">
						<h2 className="text-lg font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
							{t("dashboard.myPatients.prescriptions")}
						</h2>

						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
							<NewPrescriptionCard onClick={() => {
								setPrescriptionOpen(true);
							}} />

							{patient.prescriptionList?.map((prescription) => (
								<PrescriptionCard
									key={prescription.id}
									prescription={prescription}
								/>
							))}
						</div>

					</div>
				</PageWrapper>


				<PageWrapper className="bg-background p-4 rounded-lg space-y-4">
					<div className=" rounded-lg p-4">
						<h2 className="text-lg font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
							{t("dashboard.myPatients.documents")}
						</h2>
						<DataTable
							columns={documentsColumns}
							data={patient.patientDocumentList || []}
							isLoading={isLoading}
							empty={{
								icon: (
									<Button size="icon-xl" variant="outline" className="rounded-full">
										<FileText size={20} />
									</Button>
								),
								title: t("dashboard.myPatients.noDocuments"),
							}}
						/>
					</div>
				</PageWrapper>

			</div>
			<CreatePrescriptionDialog
				open={prescriptionOpen}
				onClose={() => setPrescriptionOpen(false)}
			/>

<<<<<<< HEAD
=======
				</div>

				<div className=" rounded-lg p-4">
					<h2 className="text-lg font-semibold mb-4">
						{t("dashboard.myPatients.documents")}
					</h2>
					<DataTable
						columns={documentsColumns}
						data={patient.patientDocumentList || []}
						isLoading={isLoading}
						empty={{
							icon: (
								<Button size="icon-xl" variant="outline" className="rounded-full">
									<FileText size={20} />
								</Button>
							),
							title: t("dashboard.myPatients.noDocuments"),
						}}
					/>
				</div>

				<div className="border rounded-lg p-4 space-y-4">
					<div className="flex items-center justify-between">
						<h2 className="text-lg font-semibold ">
							{t("dashboard.myPatients.prescriptions")}
						</h2>

					</div>
					<DataTable
						columns={prescriptionsColumns}
						data={patient.prescriptionList || []}
						isLoading={isLoading}
						empty={{
							icon: (
								<Button size="icon-xl" variant="outline" className="rounded-full">
									<FileText size={20} />
								</Button>
							),
							title: t("dashboard.myPatients.noPrescriptions"),
						}}
					/>
				</div>
			</PageWrapper>
>>>>>>> 6450b976595d061b9dd7ebc35990dd46b810cb70
		</>
	);
};


export default PatientInfo;
