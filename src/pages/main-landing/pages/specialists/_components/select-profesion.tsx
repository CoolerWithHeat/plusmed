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
			disabled={isLoading}
		>
			<SelectTrigger className="lg:min-w-full lg:w-full w-fit">
				<SelectValue
					className="min-w-52 w-full"
					placeholder={
						isLoading
							? t("common.loading") // ← loading text
							: t("landing-parts.specialists.profession-selector")
					}
				/>
			</SelectTrigger>
<<<<<<< HEAD
			<SelectContent align="end" className="max-h-72">
=======

			<SelectContent align="center" position="popper" className="max-h-72">
>>>>>>> 6b351ce1af72c247076fde9f77ab6cd86f8930b1
				<SelectGroup>
					<SelectLabel>
						{isLoading
							? t("common.loading")
							: t("landing-parts.specialists.profession")}
					</SelectLabel>

					{isLoading ? (
						<SelectItem value="loading" disabled>
							{t("common.loading")}...
						</SelectItem>
					) : (
						doctorSpecialities?.data?.map((speciality) => (
							<SelectItem
								key={speciality.value}
								value={speciality.value}
							>
								{speciality.label}
							</SelectItem>
						))
					)}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};
