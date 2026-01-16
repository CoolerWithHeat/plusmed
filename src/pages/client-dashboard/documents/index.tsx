import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, FileXCorner, Pencil, Plus, Trash2 } from "lucide-react";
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
import { Card } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Credenza, CredenzaContent } from "@/components/ui/credenza";
import { DataTable } from "@/components/ui/data-table";
import { AcceptedFileCard } from "@/components/ui/file-upload/accepted-file-card";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/ui/file-upload/drop-zone";
import { Skeleton } from "@/components/ui/skeleton";
import { initialPaginationParams } from "@/constants/pagination";
import { usePagination } from "@/hooks/pagination/use-pagination";
import { queryClient } from "@/providers/global-provider";
import { useAuthStore } from "@/stores/auth-store";
import {
  DocumentsApi,
  type IDocument,
  type IPatientDocument,
} from "@/services/documents";
import { H2 } from "../../../components/typography";
import {
  DocumentSchema,
  type IDocumentSchema,
} from "../doctor-info/_components/schema";
import { useDocumentDataTableColumns } from "./_components/data-table-columns";
import { RatePagination } from "@/components/ui/rate-pagination";
import { DocumentPreviewDrawer } from "./_components/doc-view-drawer";

const {
  useDoctorDocuments,
  usePostDocument,
  useFetchPatientDocuments,
  useUploadPatientDocument,
  useDeleteDocument,
} = new DocumentsApi();

interface ICreateDocumentCredenzaProps {
  open: boolean;
  setOpen: (state: boolean) => void;
  isPatient?: boolean;
  documentToEdit?: IPatientDocument | null;
}

const CreateDocumentCredenza = ({
  open,
  setOpen,
  isPatient = false,
  documentToEdit = null,
}: ICreateDocumentCredenzaProps) => {
  const { t } = useTranslation();
  const [files, setFiles] = useState<File[] | undefined>(undefined);

  const isEditMode = !!documentToEdit;

  const form = useForm<IDocumentSchema>({
    resolver: zodResolver(DocumentSchema(t)),
    defaultValues: {
      documentName: documentToEdit?.documentName || documentToEdit?.name || "",
      file: undefined,
    },
    mode: "onChange",
  });

  const { mutateAsync: uploadDoctor, isPending: isDoctorPending } =
    usePostDocument();
  const { mutateAsync: uploadPatient, isPending: isPatientPending } =
    useUploadPatientDocument();

  const isPending = isDoctorPending || isPatientPending;

  const handleDrop = (files: File[]) => {
    setFiles(files);

    if (!files.length) return;

    form.setValue("file", files[0]);
  };

  const onSubmit = (values: IDocumentSchema) => {
    const uploadFn = isPatient
      ? uploadPatient({
          file: values.file,
          name: values.documentName,
          patientDocumentId: isEditMode
            ? documentToEdit?.patientDocumentId
            : undefined,
        })
      : uploadDoctor({ name: values.documentName, file: values.file });

    uploadFn
      .then(() => {
        toast.success(
          isEditMode
            ? t("dashboard.myDocuments.documentUpdatedSuccess")
            : t("dashboard.myDocuments.documentAddedSuccess")
        );
        queryClient.invalidateQueries({
          queryKey: isPatient ? ["patient-documents"] : ["doctor-documents"],
        });
        setOpen(false);
        form.reset();
        setFiles(undefined);
      })
      .catch((err) => {
        console.log(err);
        toast.error(
          isEditMode
            ? t("dashboard.myDocuments.documentUpdatedError")
            : t("dashboard.myDocuments.documentAddedError")
        );
      });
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
          {isEditMode
            ? t("dashboard.myDocuments.editDocument")
            : t("dashboard.myDocuments.addDocument")}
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
                    <FormLabel>
                      {t("dashboard.myDocuments.documentName")}
                    </FormLabel>
                    <Input
                      {...field}
                      placeholder={t(
                        "dashboard.myDocuments.enter_document_name"
                      )}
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
                    <FormLabel>
                      {t("dashboard.myDocuments.addDocument")}
                    </FormLabel>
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
                          toast.success(
                            t("dashboard.myDocuments.fileAccepted")
                          );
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
                      {t(
                        "dashboard.myDocuments.onlyDocumentAcceptFilesCanUpload"
                      )}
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
                  {isEditMode
                    ? t("dashboard.myDocuments.updateDocument")
                    : t("dashboard.myDocuments.addDocument")}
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
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<number | null>(null);
  const [documentToEdit, setDocumentToEdit] = useState<IPatientDocument | null>(
    null
  );
  const {
    auth: { user },
  } = useAuthStore();
  const { page, take } = usePagination();

  const isPatient = user?.role === "patient";

  // Doctor queries - only fetch if user is NOT a patient
  const { data: doctorData, isLoading: isDoctorLoading } = useDoctorDocuments(
    !isPatient
  );

  // Patient queries - only fetch if user IS a patient
  const { data: patientData, isLoading: isPatientLoading } =
    useFetchPatientDocuments({
      page: page || initialPaginationParams.page,
      size: take || initialPaginationParams.pageSize,
      enabled: isPatient,
    });

  const { mutateAsync: deleteDocument } = useDeleteDocument();

  const columns = useDocumentDataTableColumns();

  const isLoading = isPatient ? isPatientLoading : isDoctorLoading;
  const patientDocuments = patientData?.patientDocuments || [];
  const totalElements = patientData?.totalElements || 0;

  const handleDelete = (documentId: number) => {
    setDocumentToDelete(documentId);
    setIsDeleteDialogOpen(true);
  };

  const handleEdit = (doc: IPatientDocument) => {
    setDocumentToEdit(doc);
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setDocumentToEdit(null);
  };

  const confirmDelete = async () => {
    if (documentToDelete === null) return;

    try {
      await deleteDocument(documentToDelete);
      toast.success(t("dashboard.myDocuments.documentDeletedSuccess"));
      queryClient.invalidateQueries({
        queryKey: isPatient ? ["patient-documents"] : ["doctor-documents"],
      });
    } catch (error) {
      toast.error(t("dashboard.myDocuments.documentDeletedError"));
    } finally {
      setIsDeleteDialogOpen(false);
      setDocumentToDelete(null);
    }
  };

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

        {isPatient ? (
          <>
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {[...Array(16)].map((_, idx) => (
                  <Card key={idx} className="overflow-hidden">
                    <Skeleton className="h-20 w-full" />
                    <div className="p-2 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-8 w-full" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : patientDocuments.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {patientDocuments.map((doc) => (
                    <Card
                      key={doc.patientDocumentId}
                      className="overflow-hidden transition-shadow"
                    >
                      <div className="h-20 bg-muted flex items-center justify-center overflow-hidden">
                        {doc.imageThumbnailUrl ? (
                          <img
                            src={doc.imageThumbnailUrl}
                            alt={doc.documentName || "Document"}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FileXCorner
                            size={36}
                            className="text-muted-foreground"
                          />
                        )}
                      </div>
                      <div className="px-2 space-y-2">
                        <h3 className="font-medium text-sm truncate">
                          {doc.documentName ||
                            t("dashboard.myDocuments.untitled")}
                        </h3>
                        <div className="flex gap-2">
                          <DocumentPreviewDrawer
                            document={{
                              patientDocumentId: doc.patientDocumentId,
                              fileUrl: doc.fileUrl,
                              documentName: doc.documentName || doc.name,
                              imageThumbnailUrl: doc.imageThumbnailUrl,
                              description: doc.description,
                              name: doc.name,
                            }}
                            isPatientDocument={true}
                            trigger={
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1"
                              >
                                <Eye className="size-4" />
                              </Button>
                            }
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => handleEdit(doc)}
                          >
                            <Pencil className="size-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            className="flex-1"
                            onClick={() =>
                              handleDelete(doc.patientDocumentId || 0)
                            }
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
                <RatePagination total={totalElements} />
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Button
                  size="icon-xl"
                  variant="outline"
                  className="rounded-full mb-4"
                >
                  <FileXCorner size={20} />
                </Button>
                <h3 className="text-lg font-semibold mb-2">
                  {t("dashboard.myDocuments.empty_title")}
                </h3>
                <p className="text-muted-foreground">
                  {t("dashboard.myDocuments.empty_description")}
                </p>
              </div>
            )}
          </>
        ) : (
          <DataTable
            columns={columns}
            data={doctorData?.data as IDocument[]}
            isLoading={isLoading}
            empty={{
              icon: (
                <Button
                  size="icon-xl"
                  variant="outline"
                  className="rounded-full"
                >
                  <FileXCorner size={20} />
                </Button>
              ),
              title: t("dashboard.myDocuments.empty_title"),
              subtitle: t("dashboard.myDocuments.empty_description"),
            }}
          />
        )}
      </div>
      <CreateDocumentCredenza
        open={open}
        setOpen={handleCloseDialog}
        isPatient={isPatient}
        documentToEdit={documentToEdit}
      />

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("dashboard.myDocuments.confirmRemoveTitle")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("dashboard.myDocuments.confirmRemoveBody")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </PageWrapper>
  );
}
