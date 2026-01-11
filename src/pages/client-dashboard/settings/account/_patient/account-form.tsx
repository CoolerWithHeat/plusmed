import { zodResolver } from "@hookform/resolvers/zod";
import type { TFunction } from "i18next";
import { useCallback, useState } from "react";
import { type FileWithPath, useDropzone } from "react-dropzone";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { z } from "zod";
import { Avatar, AvatarFallback, AvatarImage } from "@/components";
import GenderSelect from "@/components/common/gender-select";
import { type FileWithPreview, ImageCropper } from "@/components/image-cropper";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { SettingsService } from "@/services/_authenticated/settings";
import { TempRegisteredUserStorage } from "@/services/auth/registration/temp-registered-user.storage";
import { formatDateLocal } from "@/utils/date-format";
import ChangePasswordForm from "./change-password";
import { useAuthStore } from "../../../../../stores/auth-store";

const { useUpdatePatientInfo, useUploadProfile } = new SettingsService();
const { saveUserInfo, getUserInfo } = new TempRegisteredUserStorage();

const accountFormSchema = (t: TFunction) =>
  z.object({
    fullName: z
      .string()
      .min(1, t("dashboard.linkedDevices.account.name.required"))
      .min(2, t("dashboard.linkedDevices.account.name.min2"))
      .max(30, t("dashboard.linkedDevices.account.name.max30")),
    dob: z.date(t("dashboard.linkedDevices.account.dob.required")),
    gender: z.enum(["male", "female"]),
    mobileNumber: z
      .string()
      .min(1, t("auth.register_by_doctor.phone_required")),
    profileImageUrl: z.string().optional(),
  });

type AccountFormValues = z.infer<ReturnType<typeof accountFormSchema>>;

const accept = { "image/*": [] };

export function PatientAccountForm() {
  const user = getUserInfo();
  const {
    auth: { user: authUser, setUser },
  } = useAuthStore();
  const { t } = useTranslation();

  const [imageCropperOpen, setImageCropperOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<FileWithPreview | null>(
    null,
  );

  const { mutateAsync: updateProfile, isPending } = useUpdatePatientInfo();
  const { mutateAsync: uploadProfile } = useUploadProfile();

  const form = useForm<AccountFormValues>({
    resolver: zodResolver(accountFormSchema(t)),
    defaultValues: {
      fullName: user?.fullName,
      mobileNumber: user?.mobileNumber,
      dob: user?.dob ? new Date(user.dob) : undefined,
      profileImageUrl: user?.profileImageUrl,
      gender: String(user?.gender) === "1" ? "male" : "female",
    },
  });

  const onDrop = useCallback((acceptedFiles: FileWithPath[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const fileWithPreview = Object.assign(file, {
      preview: URL.createObjectURL(file),
    });
    setSelectedFile(fileWithPreview);
    setImageCropperOpen(true);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({ onDrop, accept });

  async function onSubmit(data: AccountFormValues) {
    try {
      if (selectedFile) {
        const uploadRes = await uploadProfile(selectedFile);
        data.profileImageUrl = uploadRes.fileUrl || uploadRes.url;
      }

      await updateProfile(
        {
          fullName: data.fullName,
          dob: formatDateLocal(data.dob),
          gender: data.gender === "male" ? "1" : "0",
          mobileNumber: data.mobileNumber,
          profileImageUrl: data.profileImageUrl,
        },
        {
          onSuccess: (res) => {
            toast.success(t("auth.success"));
            delete res.message;
            saveUserInfo({
              ...res.data,
              ...authUser,
              profileImageUrl: data.profileImageUrl,
            });
            setUser({
              ...authUser,
              ...res.data,
              profileImageUrl: data.profileImageUrl,
            });
          },
          onError: (err) => {
            console.log(err);
            toast.error(err.message || "Something went wrong!");
          },
        },
      );
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Profile image */}
        <FormField
          name="profileImageUrl"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              {selectedFile ? (
                <ImageCropper
                  dialogOpen={imageCropperOpen}
                  setDialogOpen={setImageCropperOpen}
                  selectedFile={selectedFile}
                  setSelectedFile={(file) => {
                    setSelectedFile(file);
                    field.onChange(file);
                  }}
                />
              ) : (
                <Avatar
                  {...getRootProps()}
                  className="size-24 cursor-pointer ring-offset-2 ring-2 ring-slate-200 overflow-hidden"
                >
                  <input {...getInputProps()} />
                  <AvatarImage
                    src={user?.profileImageUrl}
                    alt={user?.fullName?.slice(0, 2)}
                    className="rounded-full overflow-hidden"
                  />
                  <AvatarFallback>{user?.fullName?.slice(0, 2)}</AvatarFallback>
                </Avatar>
              )}
            </FormItem>
          )}
        />

        {/* Name and Phone */}
        <div className="flex gap-2 items-start">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="font-semibold text-sm font-sans">
                  {t("dashboard.linkedDevices.account.name.label")}
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder={t(
                      "dashboard.linkedDevices.account.name.placeholder",
                    )}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="mobileNumber"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="font-semibold text-sm font-sans">
                  {t("auth.register.inputPhone")}
                </FormLabel>
                <FormControl>
                  <PhoneInput
                    variant="outline"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* DOB and Gender */}
        <div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0 ">
          <FormField
            control={form.control}
            name="dob"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="font-semibold text-sm font-sans">
                  {t("auth.register_by_doctor.birhtDay")}
                </FormLabel>
                <FormControl>
                  <DatePicker
                    selected={field.value}
                    onSelect={field.onChange}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel className="font-semibold text-sm font-sans">
                  {t("auth.register_by_doctor.gender")}
                </FormLabel>
                <FormControl>
                  <GenderSelect
                    className="w-full max-w-full"
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
        </div>

        <div className="flex items-center gap-3">
          {/* Submit button */}
          <Button isLoading={isPending} disabled={isPending} type="submit">
            {t("dashboard.linkedDevices.account.submit")}
          </Button>
          <ChangePasswordForm />
        </div>
      </form>
    </Form>
  );
}
