import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components";
import GenderSelect from "@/components/common/gender-select";
import SpecialitySelector from "@/components/common/speciality-select";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker/date-picker";
import { Label } from "@/components/ui/label";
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

	const [date, setDate] = useState<Date>(new Date());

	const form = useForm<RegisterByDoctorFormData>({
		resolver: zodResolver(registerByDoctorSchema(t)),
		mode: "onChange",
		defaultValues: {
			fullName: "",
			phone: "",
			password: "",
			confirmPassword: "",
			gender: "0",
			date_of_birth: new Date(),
			experience: 0,
			specialization: [],
		},
	});

	return (
		<div className="max-w-350 xl:max-w-600 xl:w-full mx-auto p-0 flex flex-col space-y-3 xl:gap-[7px] h-auto mt-20 ">
			<div className="space-y-2">
				<h3 className="text-lg font-bold">{t("auth.register.title")}</h3>
				<p className="text-sm font-semibold text-foreground">
					{t("auth.register.text")}
				</p>
			</div>
			<div className="flex flex-col space-y-2 xl:space-y-0 xl:flex-row justify-between items-center gap-4">
				<label className="space-y-1 w-full">
					<span className="text-sm w-full space-y-1">
						{t("auth.register.inputPhone")}
					</span>
					<PhoneInput variant="outline" />
				</label>
				<label className="w-full space-y-1">
					<span className="text-sm w-full">
						{t("auth.register_by_doctor.fullname")}
					</span>
					<Input
						placeholder={t("auth.register_by_doctor.fullname")}
						variant="secondary"
					/>
				</label>
			</div>
			<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0 ">
				<div className="flex flex-col gap-3 w-full">
					<Label htmlFor="date" className="px-1 w-full">
						{t("auth.register_by_doctor.birhtDay")}
					</Label>
					<DatePicker
						variant="secondary"
						selected={date}
						onSelect={(selected) => setDate(selected as Date)}
					/>
				</div>
				<GenderSelect />
			</div>

			<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0 ">
				<div className="w-full space-y-1">
					<label className="text-sm font-medium mb-2 block">
						{t("auth.register_by_doctor.expert")}
					</label>
					<SpecialitySelector />
				</div>
				<div className="w-full space-y-1">
					<Label htmlFor="formatting">{t("auth.register_by_doctor.experens")}</Label>

					<NumberInput
						id="formatting"
						className="w-full"
						placeholder="3"
						thousandSeparator={","}
						variant="default"
					/>
				</div>
			</div>
			<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0 ">
				<div className="w-full space-y-1">
					<Label htmlFor="formatting">{t("auth.register_by_doctor.password")}</Label>
					<PasswordInput
						placeholder={t("auth.login.inputPlaceholder")}
						className="w-full "
					/>
				</div>
				<div className="w-full space-y-1">
					<Label htmlFor="formatting">
						{t("auth.register_by_doctor.password_reset")}
					</Label>
					<PasswordInput
						placeholder={t("auth.register_by_doctor.password_reset")}
						className="w-full "
					/>
				</div>
			</div>
			<Button
				onClick={() => navigate("/auth/verfy-sms")}
				size={"xl"}
				className="w-full rounded-xl text-base font-semibold  !mt-6 "
			>
				{t("auth.register.createAccaunt")}
			</Button>
			<Button
				onClick={() => navigate("/auth/login")}
				variant={"outline"}
				size={"xl"}
				className="rounded-xl text-foreground text-base font-medium !mb-5 xl:mb-0"
			>
				{t("auth.register.loginButton")}
			</Button>
		</div>
	);
};

export default ByDoctor;
