import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { z } from "zod";
import {
  Button,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from "@/components";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { queryClient } from "@/providers/global-provider";
import { DocumentsApi, type IPatientDocument } from "@/services/documents";

const { useUpdatePatientDocumentName } = new DocumentsApi();

interface IEditDocumentNameModalProps {
  open: boolean;
  setOpen: (state: boolean) => void;
  document: IPatientDocument | null;
}

const editDocumentNameSchema = (t: any) =>
  z.object({
    documentName: z.string().min(1, t("validation.required")),
  });

type EditDocumentNameSchema = z.infer<
  ReturnType<typeof editDocumentNameSchema>
>;

export const EditDocumentNameModal = ({
  open,
  setOpen,
  document,
}: IEditDocumentNameModalProps) => {
  const { t } = useTranslation();

  const form = useForm<EditDocumentNameSchema>({
    resolver: zodResolver(editDocumentNameSchema(t)),
    defaultValues: {
      documentName: "",
    },
    mode: "onChange",
  });

  // Update form when document changes
  useEffect(() => {
    if (document) {
      form.reset({
        documentName: document.documentName || document.name || "",
      });
    }
  }, [document, form]);

  const { mutateAsync: updateDocumentName, isPending } =
    useUpdatePatientDocumentName();

  const onSubmit = (values: EditDocumentNameSchema) => {
    if (!document?.patientDocumentId) {
      toast.error(t("dashboard.myDocuments.documentIdMissing"));
      return;
    }

    updateDocumentName({
      patientDocumentId: document.patientDocumentId,
      name: values.documentName,
    })
      .then(() => {
        toast.success(t("dashboard.myDocuments.documentNameUpdatedSuccess"));
        queryClient.invalidateQueries({
          queryKey: ["patient-documents"],
        });
        setOpen(false);
      })
      .catch((err) => {
        console.error(err);
        toast.error(t("dashboard.myDocuments.documentNameUpdatedError"));
      });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {t("dashboard.myDocuments.editDocumentName")}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                    placeholder={t("dashboard.myDocuments.enter_document_name")}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit" disabled={isPending} isLoading={isPending}>
                {t("common.save")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
