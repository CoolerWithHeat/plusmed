/** @format */

import { useMutation } from "@tanstack/react-query";
import type { CompanyFormData } from "@/types/company-form-data";
import { apiConfig } from "../axios";

export class CompanyRegistrationAPI {
	public useSendCompanyRequest() {
		return useMutation({
			mutationKey: ["company-request"],
			mutationFn: async (data: CompanyFormData) => {
				const response = await apiConfig.post("/clinic/add", data, {
					headers: {
						"Content-Type": "multipart/form-data",
					},
				});
				return response.data;
			},
		});
	}
}
