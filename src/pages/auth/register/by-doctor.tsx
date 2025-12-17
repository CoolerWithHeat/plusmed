import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components";
import GenderSelect from "@/components/common/gender-select";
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
import {
	type RegisterByDoctorFormData,
	registerByDoctorSchema,
} from "./schema";

const ByDoctor = () => {
	const navigate = useNavigate();
	const { t } = useTranslation();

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
			experience: 0,
			specialization: [],
		},
	});

	const onSubmit = (data: RegisterByDoctorFormData) => {
		console.log("Form submitted:", data);
	};

	return (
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
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Birth Date and Gender */}
				<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0">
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
								<FormMessage />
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
									<GenderSelect value={field.value} onChange={field.onChange} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				{/* Specialization and Experience */}
				<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0">
					<FormField
						control={form.control}
						name="specialization"
						render={({ field }) => (
							<FormItem className="w-3/4">
								<FormLabel className="font-semibold text-sm font-sans">
									{t("auth.register_by_doctor.expert")}
								</FormLabel>
								<FormControl>
									<SpecialitySelector
										value={field.value}
										onValueChange={field.onChange}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="experience"
						render={({ field }) => (
							<FormItem className="w-2/6">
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
										onChange={field.onChange}
										onBlur={field.onBlur}
									/>
								</FormControl>
								<FormMessage />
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
								<FormMessage />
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
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>

				<Button
					type="submit"
					size={"xl"}
					className="w-full rounded-xl text-base font-semibold !mt-6"
					disabled={!form.formState.isValid || form.formState.isSubmitting}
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
	);
};

export default ByDoctor;
