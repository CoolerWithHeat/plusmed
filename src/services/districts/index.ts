import { useQuery } from '@tanstack/react-query'
import {apiConfig} from '../axios';

export class DistrictsApi {
    getAllDistricts() {
        return useQuery({
            queryKey: ['districts'], 
            queryFn: () => {
                return apiConfig.get(`/v2/doctor/getDoctorSpecialities`)
            }
        })
    }
}