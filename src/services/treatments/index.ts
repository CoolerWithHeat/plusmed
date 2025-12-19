import { useQuery } from "@tanstack/react-query";
import { apiConfig } from "../axios";

export class TreatmentsService {
    // Получение алфавита
    public static async getTreatmentsAlphabetList() {
        const response = await apiConfig.get('/treatment/getAlphabetList');
        return response?.data; 
    }

    public useFetchTreatmentsAlphabetList() {
        return useQuery({
            queryKey: ['getAlphabetList'], 
            queryFn: () => TreatmentsService.getTreatmentsAlphabetList()
        });
    }

    // Получение всех симптомов
    public static async fetchTreatmentsList() {
        const response = await apiConfig.get('/treatment/list');
        return response?.data;
    }

    public useFetchTreatmentsList() {
        return useQuery({
            queryKey: ['threatment-lists'], 
            queryFn: () => TreatmentsService.fetchTreatmentsList()
        });
    }
    }
