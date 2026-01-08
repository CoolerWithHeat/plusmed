import { zodResolver } from "@hookform/resolvers/zod";
import { FileXCorner, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
	Button,
	Form,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
	Input,
} from "@/components";
import PageWrapper from "@/components/common/page-wrapper";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { Credenza, CredenzaContent } from "@/components/ui/credenza";
import { DataTable } from "@/components/ui/data-table";
import { AcceptedFileCard } from "@/components/ui/file-upload/accepted-file-card";
import {
	Dropzone,
	DropzoneContent,
	DropzoneEmptyState,
} from "@/components/ui/file-upload/drop-zone";
import { queryClient } from "@/providers/global-provider";
import { DocumentsApi, type IDocument } from "@/services/documents";
import { H2 } from "../../../components/typography";
import {
	DocumentSchema,
	type IDocumentSchema,
} from "../doctor-info/_components/schema";
import { useDocumentDataTableColumns } from "./_components/data-table-columns";

const { useDoctorDocuments, usePostDocument } = new DocumentsApi();

interface ICreateDocumentCredenzaProps {
	open: boolean;
	setOpen: (state: boolean) => void;
}

const CreateDocumentCredenza = ({
	open,
	setOpen,
}: ICreateDocumentCredenzaProps) => {
	const { t } = useTranslation();
	const [files, setFiles] = useState<File[] | undefined>(undefined);

	const form = useForm<IDocumentSchema>({
		resolver: zodResolver(DocumentSchema(t)),
		defaultValues: {
			documentName: "",
			file: undefined,
		},
		mode: "onChange",
	});

	const { mutateAsync, isPending } = usePostDocument();

	const handleDrop = (files: File[]) => {
		setFiles(files);

		if (!files.length) return;

		form.setValue("file", files[0]);
	};

	const onSubmit = (values: IDocumentSchema) => {
		mutateAsync(
			{ name: values.documentName, file: values.file },
			{
				onSuccess() {
					toast.success(t("dashboard.myDocuments.documentAddedSuccess"));
					queryClient.invalidateQueries({
						queryKey: ["doctor-documents"],
					});
					setOpen(false);
					form.reset();
					setFiles(undefined);
				},
				onError(err) {
					console.log(err);
					toast.error(t("dashboard.myDocuments.documentAddedError"));
				},
			},
		);
	};

	function onReset() {
		form.reset();
		setFiles(undefined);
	}

	return (
		<Credenza
			open={open}
			onOpenChange={(openState: boolean) => setOpen(openState)}
		>
			<CredenzaContent className="w-full md:max-w-lg h-[calc(100vh-4rem)] md:h-full">
				<h3 className="text-lg font-semibold mb-3">
					{t("dashboard.myDocuments.addDocument")}
				</h3>
				<div className="relative h-full">
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit(onSubmit)}
							className="relative h-full grid flex-1 auto-rows-min gap-4 space-y-5"
						>
							<FormField
								control={form.control}
								name="documentName"
								render={({ field }) => (
									<FormItem>
										<FormLabel>{t("dashboard.myDocuments.documentName")}</FormLabel>
										<Input
											{...field}
											placeholder={t("dashboard.myDocuments.enter_document_name")}
										/>
										<FormMessage />
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="file"
								render={({ field }) => (
									<FormItem>
										<FormLabel>{t("dashboard.myDocuments.addDocument")}</FormLabel>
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
													toast.success(t("dashboard.myDocuments.fileAccepted"));
													handleDrop(acceptedFiles);
													field.onChange(acceptedFiles[0]);
												}
												if (fileRejection.length) {
													toast.error(t("dashboard.myDocuments.fileError"));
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
														form.setValue("file", {} as File);
													}}
												/>
											))}
										</div>
										<FormDescription className="text-sm">
											{t("dashboard.myDocuments.onlyDocumentAcceptFilesCanUpload")}
										</FormDescription>
										<FormMessage />
									</FormItem>
								)}
							/>
							<div className="absolute w-full bottom-0 flex flex-col space-y-2">
								<Button
									onClick={onReset}
									className="py-4"
									variant={"outline"}
									type="reset"
								>
									{t("dashboard.myDocuments.reset")}
								</Button>
								<Button
									disabled={isPending}
									className="py-4"
									isLoading={isPending}
									type="submit"
								>
									{t("dashboard.myDocuments.addDocument")}
								</Button>
							</div>
						</form>
					</Form>
				</div>
			</CredenzaContent>
		</Credenza>
	);
};

export default function Documents() {
	const { t } = useTranslation();
	const [open, setOpen] = useState<boolean>(false);
	const { data, isLoading } = useDoctorDocuments();
	const columns = useDocumentDataTableColumns();

	return (
		<PageWrapper className="space-y-4">
			<DynamicBreadcrumbs
				items={[
					{
						link: location.pathname,
						title: t("navigationLinks.documents"),
					},
				]}
			/>
			<div className="px-4 bg-background p-4 rounded-lg space-y-4">
				<div className="flex items-center justify-between">
					<H2 className="border-none font-montserrat lg:text-xl md:text-lg text-base py-0">
						{t("dashboard.myDocuments.title")}
					</H2>
					<Button onClick={() => setOpen(true)}>
						<Plus className="size-4 text-primary-foreground" />
						<span>{t("dashboard.myDocuments.addDocument")}</span>
					</Button>
				</div>
				<DataTable
					columns={columns}
					data={data?.data as IDocument[]}
					isLoading={isLoading}
					empty={{
						icon: (
							<Button size="icon-xl" variant="outline" className="rounded-full">
								<FileXCorner size={20} />
							</Button>
						),
						title: t("dashboard.feedbacks.empty_title"),
						subtitle: t("dashboard.feedbacks.empty_description"),
					}}
				/>
			</div>
			<CreateDocumentCredenza open={open} setOpen={setOpen} />
		</PageWrapper>
	);
}
