import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, FileXCorner, Plus, Trash2 } from "lucide-react";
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
import type { ExtendedColumnDef } from "@/components/types/data-table";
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
import {
  DocumentSchema,
  type IDocumentSchema,
} from "../doctor-info/_components/schema";
import { DynamicBreadcrumbs } from "@/components/dynamic-breadcrumb";
import { DocumentModalViewModal } from "@/components/modal/document-view-modal";
import { Badge } from "@/components/ui/badge";

const { useDoctorDocuments, usePostDocument, useDeleteDocument } =
  new DocumentsApi();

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

  const { mutateAsync } = usePostDocument();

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
          form.reset({
            documentName: "",
            file: undefined,
          });
          setFiles(undefined);
        },
        onError() {
          toast.error(t("dashboard.myDocuments.documentAddedError"));
        },
      }
    );
  };

  return (
    <Credenza
      open={open}
      onOpenChange={(openState: boolean) => setOpen(openState)}
    >
      <CredenzaContent className="w-full md:max-w-lg">
        <h3 className="text-lg font-semibold">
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
                <Button className="py-4" variant={"outline"} type="reset">
                  {t("dashboard.myDocuments.reset")}
                </Button>
                <Button className="py-4" type="submit">
                  {t("dashboard.myDocuments.add")}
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

  const { mutateAsync, isPending } = useDeleteDocument();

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
        <DocumentModalViewModal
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
      cell: ({ row }) => (
        <Badge variant={"outline"}>{row.original.documentName}</Badge>
      ),
      cellId: "2",
    },
    {
      accessorKey: "action",
      header: t(""),
      cell: ({ row }) => {
        const doc = row.original;

        return (
          <div className="flex gap-2 justify-end">
            <DocumentModalViewModal
              document={doc}
              trigger={
                <Button size="sm" variant="ghost" className="p-0 px-2">
                  <Eye className="size-4" />
                </Button>
              }
            />
            <Button
              size="sm"
              disabled={isPending}
              variant="destructive"
              onClick={() =>
                mutateAsync(doc?.doctorDocumentId as number, {
                  onSuccess() {
                    toast.success(
                      t("dashboard.myDocuments.documentDeletedSuccess")
                    );
                    queryClient.invalidateQueries({
                      queryKey: ["doctor-documents"],
                    });
                  },
                })
              }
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
          <h1 className="text-xl font-semibold text-gray-600">
            {t("dashboard.myDocuments.title")}
          </h1>
          <Button onClick={() => setOpen(true)}>
            <Plus className="size-4 text-primary-foreground" />
            <span>{t("dashboard.myDocuments.add")}</span>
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
