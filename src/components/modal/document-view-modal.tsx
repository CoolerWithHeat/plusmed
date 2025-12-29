import type { ReactNode } from "react";
import GlobalPdfViewer from "../pdf-viewer";
import type { IDocument } from "@/services/documents";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";

interface IParams {
    document: IDocument,
    trigger: ReactNode
}

export const DocumentModalViewModal = ({ document, trigger }: IParams) => {
    console.log(document);

    const isPdf = document?.fileUrl?.includes("pdf");
    return (
        <Dialog>
            <DialogTrigger>
                {trigger}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[800px] h-fit bg-background">
                {
                    isPdf ? (
                        <GlobalPdfViewer fileUrl={document?.fileUrl as string} initialPage={1} containerClass="p-1 sm:w-[750px] h-[90vh] mx-auto" />
                    ) : (
                        <div className="sm:w-[750px] mx-auto p-2  flex flex-col items-start space-y-4">
                            <img src={document.fileUrl} alt={document.documentName} className="w-full h-full object-contain rounded-sm overflow-hidden" />
                            <div className="py-4 border w-full"></div>
                        </div>
                    )
                }
            </DialogContent>
        </Dialog>
    )
}