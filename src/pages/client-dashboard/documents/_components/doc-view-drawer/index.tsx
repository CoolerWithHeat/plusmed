import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import type { IDocument, IPatientDocument } from "@/services/documents";
import { DocumentsApi } from "@/services/documents";
import GlobalPdfViewer from "../../../../../components/pdf-viewer";
import {
  Credenza,
  CredenzaContent,
  CredenzaTrigger,
} from "../../../../../components/ui/credenza";
import { FullScreenLoader } from "@/components/loader";

const { useGetPatientDocument } = new DocumentsApi();

interface IParams {
  document: IDocument | IPatientDocument;
  trigger: ReactNode;
  isPatientDocument?: boolean;
}

export const DocumentPreviewDrawer = ({
  document,
  trigger,
  isPatientDocument = false,
}: IParams) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [actualFileUrl, setActualFileUrl] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const { mutateAsync: getPatientDocument, isPending: isFetchingDocument } =
    useGetPatientDocument();

  const fileUrl = isPatientDocument ? actualFileUrl : document?.fileUrl;
  const isPdf = fileUrl?.includes("pdf");
  const documentName =
    document.documentName || (document as IPatientDocument).name;

  // Fetch actual document URL when opening patient document
  useEffect(() => {
    if (isOpen && isPatientDocument && !actualFileUrl && !fetchError) {
      const patientDoc = document as IPatientDocument;
      console.log("Fetching patient document:", patientDoc);

      getPatientDocument({
        patientDocumentId: patientDoc.patientDocumentId,
        documentName: patientDoc.documentName || patientDoc.name,
      })
        .then((response) => {
          console.log("Patient document API response:", response);

          // Try multiple possible response structures
          let url = response?.fileUrl;

          // Check if response is nested
          if (!url && response?.data) {
            url = response.data.fileUrl;
          }

          // Check if it's in object property
          if (!url && response?.object) {
            url = response.object.fileUrl;
          }

          if (url) {
            console.log("Successfully retrieved file URL:", url);
            setActualFileUrl(url);
            setFetchError(null);
          } else {
            console.error(
              "No fileUrl found in response. Full response:",
              JSON.stringify(response, null, 2)
            );
            setFetchError("Unable to retrieve document URL from server");
          }
        })
        .catch((error) => {
          console.error("Error fetching patient document:", error);
          console.error(
            "Error details:",
            error.response?.data || error.message
          );
          setFetchError(`Failed to load document: ${error.message}`);
        });
    }
  }, [
    isOpen,
    isPatientDocument,
    actualFileUrl,
    fetchError,
    document,
    getPatientDocument,
  ]);

  // Reset state when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setActualFileUrl(null);
      setImageLoading(true);
      setFetchError(null);
    }
  }, [isOpen]);

  return (
    <Credenza open={isOpen} onOpenChange={setIsOpen}>
      <CredenzaTrigger asChild>{trigger}</CredenzaTrigger>

      <CredenzaContent className="lg:w-3/4 w-full h-full bg-background">
        <h3 className="text-lg font-semibold mb-3">{documentName}</h3>

        {fetchError ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <p className="text-destructive">{fetchError}</p>
            <p className="text-sm text-muted-foreground">
              Please try again or contact support
            </p>
          </div>
        ) : isFetchingDocument || (isPatientDocument && !fileUrl) ? (
          <FullScreenLoader />
        ) : !fileUrl ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-destructive">No file URL available</p>
          </div>
        ) : isPdf ? (
          <GlobalPdfViewer
            fileUrl={fileUrl}
            initialPage={1}
            containerClass="p-1 sm:w-11/12 h-screen mx-auto"
          />
        ) : (
          <div className="sm:w-screen mx-auto p-2 flex flex-col items-center space-y-4">
            {/* Loader */}
            {imageLoading && (
              <div className="flex items-center justify-center w-full h-full">
                <span className="text-sm text-muted-foreground">
                  Loading image...
                </span>
              </div>
            )}

            <img
              src={fileUrl}
              alt={documentName}
              onLoad={() => setImageLoading(false)}
              onError={() => setImageLoading(false)}
              className={`p-1 sm:w-full h-screen rounded-sm ${
                imageLoading ? "hidden" : "block"
              }`}
            />
          </div>
        )}
      </CredenzaContent>
    </Credenza>
  );
};
