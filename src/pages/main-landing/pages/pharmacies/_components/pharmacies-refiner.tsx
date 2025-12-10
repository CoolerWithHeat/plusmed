import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export default function PharmaciesRefiner() {
	return (
		<div>
			{" "}
			<div className="flex flex-col md:flex-row justify-between w-full">
				<Select>
					<SelectTrigger className="w-72 !bg-background rounded-lg">
						<SelectValue placeholder="Hududni tanlang" />
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							<SelectLabel>Hududlar</SelectLabel>
							<SelectItem value="apple">Toshkent</SelectItem>
							<SelectItem value="banana">Buhoro</SelectItem>
							<SelectItem value="blueberry">Xiva</SelectItem>
							<SelectItem value="grapes">Samarkand</SelectItem>
							<SelectItem value="pineapple">Toshkend viloyati</SelectItem>
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>
		</div>
	);
}
