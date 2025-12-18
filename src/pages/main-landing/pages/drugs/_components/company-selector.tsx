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
	value: string;
	defaultValue: string;
	onValueChange: (value: string) => void;
}

export const SelectCompany = ({
	value,
	defaultValue,
	onValueChange,
}: SelectProfessionProps) => {
	const { t } = useTranslation();
	const { data, isLoading } = useGetProducerCompanies();
    const allCompanies = data?.data.flat() || [];

    console.log(allCompanies);
    
    
	return (
		<Select
			onValueChange={onValueChange}
			defaultValue={defaultValue}
			value={value}
			disabled={isLoading}
		>
			<SelectTrigger className="lg:min-w-full lg:w-full w-fit line-clamp-1">
				<SelectValue
					className="min-w-52 w-full"
					placeholder={
						isLoading
							? t("common.loading")
							: "Select companies"
					}
                    aria-valuetext={value}
				/>
			</SelectTrigger>
			<SelectContent align="end" className="max-h-[60vh] max-w-[28.75rem]">
				<SelectGroup>
					<SelectLabel className="line-clamp-1">
						{isLoading
							? t("common.loading")
							: "Companies"}
					</SelectLabel>

					{isLoading ? (
						<SelectItem value="loading" disabled>
							{t("common.loading")}...
						</SelectItem>
					) : (
						allCompanies.map((company) => (
							<SelectItem key={company} value={company}>
								{company}
							</SelectItem>
						))
					)}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};
