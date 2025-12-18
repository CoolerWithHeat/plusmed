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
	{ value: "Alphabet", label: "alphabet", icon: ArrowUpAZ },
	{ value: "Popular", label: "popular", icon: TrendingUp },
]

const Sort = ({
	value,
	defaultValue,
	onValueChange,
}: SelectProfessionProps) => {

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
					{
						SORT_DATA.map((sort) => (
							<SelectItem value={sort.label} key={sort.label}>
								<div className="flex items-center gap-x-2">
									<sort.icon className={value === sort.label ? "text-primary" : ""}/>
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