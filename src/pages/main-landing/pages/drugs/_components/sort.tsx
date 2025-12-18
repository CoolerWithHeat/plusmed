import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components";
import { ArrowUpAZ, TrendingUp } from "lucide-react";

interface SelectProfessionProps {
	value: string;
	defaultValue: string;
	onValueChange: (value: string) => void;
}

const SORT_DATA = [
	{ value: "1", label: "alphabet", icon: ArrowUpAZ },
	{ value: "2", label: "popular", icon: TrendingUp },
]

const Sort = ({
	value,
	defaultValue = "alphabet",
	onValueChange,
}: SelectProfessionProps) => {

	return (
		<Select
			onValueChange={onValueChange}
			defaultValue={defaultValue}
			value={value}
		>
			<SelectTrigger className="lg:min-w-full lg:w-full w-full">
				<SelectValue
					className="min-w-52 sm:min-w-52 w-full"
					placeholder={"Filtered by"}
				/>
			</SelectTrigger>
			<SelectContent align="end" className="max-h-72">
				<SelectGroup>
					<SelectLabel>Filtered by</SelectLabel>
					{
						SORT_DATA.map((sort) => (
							<SelectItem value={sort.value} key={sort.label}>
								<div className="flex items-center gap-x-2">
									<sort.icon className={value === sort.value ? "text-primary" : ""}/>
									<span>{sort.label}</span>
								</div>
							</SelectItem>
						))
					}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};

export default Sort