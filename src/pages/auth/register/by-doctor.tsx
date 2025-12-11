import { ChevronDownIcon, Mars, Venus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Calendar, Input } from "@/components";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { PhoneInput } from "@/components/ui/phone-input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { MultiSelect } from "@/components/ui/multi-select";
import { doctorType } from "@/mock-data";
import { NumberInput } from "@/components/ui/number-input";

const ByDoctor = () => {
	const [password, setPassword] = useState("");
	const navigate = useNavigate();
	const { t } = useTranslation();
	const date = new Date();
	const [open, setOpen] = useState(false);
	return (
		<div className="max-w-350 xl:max-w-[600px] xl:w-full mx-auto p-0 flex flex-col space-y-3 xl:gap-[7px] h-auto mt-20">
			<div className="">
				<h3 className="text-[20px] font-bold">{t("auth.register.title")}</h3>
				<p className="text-sm font-semibold text-foreground">
					{t("auth.register.text")}
				</p>
			</div>
			<div className="flex flex-col space-y-2 xl:space-y-0 xl:flex-row justify-between items-center gap-4">
				<label className="space-y-1 w-full">
					<span className="text-sm w-full space-y-1">
						{t("auth.register.inputPhone")}
					</span>
					<PhoneInput className="h-11" />
				</label>
				<label className="w-full space-y-1">
					<span className="text-sm w-full">
						{t("auth.register_by_doctor.fullname")}
					</span>
					<Input
						placeholder={t("auth.register_by_doctor.fullname")}
						className="w-full h-11"
					/>
				</label>
			</div>
			<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0 ">
				<div className="flex flex-col gap-3 w-full">
					<Label htmlFor="date" className="px-1 w-full">
						{t("auth.register_by_doctor.birhtDay")}
					</Label>
					<Popover open={open} onOpenChange={setOpen}>
						<PopoverTrigger asChild className="!w-full ">
							<Button
								variant="outline"
								id="date"
								size={"xl"}
								className="w-48 justify-between font-normal !bg-[#F5F6F8]"
							>
								{date ? date.toLocaleDateString() : "Select date"}
								<ChevronDownIcon />
							</Button>
						</PopoverTrigger>
						<PopoverContent className="w-full overflow-hidden p-0" align="start">
							<Calendar />
						</PopoverContent>
					</Popover>
				</div>
				<div className="w-full">
					<h4 className="xl:hidden">{t("auth.register_by_doctor.gender")}</h4>
					<ToggleGroup
						id="gender"
						type="single"
						defaultValue="male"
						size={"xl"}
						variant={"default"}
						className="w-full bg-[#FAFAFA] text-base font-medium  overflow-hidden rounded-xl"
					>
						<ToggleGroupItem
							value="male"
							aria-label="Toggle bold"
							className="w-1/2 data-[state=on]:bg-[#E90D331A] data-[state=on]:text-[#E90D33] rounded-xl"
						>
							<Mars />
							{t("auth.register_by_doctor.gender_male")}
						</ToggleGroupItem>
						<ToggleGroupItem
							value="female"
							aria-label="Toggle italic"
							className="w-1/2  data-[state=on]:bg-[#E90D331A] data-[state=on]:text-[#E90D33] rounded-xl"
						>
							<Venus />
							{t("auth.register_by_doctor.gender_famely")}
						</ToggleGroupItem>
					</ToggleGroup>
				</div>
			</div>
			<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0 ">
				<div className="w-full space-y-1">
					<label className="text-sm font-medium mb-2 block">
						{t("auth.register_by_doctor.expert")}
					</label>
					<MultiSelect
						options={doctorType}
						placeholder="Select frameworks..."
						className="w-full sm:w-auto min-h-11 bg-[#F5F6F8]"
						maxCount={2}
						onValueChange={(value) => console.log(value)}
					/>
				</div>
				<div className="w-full space-y-1">
					<Label htmlFor="formatting">{t("auth.register_by_doctor.experens")}</Label>

					<NumberInput
						id="formatting"
						placeholder="3"
						thousandSeparator={","}
						className="h-11"
					/>
				</div>
			</div>
			<div className="w-full flex flex-col items-end xl:gap-x-2 xl:flex-row space-y-2 xl:space-y-0 ">
				<div className="w-full space-y-1">
					<Label htmlFor="formatting">{t("auth.register_by_doctor.password")}</Label>
					<PasswordInput
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder={t("auth.login.inputPlaceholder")}
						className="w-full h-11"
					/>
				</div>
				<div className="w-full space-y-1">
					<Label htmlFor="formatting">
						{t("auth.register_by_doctor.password_reset")}
					</Label>
					<PasswordInput
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder={t("auth.register_by_doctor.password_reset")}
						className="w-full h-11"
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
