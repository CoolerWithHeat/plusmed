import { Eye, FileText, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { IPatientDocument } from "@/services/documents";
import { DocumentPreviewDrawer } from "./doc-view-drawer";

interface IDocumentCardProps {
  document: IPatientDocument;
  onEdit: (doc: IPatientDocument) => void;
  onDelete: (documentId: number) => void;
}

export const DocumentCard = ({
  document,
  onEdit,
  onDelete,
}: IDocumentCardProps) => {
  const { t } = useTranslation();

  const documentName = document.documentName || document.name;
  const displayName = documentName || t("dashboard.myDocuments.untitled");

  return (
    <div className="group relative rounded-xl overflow-hidden border border-border bg-card transition-all hover:shadow-sm hover:border-gray-300">
      {/* Document Preview Image */}
      <div className="relative h-40 bg-muted flex items-center justify-center overflow-hidden">
        {document.imageThumbnailUrl ? (
          <img
            src={document.imageThumbnailUrl}
            alt={displayName}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <FileText size={48} className="opacity-50" />
            <span className="text-xs">
              {t("dashboard.myDocuments.noPreview")}
            </span>
          </div>
        )}

        {/* Black Overlay on Hover */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        {/* Hover Overlay with Actions */}
        <div className="absolute inset-0 bg-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <DocumentPreviewDrawer
            document={{
              patientDocumentId: document.patientDocumentId,
              fileUrl: document.fileUrl,
              documentName: documentName,
              imageThumbnailUrl: document.imageThumbnailUrl,
              description: document.description,
              name: document.name,
            }}
            isPatientDocument={true}
            trigger={
              <Button
                variant="secondary"
                size="icon"
                className="h-9 w-9 bg-white/90 hover:bg-white text-gray-900"
                aria-label={t("common.view")}
              >
                <Eye className="size-4" />
              </Button>
            }
          />
          <Button
            variant="secondary"
            size="icon"
            className="h-9 w-9 bg-white/90 hover:bg-white text-gray-900"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(document);
            }}
            aria-label={t("common.edit")}
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="h-9 w-9 bg-white/90 hover:bg-white text-destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(document.patientDocumentId || 0);
            }}
            aria-label={t("common.delete")}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>

        {/* Mobile Menu (Top Right) */}
        <div className="absolute top-2 right-2 md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                className="h-8 w-8 bg-white/90 hover:bg-white text-gray-900"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreVertical className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DocumentPreviewDrawer
                document={{
                  patientDocumentId: document.patientDocumentId,
                  fileUrl: document.fileUrl,
                  documentName: documentName,
                  imageThumbnailUrl: document.imageThumbnailUrl,
                  description: document.description,
                  name: document.name,
                }}
                isPatientDocument={true}
                trigger={
                  <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Eye className="size-4 mr-2" />
                    {t("common.view")}
                  </DropdownMenuItem>
                }
              />
              <DropdownMenuItem onClick={() => onEdit(document)}>
                <Pencil className="size-4 mr-2" />
                {t("common.edit")}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(document.patientDocumentId || 0)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="size-4 mr-2" />
                {t("common.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Document Info */}
      <div className="p-4">
        <h3 className="font-semibold text-sm truncate" title={displayName}>
          {displayName}
        </h3>
        {document.createdDate && (
          <p className="text-xs text-muted-foreground mt-1">
            {new Date(document.createdDate).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
};
