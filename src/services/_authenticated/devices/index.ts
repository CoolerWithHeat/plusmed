import { useMutation, useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/api-response";
import { apiConfig } from "@/services/axios";
import type { IDevice } from "@/types/_authentificated/devices";

export class DevicesService {
	public static async getDevices(): Promise<ApiResponse<IDevice[]>> {
		const response = await apiConfig.get("/agent");
		return response.data;
	}

	public static async deleteTrustedDevice(id: number) {
		const response = await apiConfig.delete(`/agent/${id}`);
		return response.data;
	}

	public useFetchDevices() {
		return useQuery<ApiResponse<IDevice[]>>({
			queryKey: ["devices"],
			queryFn: () => DevicesService.getDevices(),
		});
	}

	public useDeleteTrustedDevice() {
		return useMutation({
			mutationFn: (id: number) => DevicesService.deleteTrustedDevice(id),
		});
	}
}
