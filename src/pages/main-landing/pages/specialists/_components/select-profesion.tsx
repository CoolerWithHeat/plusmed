/** @format */

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import { SpecialitiesAPI } from "@/services/specialities";

const { useGetDoctorSpecialities  }  = new SpecialitiesAPI()

export const SelectProfession = () => {
	const {addQueryParams, queryParams} = useQueryParamUtils();

	const {data, isLoading} = useGetDoctorSpecialities();

	console.log('specialities', data)

	return (
		<Select>
			<SelectTrigger className="min-w-52 ">
				<SelectValue
					className="min-w-52"
					placeholder="Mutaxasislik turini tanlang"
				/>
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>Mutaxasislik</SelectLabel>
					<SelectItem value="Nefrolog">Nefrolog</SelectItem>
					<SelectItem value="Terapevt">Terapevt</SelectItem>
					<SelectItem value="Urolog">Urolog</SelectItem>
					<SelectItem value="Reabilitolog">Reabilitolog</SelectItem>
					<SelectItem value="Psixolog">Psixolog</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	);
};
