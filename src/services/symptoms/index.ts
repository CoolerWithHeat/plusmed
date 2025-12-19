import { useQuery } from "@tanstack/react-query";
import { apiConfig } from "../axios";

export class SymptomsService {
    // Получение алфавита
    public static async getAlphabetList() {
        const response = await apiConfig.get('/symptom/getAlphabetList');
        return response?.data; 
    } 

    public useFetchAlphabetList() {
        return useQuery({
            queryKey: ['getAlphabetList'], 
            queryFn: () => SymptomsService.getAlphabetList()
        });
    }

    // Получение всех симптомов
    public static async fetchSymptomsList() {
        const response = await apiConfig.get('/symptom/list');
        return response?.data;
    }

    public useFetchSymptomsList() {
        return useQuery({
            queryKey: ['symptom-lists'], 
            queryFn: () => SymptomsService.fetchSymptomsList()
        });
    }
    }
