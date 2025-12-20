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
import { DrugsAPI } from "@/services/drugs";

const { useGetProducerCountries } = new DrugsAPI();

interface SelectProfessionProps {
	value?: string;
	onValueChange: (value: string) => void;
}

export const SelectCountry = ({
	value,
	onValueChange,
}: SelectProfessionProps) => {
	const { t } = useTranslation();
	const { data, isLoading } = useGetProducerCountries();
    const allCountries = data?.data.flat() || [];
    
	return (
		<Select
			onValueChange={onValueChange}
			value={value}
			disabled={isLoading}
		>
			<SelectTrigger className="lg:min-w-full lg:w-full w-full">
				<SelectValue
					className="max-w-350 w-full"
					placeholder={t("landing-parts.medicine.producerCountry.countries")}
				/>
			</SelectTrigger>
			<SelectContent align="end" className="max-h-[30vh] md:max-h-[67.5vh]">
				<SelectGroup>
					<SelectLabel>
						{isLoading && !allCountries.length
							? t("common.loading")
							: t("landing-parts.medicine.producerCountry.countries")}
					</SelectLabel>

					{isLoading && !allCountries.length ? (
						<SelectItem value="loading" disabled>
							{t("common.loading")}...
						</SelectItem>
					) : (
						allCountries.map((country) => (
							<SelectItem key={country} value={country || "Australia"}>
								{country}
							</SelectItem>
						))
					)}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};
