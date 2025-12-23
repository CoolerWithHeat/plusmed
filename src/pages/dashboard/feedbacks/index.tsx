import type { ColumnDef } from "@tanstack/react-table";
import { MinusIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import PageWrapper from "@/components/common/page-wrapper";
import { H4 } from "@/components/typography";
import { DataTable } from "@/components/ui/data-table";
import type { IFeedback } from "@/types/_authentificated/feedbacks";
import { formatDateLocal } from "@/utils/date-format";

export default function Feedbacks() {
	const { t } = useTranslation();

	const columns: ColumnDef<IFeedback, string>[] = [
		{
			accessorKey: "id",
			header: "ID",
			cell: ({ row }) => row.index + 1,
		},
		{
			accessorKey: "patient_name",
			header: t("dashboard.feedbacks.patient_name"),
			cell: ({ row }) => row.original.patient_name,
		},
		{
			accessorKey: "createdDate",
			header: t("dashboard.feedbacks.created_date"),
			cell: ({ row }) => formatDateLocal(row.original.createdDate),
		},
		{
			accessorKey: "feedback_text",
			header: t("dashboard.feedbacks.feedback_text"),
			cell: ({ row }) =>
				row.original.feedback_text ? row.original.feedback_text : <MinusIcon />,
		},
	];

	return (
		<PageWrapper className="bg-background px-4 rounded-lg">
			<H4 className="text-start">{t("navigationLinks.feedbacks")}</H4>
			<DataTable columns={columns} data={[]} />
		</PageWrapper>
	);
}
