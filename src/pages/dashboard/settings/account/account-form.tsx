import { zodResolver } from "@hookform/resolvers/zod";
import type { TFunction } from "i18next";
import { useCallback, useEffect, useState } from "react";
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
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { AuthLoginStatusCodeEnum } from "@/enums/auth";
import {
	type IUpdateAccount,
	SettingsService,
} from "@/services/_authenticated/settings";
import { AuthService } from "@/services/auth/log-in";
import { useAuthStore } from "@/stores/auth-store";
import { formatDateLocal } from "@/utils/date-format";

const { useUpdateDoctorProfile } = new SettingsService();
const { setLoggedInUser } = new AuthService();

const accountFormSchema = (t: TFunction) =>
	z.object({
		name: z
			.string()
			.min(1, t("dashboard.linkedDevices.account.name.required"))
			.min(2, t("dashboard.linkedDevices.account.name.min2"))
			.max(30, t("dashboard.linkedDevices.account.name.max30")),
		dob: z.date(t("dashboard.linkedDevices.account.dob.required")),

		gender: z.enum(["male", "female"]),
		phone: z.string().min(1, t("auth.register_by_doctor.phone_required")),

		profileImage: z.file().optional(),
	});

type AccountFormValues = z.infer<ReturnType<typeof accountFormSchema>>;

const defaultValues: Partial<AccountFormValues> = {
	name: "",
};

const accept = {
	"image/*": [],
};

export function AccountForm() {
	const { t } = useTranslation();
	const [imageCropperOpen, setImageCropperOpen] = useState(false);
	const [selectedFile, setSelectedFile] = useState<FileWithPreview | null>(null);
	const {
		auth: { user, setUser },
	} = useAuthStore();

	const { mutateAsync } = useUpdateDoctorProfile();

	const form = useForm<AccountFormValues>({
		resolver: zodResolver(accountFormSchema(t)),
		defaultValues,
	});

	useEffect(() => {
		form.reset({
			name: user?.fullName,
			dob: new Date(user?.dob as string),
			gender: user?.gender === 1 ? "male" : "female",
			phone: user?.mobileNumber as string,
		});
	}, [user]);

	function onSubmit(data: AccountFormValues) {
		mutateAsync(
			{
				fullName: data.name,
				dob: formatDateLocal(data.dob),
				gender: data.gender === "male" ? "1" : "0",
				mobileNumber: data.phone,
			},
			{
				onSuccess: (res: IUpdateAccount) => {
					if (res.statusName === AuthLoginStatusCodeEnum.successfully_edited) {
						toast.success(res.message);
						setLoggedInUser(res.data);
						setUser(res.data);
					}
				},
				onError: (error) => {
					toast.error(error.message);
				},
			},
		);
	}

	const onDrop = useCallback((acceptedFiles: FileWithPath[]) => {
		const file = acceptedFiles[0];
		if (!file) {
			alert("Selected image is too large!");
			return;
		}

		const fileWithPreview = Object.assign(file, {
			preview: URL.createObjectURL(file),
		});

		setSelectedFile(fileWithPreview);
		setImageCropperOpen(true);
	}, []);

	const { getRootProps, getInputProps } = useDropzone({
		onDrop,
		accept,
	});

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
				<FormField
					name="profileImage"
					control={form.control}
					render={({ field }) => {
						return (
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
										className="size-36 cursor-pointer ring-offset-2 ring-2 ring-slate-200"
									>
										<input {...getInputProps()} />
										<AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
										<AvatarFallback>CN</AvatarFallback>
									</Avatar>
								)}
							</FormItem>
						);
					}}
				/>

				<FormField
					control={form.control}
					name="name"
					render={({ field }) => (
						<FormItem>
							<FormLabel>{t("dashboard.linkedDevices.account.name.label")}</FormLabel>
							<FormControl>
								<Input
									placeholder={t("dashboard.linkedDevices.account.name.placeholder")}
									{...field}
								/>
							</FormControl>
							<FormDescription>
								{t("dashboard.linkedDevices.account.name.description")}
							</FormDescription>

							<FormMessage />
						</FormItem>
					)}
				/>

				<FormField
					control={form.control}
					name="phone"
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
							<FormMessage className="text-xs" />
						</FormItem>
					)}
				/>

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
										variant="secondary"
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
						render={({ field }) => {
							return (
								<FormItem className="w-full !bg-white">
									<FormLabel className="font-semibold text-sm font-sans">
										{t("auth.register_by_doctor.gender")}
									</FormLabel>
									<FormControl>
										<GenderSelect value={field.value} onChange={field.onChange} />
									</FormControl>
									<FormMessage className="text-xs" />
								</FormItem>
							);
						}}
					/>
				</div>

				<Button type="submit">{t("dashboard.linkedDevices.account.submit")}</Button>
			</form>
		</Form>
	);
}
