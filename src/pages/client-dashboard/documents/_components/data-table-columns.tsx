import { EyeOpenIcon } from "@radix-ui/react-icons";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "../../../../components";
import type { ExtendedColumnDef } from "../../../../components/types/data-table";
import { Small } from "../../../../components/typography";
import { useConfirm } from "../../../../contexts/confirm-modal/confirm-provider";
import { DocumentsApi, type IDocument } from "../../../../services/documents";
import { DocumentPreviewDrawer } from "./doc-view-drawer";

const { useDeleteDocument } = new DocumentsApi();

export function useDocumentDataTableColumns() {
	const { t } = useTranslation();
	const queryClient = useQueryClient();

	const { mutateAsync, isPending } = useDeleteDocument();

	const confirm = useConfirm();

	function onConfirm(doc: IDocument) {
		confirm({
			title: t("dashboard.myDocuments.confirmRemoveTitle"),
			body: t("dashboard.myDocuments.confirmRemoveBody"),
			actionButton: t("common.delete"),
			cancelButton: t("common.back"),
			cancelActionDisabled: false,
		}).then(() => onDeleteDocument(doc));
	}

	function onDeleteDocument(doc: IDocument) {
		mutateAsync(doc?.doctorDocumentId as number, {
			onSuccess() {
				toast.success(t("dashboard.myDocuments.documentDeletedSuccess"));
				queryClient.invalidateQueries({
					queryKey: ["doctor-documents"],
				});
			},
			onError: (err) => {
				toast.error(t("dashboard.myDocuments.documentDeletedError"));
				console.log(err);
			},
		});
	}

	const columns: ExtendedColumnDef<IDocument, string>[] = [
		{
			accessorKey: "id",
			header: "ID",
			cell: ({ row }) => row.index + 1,
			cellId: "0",
		},
		{
			accessorKey: "imageThumbnailUrl",
			header: t("dashboard.myDocuments.document"),
			cell: ({ row }) => (
				<DocumentPreviewDrawer
					document={row.original as IDocument}
					trigger={
						<img
							src={row.getValue("imageThumbnailUrl") as string}
							alt="User avatar"
							className="h-10 w-10 object-contain rounded-sm overflow-hidden"
						/>
					}
				/>
			),
			cellId: "1",
		},
		{
			accessorKey: "document_name",
			header: t("dashboard.myDocuments.documentName_column"),
			cell: ({ row }) => <Small>{row.original.documentName}</Small>,
			cellId: "2",
		},
		{
			accessorKey: "action",
			header: t("common.actions"),
			cell: ({ row }) => {
				const doc = row.original;
				return (
					<div className="flex gap-2">
						<DocumentPreviewDrawer
							document={doc}
							trigger={
								<Button size="icon-sm" variant="ghost">
									<EyeOpenIcon className="size-4" />
								</Button>
							}
						/>
						<Button
							size="icon-sm"
							disabled={isPending}
							variant="destructive"
							onClick={() => onConfirm(doc)}
							className="p-0 px-2"
						>
							<Trash2 className="size-4 text-white" />
						</Button>
					</div>
				);
			},
			cellId: "3",
		},
	];

	return columns;
}
