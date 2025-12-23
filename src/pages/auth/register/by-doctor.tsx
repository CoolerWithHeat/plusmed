import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Input } from "@/components";
import GenderSelect from "@/components/common/gender-select";
import PageWrapper from "@/components/common/page-wrapper";
import SpecialitySelector from "@/components/common/speciality-select";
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
import { NumberInput } from "@/components/ui/number-input";
import { PasswordInput } from "@/components/ui/password-input";
import { PhoneInput } from "@/components/ui/phone-input";
import { AuthLoginStatusCodeEnum } from "@/enums/auth";
import { RegistrationAPI } from "@/services/auth/registration";
import { formatDateLocal } from "@/utils/date-format";
import {
	type RegisterByDoctorFormData,
	registerByDoctorSchema,
} from "./schema";

const { useRegistration } = new RegistrationAPI();

const ByDoctor = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();

	const { mutateAsync: registerMutation, isPending } = useRegistration();

	const form = useForm<RegisterByDoctorFormData>({
		resolver: zodResolver(registerByDoctorSchema(t)),
		mode: "onChange",
		defaultValues: {
			fullName: "",
			phone: "",
			password: "",
			confirmPassword: "",
			gender: "male",
			date_of_birth: new Date(),
			experience: undefined,
			specialization: [],
		},
	});

	const onSubmit = (data: RegisterByDoctorFormData) => {
		registerMutation(
			{
				activityType: "Councellor",
				dob: formatDateLocal(data?.date_of_birth as Date),
				experience: data?.experience ? data?.experience : 0,
				fee: data?.fee ? data?.fee : 0,
				fullName: data.fullName,
				gender: data.gender === "male" ? 1 : 2,
				speciality: data.specialization,
				password: data.password,
				mobileNumber: data.phone,
			},
			{
				onSuccess: (response) => {
					if (
						response.statusName ===
						AuthLoginStatusCodeEnum.doctor_speciality_cant_be_more_than_5
					) {
						toast.error(response.message);
						return;
					}

					if (response.statusName === AuthLoginStatusCodeEnum.successfully_added) {
						toast.success(response.data.message);
						navigate(`/auth/verify-sms`);
						localStorage.setItem(
							"tempRegistredUser",
							JSON.stringify({
								mobilePhoneNumber: response?.data.mobileNumber,
							}),
						);
					} else if (
						response.statusName === AuthLoginStatusCodeEnum.user_already_registered
					) {
						toast.info(response.message);
						navigate("/auth.login");
					}
				},
				onError: (err) => {
					toast.error(err?.message);
				},
			},
		);
	};

	return (
		<PageWrapper>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="max-w-350 xl:max-w-600 xl:w-full mx-auto p-0 flex flex-col space-y-3 xl:gap-[7px] h-auto mt-20"
				>
					<div className="space-y-2">
						<h3 className="text-lg font-bold">{t("auth.register.title")}</h3>
						<p className="text-sm font-semibold text-foreground">
							{t("auth.register.text")}
						</p>
					</div>

					{/* Phone and Full Name */}
					<div className="flex flex-col space-y-2 xl:space-y-0 xl:flex-row justify-between items-center gap-4">
						<FormField
							control={form.control}
							name="fullName"
							render={({ field }) => (
								<FormItem className="w-full">
									<FormLabel className="font-semibold text-sm font-sans">
										{t("auth.register_by_doctor.fullname")}
									</FormLabel>
									<FormControl>
										<Input
											placeholder={t("auth.register_by_doctor.fullname")}
											variant="secondary"
											{...field}
										/>
									</FormControl>
									<FormMessage className="text-xs" />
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
					</div>

					{/* Birth Date and Gender */}
					<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0 ">
						<FormField
							control={form.control}
							name="date_of_birth"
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
							render={({ field }) => (
								<FormItem className="w-full !bg-white">
									<FormLabel className="font-semibold text-sm font-sans">
										{t("auth.register_by_doctor.gender")}
									</FormLabel>
									<FormControl>
										<GenderSelect value={field.value} onChange={field.onChange} />
									</FormControl>
									<FormMessage className="text-xs" />
								</FormItem>
							)}
						/>
					</div>

					<FormField
						control={form.control}
						name="specialization"
						render={({ field }) => (
							<FormItem className="w-full">
								<FormLabel className="font-semibold text-sm font-sans">
									{t("auth.register_by_doctor.expert")}
								</FormLabel>
								<FormControl>
									<SpecialitySelector
										value={field.value}
										onValueChange={field.onChange}
									/>
								</FormControl>
								<FormMessage className="text-xs" />
							</FormItem>
						)}
					/>

					{/* exprience and fee */}
					<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0">
						<FormField
							control={form.control}
							name="experience"
							render={({ field }) => (
								<FormItem className="w-full">
									<FormLabel className="font-semibold text-sm font-sans">
										{t("auth.register_by_doctor.experens")}
									</FormLabel>
									<FormControl>
										<NumberInput
											id="formatting"
											className="w-full"
											placeholder="3"
											thousandSeparator={","}
											variant="default"
											value={field.value}
											onValueChange={(value) => field.onChange(value)}
											onBlur={field.onBlur}
										/>
									</FormControl>
									<FormMessage className="text-xs" />
								</FormItem>
							)}
						/>

						<FormField
							control={form.control}
							name="fee"
							render={({ field }) => (
								<FormItem className="w-full">
									<FormLabel className="font-semibold text-sm font-sans">
										{t("auth.register_by_doctor.fee")}
									</FormLabel>
									<FormControl>
										<NumberInput
											id="formatting"
											className="w-full"
											placeholder="3"
											thousandSeparator={","}
											variant="default"
											value={field.value}
											onValueChange={(value) => field.onChange(value)}
											onBlur={field.onBlur}
										/>
									</FormControl>
									<FormMessage className="text-xs" />
								</FormItem>
							)}
						/>
					</div>

					{/* Password and Confirm Password */}
					<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0">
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
							name="confirmPassword"
							render={({ field }) => (
								<FormItem className="w-full">
									<FormLabel className="font-semibold text-sm font-sans">
										{t("auth.register_by_doctor.password_reset")}
									</FormLabel>
									<FormControl>
										<PasswordInput
											placeholder={t("auth.register_by_doctor.password_reset")}
											className="w-full"
											{...field}
										/>
									</FormControl>
									<FormMessage className="text-xs" />
								</FormItem>
							)}
						/>
					</div>

					<Button
						type="submit"
						size={"xl"}
						className="w-full rounded-xl text-base font-semibold !mt-6"
						disabled={
							!form.formState.isValid || form.formState.isSubmitting || isPending
						}
					>
						{t("auth.register.createAccaunt")}
					</Button>
					<Button
						type="button"
						onClick={() => navigate("/auth/login")}
						variant={"outline"}
						size={"xl"}
						className="rounded-xl text-foreground text-base font-medium !mb-5 xl:mb-0"
					>
						{t("auth.register.loginButton")}
					</Button>
				</form>
			</Form>
		</PageWrapper>
	);
};

export default ByDoctor;
