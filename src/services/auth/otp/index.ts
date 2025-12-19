import { apiConfig } from "@/services/axios";

interface GetConfirmationOtp {
    number: string;
}

export class VerifyOtpService {
    public verifyOtp() {

    }

    public getConfirmaionOtp(params: GetConfirmationOtp) {
        const url = '/common/getOtp2';
        return apiConfig.get(`${url}`, { params })
    }
}