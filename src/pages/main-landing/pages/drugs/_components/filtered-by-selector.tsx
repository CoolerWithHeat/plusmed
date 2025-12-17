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

interface SelectProfessionProps {
	value: string;
	defaultValue: string;
	onValueChange: (value: string) => void;
}

const SelectFilterBy = ({
	value,
	defaultValue,
	onValueChange,
}: SelectProfessionProps) => {
	const { t } = useTranslation();

    console.log(defaultValue);
    

	return (
		<Select
			onValueChange={onValueChange}
			defaultValue={defaultValue}
			value={value}
		>
			<SelectTrigger className="lg:min-w-full lg:w-full w-fit">
				<SelectValue
					className="min-w-52 w-full"
					placeholder={"Filtered by"}
				/>
			</SelectTrigger>
			<SelectContent align="end" className="max-h-72">
				<SelectGroup>
					<SelectLabel>Filtered by</SelectLabel>
                    <SelectItem value={"alphabet"}>alphabet</SelectItem>
                    <SelectItem value={"popular"}>popular</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};

export default SelectFilterBy