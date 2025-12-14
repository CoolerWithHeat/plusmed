import { useTranslation } from "react-i18next";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components";
import { SpecialitiesAPI } from "@/services/specialities";

const { useGetDoctorSpecialities } = new SpecialitiesAPI();

interface SelectProfessionProps {
	value: string;
	defaultValue: string;
	onValueChange: (value: string) => void;
}

export const SelectProfession = ({
	value,
	defaultValue,
	onValueChange,
}: SelectProfessionProps) => {
	const { t } = useTranslation();

	const { data: doctorSpecialities, isLoading } = useGetDoctorSpecialities();

	return (
		<Select
			onValueChange={onValueChange}
			defaultValue={defaultValue}
			value={value}
		>
			<SelectTrigger disabled={isLoading} className="lg:min-w-full lg:w-full w-fit">
				<SelectValue
					className="min-w-52 w-full"
					placeholder={t("landing-parts.specialists.profession-selector")}
				/>
			</SelectTrigger>
			<SelectContent align="center" position="popper" className="max-h-72">
				<SelectGroup>
					<SelectLabel>{t("landing-parts.specialists.profession")}</SelectLabel>
					{doctorSpecialities?.data?.map((speciality) => (
						<SelectItem key={speciality.value} value={speciality.value}>
							{speciality.label}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};
