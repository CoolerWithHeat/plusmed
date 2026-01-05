import { useState } from "react";
import type { ReactNode } from "react";
import type { IDocument } from "@/services/documents";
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
	const [imageLoading, setImageLoading] = useState(true);

	return (
		<Credenza>
			<CredenzaTrigger asChild>{trigger}</CredenzaTrigger>

			<CredenzaContent className="lg:w-3/4 w-full h-full bg-background">
				<h3 className="text-lg font-semibold mb-3">
					{document.documentName}
				</h3>

				{isPdf ? (
					<GlobalPdfViewer
						fileUrl={document?.fileUrl as string}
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
							src={document.fileUrl}
							alt={document.documentName}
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
