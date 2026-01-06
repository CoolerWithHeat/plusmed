import { format } from "date-fns";
import { MinusIcon, Users } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
	formatPhoneNumberIntl,
	isValidPhoneNumber,
} from "react-phone-number-input";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { DataTableColumnHeader } from "@/components/data-table";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import type { ExtendedColumnDef } from "@/components/types/data-table";
import { H2 } from "@/components/typography";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DataTable } from "@/components/ui/data-table";
import { RatePagination } from "@/components/ui/rate-pagination";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { PatientsService } from "@/services/_authenticated/patients";
import type { IPatient } from "@/types/_authenticated/patient";
import { useLocale } from "../../../hooks/use-locale";
import { getAgeLabel } from "@/utils/age-label";

const { useFetchMyPatients } = new PatientsService();

export default function PatientsPage() {
	const { t } = useTranslation();
	const location = useLocation();
	const { page, take } = usePagination();
	const { i18n } = useTranslation();
	const lang = i18n.language as "uz-UZ" | "en-US" | "ru-RU";

	const { data, isPending } = useFetchMyPatients({
		page: page || initialPaginationParams.page,
		offset: take || initialPaginationParams.pageSize,
	});

	const { currentLocale } = useLocale();

	const currentPage = Math.max(1, Number(page) || 1);
	const pageSize = Math.max(
		1,
		Number(take) || Number(initialPaginationParams.pageSize),
	);

	const allPatients = useMemo<IPatient[]>(
		() => data?.appointmentResponses || [],
		[data],
	);

	const navigation = useNavigate();

	const total = allPatients.length;

	const patients = useMemo(() => {
		const startIndex = (+currentPage - 1) * +pageSize;
		const endIndex = startIndex + pageSize;

		return allPatients.flatMap((patient, index) =>
			index >= startIndex && index < endIndex ? [patient] : [],
		);
	}, [allPatients, currentPage, pageSize]);

	const columns: ExtendedColumnDef<IPatient, string>[] = [
		{
			accessorKey: "patientId",
			header: "ID",
			cell: ({ row }) => <span>#{row?.original?.patientId}</span>,
			cellId: "0",
		},

		{
			accessorKey: "patientName",
			header: t("dashboard.myPatients.patient"),
			cell: ({ row }) => {
				const { patientName, patientImage } = row.original;
				return (
					<div className="flex items-center gap-3">
						<Avatar className="size-10">
							<AvatarImage src={patientImage} alt={patientName} />
							<AvatarFallback>{patientName?.charAt(0)?.toUpperCase()}</AvatarFallback>
						</Avatar>
						<span className="font-medium">{patientName || <MinusIcon />}</span>
					</div>
				);
			},
			cellId: "1",
		},

		{
			accessorKey: "age",
			header: ({ column }) => (
				<DataTableColumnHeader
					title={t("dashboard.myPatients.age")}
					column={column}
				/>
			),
			cell: ({ row }) => {
				const dateOfBirth = row.original.age;

				if (!dateOfBirth) {
					return <MinusIcon className="size-4 text-muted-foreground" />;
				}

				const birthDate = new Date(dateOfBirth);
				const today = new Date();
				let age = today.getFullYear() - birthDate.getFullYear();
				const monthDiff = today.getMonth() - birthDate.getMonth();

				if (
					monthDiff < 0 ||
					(monthDiff === 0 && today.getDate() < birthDate.getDate())
				) {
					age--;
				}

				return (
					<div className="flex flex-col">
						<span>
							{age} {getAgeLabel(age, lang)}
						</span>
						<span className="text-xs text-muted-foreground">
							{format(birthDate, "MMM dd, yyyy", { locale: currentLocale })}
						</span>
					</div>
				);

			},
			cellId: "2",
		},
		{
			accessorKey: "mobileNumber",
			header: ({ column }) => (
				<DataTableColumnHeader
					title={t("dashboard.myPatients.phone")}
					column={column}
				/>
			),
			cell: ({ row }) =>
				row.original.mobileNumber ? (
					<span className="font-mono text-sm">
						{isValidPhoneNumber(row.original.mobileNumber)
							? formatPhoneNumberIntl(row.original.mobileNumber)
							: row.original.mobileNumber}
					</span>
				) : (
					<MinusIcon className="size-4 text-muted-foreground" />
				),
			cellId: "3",
		},
		{
			accessorKey: "callCount",
			header: t("dashboard.myPatients.calls"),
			cell: ({ row }) => (
				<span className="text-center">{row.original.callCount || 0}</span>
			),
			cellId: "4",
		},
	];

	return (
		<>
			<div className="mb-5 ml-2">
				<DynamicBreadcrumbs
					items={[
						{
							link: location.pathname,
							title: t("navigationLinks.my-patients"),
						},
					]}
				/>
			</div>

			<PageWrapper className="bg-background rounded-lg p-4">
				<div className="flex items-center justify-between">
					<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
						{t("navigationLinks.my-patients")}
					</H2>
				</div>
				<div className="space-y-4 mt-5">
					<DataTable
						columns={columns}
						data={patients}
						onRowClick={(row) =>
							navigation(`/dashboard/my-patients/${row.patientId}`, {
								state: { mobileNumber: row.mobileNumber },
							})
						}
						isLoading={isPending}
						empty={{
							icon: (
								<Button size="icon-xl" variant="outline" className="rounded-full">
									<Users size={20} />
								</Button>
							),
							title: t("dashboard.myPatients.empty_title"),
							subtitle: t("dashboard.myPatients.empty_description"),
						}}
					/>
				</div>

				<RatePagination total={total} />
			</PageWrapper>
		</>
	);
}
