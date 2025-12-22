import { useQuery } from "@tanstack/react-query";
import type { PaginationParams } from "@/api-response";
import { apiConfig } from "@/services/axios";

interface IAppointmentParams extends PaginationParams {
    status: string;
}

export class AppointmentsService {
    public static async fetchAppointments(params: IAppointmentParams) {
        const response = await apiConfig.get("/doctor/appointment-list", { params });
        return response.data;
    }

    public useFetchAppointments(params: IAppointmentParams) {
        return useQuery({
            queryKey: ["appointments"],
            queryFn: () => AppointmentsService.fetchAppointments(params),
        });
    }
}
