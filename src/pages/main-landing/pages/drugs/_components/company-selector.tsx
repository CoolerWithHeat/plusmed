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

const { useGetProducerCompanies } = new DrugsAPI();

interface SelectProfessionProps {
	value?: string;
	onValueChange: (value: string) => void;
}

export const SelectCompany = ({
	value,
	onValueChange,
}: SelectProfessionProps) => {
	const { t } = useTranslation();
	const { data, isLoading } = useGetProducerCompanies();
    const allCompanies = data?.data.flat() || [];
    
	return (
		<Select
			onValueChange={onValueChange}
			value={value}
			disabled={isLoading}
		>
			<SelectTrigger className="lg:min-w-full lg:w-full w-full overflow-hidden">
				<SelectValue
					className="min-w-52 line-clamp-1"
                    aria-valuetext={value}
					placeholder={t("landing-parts.medicine.producerCompany.companies")}
				/>
			</SelectTrigger>
			<SelectContent align="end" className="max-h-[60vh] max-w-[28.75rem]">
				<SelectGroup>
					<SelectLabel className="line-clamp-1">
						{isLoading && !allCompanies.length
							? t("common.loading")
							: t("landing-parts.medicine.producerCompany.companies")}
					</SelectLabel>

					{isLoading && !allCompanies.length ? (
						<SelectItem value="loading" disabled>
							{t("common.loading")}...
						</SelectItem>
					) : (
						allCompanies.map((company) => (
							<SelectItem key={company} value={company || "Tenzor"}>
								{company}
							</SelectItem>
						))
					)}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};
