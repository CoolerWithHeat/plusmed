import { AxiosError } from "axios";
import { useMemo } from "react";
import { ClientFetcherEnum } from "@/enums/client-fetcher-type";
import { SpecialitiesAPI } from "@/services/specialities";
import { MultiSelect } from "../ui/multi-select";

const { useGetTopSpecialities } = new SpecialitiesAPI();


interface SpecialitySelectorProps {
	value: string[];
	onValueChange : (values: string[]) => void;
}

export default function SpecialitySelector(props: SpecialitySelectorProps) {
	const { data, isLoading, error } = useGetTopSpecialities({
		platform: ClientFetcherEnum.web,
	});

	const options = useMemo(() => {
		if (!data?.data?.length) return [];

		return data?.data?.map((sp) => {
			return {
				label: sp.name,
				value: sp.code,
			};
		});
	}, [data]);

	if (error instanceof AxiosError) {
		throw new Error(error?.response?.data.message || "An error occuppted!");
	}

	return (
		<MultiSelect
			isLoading={isLoading}
			animation={0}
			maxCount={1}
			animationConfig={{
				optionHoverAnimation: "highlight",
				badgeAnimation: "none",
				popoverAnimation: "fade",
			}}
			value={props.value}

			options={options}
			onValueChange={(values) => props.onValueChange(values)}
		/>
	);
}
