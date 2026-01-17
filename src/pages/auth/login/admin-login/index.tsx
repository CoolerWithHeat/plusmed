import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async"; // ✅ React Helmet import qilish
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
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
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const { useAdminLogin } = new AuthService();

export default function AdminLoginPage() {
	const { t } = useTranslation();
	const schema = adminAuthSchema(t);
	const navigate = useNavigate();

	const form = useForm<AdminAuthSchemaType>({
		resolver: zodResolver(schema),
		defaultValues: {
			mobileNumber: "",
			password: "",
			role: undefined,
		},
	});

	const { mutateAsync: adminLogin, isPending } = useAdminLogin();

	function onSubmit(values: AdminAuthSchemaType) {
		adminLogin({
			mobileNumber: values.mobileNumber,
			password: values.password,
			roleName: values.role!,
			platform: ClientFetcherEnum.web,
		}, {
			onSuccess: () => {
				navigate("/admin/verify-otp?mobileNumber=" + values.mobileNumber);
			},
			onError: () => {
				toast.error("Invalid credentials");
			}
		});
	}

	const roleOptions = [
		{ label: t("general-roles.admin"), value: GlobalRoleEnum.ADMIN },
		{ label: t("general-roles.main_doctor"), value: GlobalRoleEnum.MAIN_DOCTOR },
		{ label: t("general-roles.main_nurse"), value: GlobalRoleEnum.MAIN_NURSE },
		{ label: t("general-roles.security"), value: GlobalRoleEnum.SECURITY },
		{ label: t("general-roles.monitoring"), value: GlobalRoleEnum.MONITORING },
		{ label: t("general-roles.accountant"), value: GlobalRoleEnum.ACCOUNTANT },
		{
			label: t("general-roles.merchant_manager"),
			value: GlobalRoleEnum.MERCHANT_MANAGER,
		},
	];

	return (
		<>
			<Helmet>
				<title>{t("auth.login.title", "Admin Login")}</title>
				<meta 
					name="description" 
					content={t("auth.login.description", "Admin panel login page for accessing the management system")} 
				/>
				<meta 
					name="keywords" 
					content={t("auth.login.keywords", "admin, login, management, dashboard, system")} 
				/>
				
				<meta 
					property="og:title" 
					content={t("auth.login.og_title", "Admin Login")} 
				/>
				<meta 
					property="og:description" 
					content={t("auth.login.og_description", "Access the admin panel to manage your system")} 
				/>
				<meta 
					property="og:type" 
					content="website" 
				/>
				
				<meta 
					name="twitter:title" 
					content={t("auth.login.twitter_title", "Admin Login")} 
				/>
				<meta 
					name="twitter:description" 
					content={t("auth.login.twitter_description", "Secure admin login portal")} 
				/>
				<meta 
					name="twitter:card" 
					content="summary" 
				/>
				
				<meta 
					name="robots" 
					content="noindex, nofollow"
				/>
				<meta 
					name="viewport" 
					content="width=device-width, initial-scale=1.0" 
				/>
			</Helmet>

			<PageWrapper className="max-w-350 mx-auto p-0 flex flex-col space-y-3 mt-20 xl:mt-0">
				<Form {...form}>
					<h3 className="text-lg font-bold">{t("auth.login.title")}</h3>
					<p className="text-sm font-semibold text-foreground">
						{t("auth.login.text")}
					</p>
					<form
						onSubmit={form.handleSubmit(onSubmit)}
						className="flex flex-col gap-3"
					>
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
								<FormItem className="w-full">
									<FormLabel className="font-semibold text-sm font-sans">
										{t("auth.login.role")}
									</FormLabel>
									<FormControl>
										<Select onValueChange={field.onChange} defaultValue={field.value}>
											<SelectTrigger className="w-full">
												<SelectValue
													className="w-full"
													placeholder={t("auth.login.selectRole")}
												/>
											</SelectTrigger>
											<SelectContent>
												{roleOptions.map((option) => (
													<SelectItem key={option.value} value={option.value}>
														{option.label}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									</FormControl>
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
		</>
	);
}