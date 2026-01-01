import type { IDocument } from "@/services/documents";
import type { ReactNode } from "react";
import GlobalPdfViewer from "../../../../../components/pdf-viewer";
import {
	Credenza,
	CredenzaContent,
	CredenzaTrigger,
} from "../../../../../components/ui/credenza";

interface IParams {
	document: IDocument;
	trigger: ReactNode;
}

export const DocumentPreviewDrawer = ({ document, trigger }: IParams) => {
	const isPdf = document?.fileUrl?.includes("pdf");
	return (
		<Credenza>
			<CredenzaTrigger asChild>{trigger}</CredenzaTrigger>
			<CredenzaContent className="lg:w-3/4 w-full h-fit bg-background">
				<h3 className="text-lg font-semibold mb-3">{document.documentName}</h3>
				{isPdf ? (
					<GlobalPdfViewer
						fileUrl={document?.fileUrl as string}
						initialPage={1}
						containerClass="p-1 sm:w-11/12 h-screen mx-auto"
					/>
				) : (
					<div className="sm:w-screen mx-auto p-2  flex flex-col items-start space-y-4">
						<img
							src={document.fileUrl}
							alt={document.documentName}
							className="w-full h-full object-contain rounded-sm overflow-hidden"
						/>
						<div className="py-4 border w-full"></div>
					</div>
				)}
			</CredenzaContent>
		</Credenza>
	);
};
