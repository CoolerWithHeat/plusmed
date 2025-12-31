import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
	Button,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../../../components";
import PageWrapper from "../../../../components/common/page-wrapper";
import { PasswordInput } from "../../../../components/ui/password-input";
import { PhoneInput } from "../../../../components/ui/phone-input";
import { GlobalRoleEnum } from "../../../../enums/roles";
import { AuthService } from "../../../../services/auth/log-in";
import { type AdminAuthSchemaType, adminAuthSchema } from "../schema";

const { useAdminLogin } = new AuthService();

export default function AdminLoginPage() {
	const { t } = useTranslation();
	const schema = adminAuthSchema(t);

	const form = useForm<AdminAuthSchemaType>({
		resolver: zodResolver(schema),
		defaultValues: {
			mobileNumber: "",
			password: "",
			role: undefined,
		},
	});

	const { mutate: adminLogin, isPending } = useAdminLogin();

	function onSubmit(values: AdminAuthSchemaType) {
		adminLogin({
			mobileNumber: values.mobileNumber,
			password: values.password,
			role: values.role!,
		});
	}

	const roleOptions = [
		{ label: "", value: GlobalRoleEnum.ADMIN },
		{ label: "", value: GlobalRoleEnum.MAIN_DOCTOR },
		{ label: "", value: GlobalRoleEnum.MAIN_NURSE },
		{ label: "", value: GlobalRoleEnum.SECURITY },
		{ label: "", value: GlobalRoleEnum.MONITORING },
		{ label: "", value: GlobalRoleEnum.ACCOUNTANT },
		{ label: "", value: GlobalRoleEnum.MERCHANT_MANAGER },
	];

	return (
		<PageWrapper className="max-w-350 mx-auto p-0 flex flex-col space-y-3 mt-20 xl:mt-0">
			<Form {...form}>
				<h3 className="text-lg font-bold">{t("auth.login.title")}</h3>
				<p className="text-sm font-semibold text-foreground">
					{t("auth.login.text")}
				</p>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FormField
						name="mobileNumber"
						control={form.control}
						render={({ field }) => (
							<FormItem>
								<FormLabel className="font-sans font-semibold text-foreground">
									{t("auth.login.inputPhone")}
								</FormLabel>
								<FormControl>
									<PhoneInput
										variant="outline"
										value={field.value}
										onChange={field.onChange}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="password"
						render={({ field }) => (
							<FormItem className="w-full">
								<FormLabel className="font-semibold text-sm font-sans">
									{t("auth.register_by_doctor.password")}
								</FormLabel>
								<FormControl>
									<PasswordInput
										placeholder={t("auth.login.inputPlaceholder")}
										className="w-full"
										{...field}
									/>
								</FormControl>
								<FormMessage className="text-xs" />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="role"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="font-semibold text-sm font-sans">
									{t("auth.login.role")}
								</FormLabel>
								<Select onValueChange={field.onChange} defaultValue={field.value}>
									<FormControl>
										<SelectTrigger>
											<SelectValue placeholder={t("auth.login.selectRole")} />
										</SelectTrigger>
									</FormControl>
									<SelectContent>
										{roleOptions.map((option) => (
											<SelectItem key={option.value} value={option.value}>
												{option.label}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
								<FormMessage className="text-xs" />
							</FormItem>
						)}
					/>
					<Button
						type="submit"
						size={"xl"}
						className="w-full rounded-xl text-base font-semibold  !mt-6 "
						disabled={isPending}
						isLoading={isPending}
					>
						{t("auth.login.loginButton")}
					</Button>
				</form>
			</Form>
		</PageWrapper>
	);
}
