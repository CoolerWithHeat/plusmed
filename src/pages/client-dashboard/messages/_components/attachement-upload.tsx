import { Paperclip } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
	Dropzone,
	DropzoneContent,
	DropzoneEmptyState,
} from "@/components/ui/file-upload/drop-zone";
import {
	Button,
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "../../../../components";
import { AcceptedFileCard } from "../../../../components/ui/file-upload/accepted-file-card";

export default function AttachmentUpload() {
	const [open, setOpen] = useState<boolean>(false);

	const { t } = useTranslation();

	const [files, setFiles] = useState<File[] | undefined>(undefined);

	const handleDrop = (acceptedFiles: File[]) => {
		setFiles(acceptedFiles);
	};

	return (
		<Dialog onOpenChange={setOpen} open={open}>
			<DialogTrigger asChild>
				<Button
					variant="ghost"
					size="icon"
					className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-transparent"
				>
					<Paperclip className="h-4 w-4" />
				</Button>
			</DialogTrigger>

			<DialogContent className="data-[state=open]:!zoom-in-100 data-[state=open]:slide-in-from-bottom-20 data-[state=open]:duration-600 sm:max-w-[425px]">
				<DialogHeader>
					<DialogTitle className="text-lg font-semibold">
						{t("fileUpload.uploadFile")} {t("fileUpload.files")}
					</DialogTitle>
				</DialogHeader>

				<Dropzone
					accept={{
						"image/*": [],
						"application/pdf": [],
					}}
					maxFiles={10}
					maxSize={1024 * 1024 * 10}
					minSize={1024}
					onDrop={(acceptedFiles, fileRejection) => {
						if (acceptedFiles.length) {
							handleDrop(acceptedFiles);
						}
						if (fileRejection.length) {
						}
					}}
					onError={(error) => toast.error(error?.message)}
					files={files}
				>
					<DropzoneEmptyState />
					<DropzoneContent />
				</Dropzone>
				<div className="grid grid-cols-3 mt-2">
					{files?.map((file) => (
						<AcceptedFileCard
							key={file.name}
							file={files[0]}
							onRemove={() => {
								setFiles(undefined);
							}}
						/>
					))}
				</div>
			</DialogContent>
		</Dialog>
	);
}
