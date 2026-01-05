import { useQuery } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";
<<<<<<< HEAD
import type { IPatient, IPatientProfile, IPatientsResponse } from "@/types/_authenticated/patient";
import { useQuery } from "@tanstack/react-query";
=======
import type { IPatientsResponse } from "@/types/_authenticated/patient";
>>>>>>> origin/dev

interface IGetMyPatientsParams {
  page?: string;
  offset?: string;
}

export class PatientsService {
  // ========================
  // Doctor → list of patients
  // ========================
  public static async getMyPatients(
    params: IGetMyPatientsParams,
  ): Promise<IPatientsResponse> {
    const res = await apiConfig.get(
      `/doctor/appointments/byPatient`,
      { params },
    );
    return res.data;
  }

  public useFetchMyPatients(params: IGetMyPatientsParams) {
    return useQuery({
      queryKey: ["get-my-patients", params],
      queryFn: () => PatientsService.getMyPatients(params),
    });
  }

  // ========================
  // Doctor → patient profile (✅ correct endpoint)
  // ========================
  public static async getPatientProfile(
    patientId: number,
  ): Promise<IPatientProfile> {
    const res = await apiConfig.post(
      "/doctor/getPatientProfile",
      { patientId },
    );
    return res.data;
  }

  public useFetchPatientProfile(patientId?: number) {
    return useQuery<IPatientProfile>({
      queryKey: ["patient-profile", patientId],
      queryFn: () =>
        PatientsService.getPatientProfile(patientId as number),
      enabled: !!patientId,
      staleTime: 5 * 60 * 1000,
    });
  }
}
