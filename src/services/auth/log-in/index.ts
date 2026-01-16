import { useMutation } from "@tanstack/react-query";
import type { UserInfo } from "@/types/auth-user";
import type { GlobalRoleEnum } from "../../../enums/roles";
import { apiConfig } from "../../axios";
import type { ClientFetcherEnum } from "@/enums/client-fetcher-type";

export interface ILoginParams {
	mobileNumber: string;
}

interface IAdminLoginParams extends ILoginParams {
	roleName: GlobalRoleEnum;
	password: string;
	platform: ClientFetcherEnum
}

export interface LoginResponse {
	statusName: string;
	message?: string;
	status: string;
}

export interface ICheckPhoneNumberRes {
	isPatient: boolean; // true
	isInvalidNumber: boolean; // false
	isRegistered: boolean; // false
}

type CheckPhoneNumberParams = Partial<ILoginParams>;

export class AuthService {
	public static async patientLogin(data: ILoginParams): Promise<LoginResponse> {
		const url = "/v2/auth/login";
		const response = await apiConfig.post<LoginResponse>(url, {
			...data,
			platform: "WEB",
		});
		return response.data;
	}

	public usePatientLogin() {
		return useMutation<LoginResponse, Error, ILoginParams>({
			mutationFn: (data: ILoginParams) => AuthService.patientLogin(data),
		});
	}

	public static async checkPhoneNumber(
		params: CheckPhoneNumberParams,
	): Promise<ICheckPhoneNumberRes> {
		const url = "/common/checkPhoneNumber";
		if (!params.mobileNumber) {
			throw new Error("Mobile number is required");
		}

		const response = await apiConfig.post<ICheckPhoneNumberRes>(url, params);
		return response.data;
	}

	public useCheckPhoneNumber() {
		return useMutation<ICheckPhoneNumberRes, Error, CheckPhoneNumberParams>({
			mutationFn: (params: CheckPhoneNumberParams) =>
				AuthService.checkPhoneNumber(params),
		});
	}

	public static async doctorLogin(params: ILoginParams) {
		const url = "/v2/auth/loginDoctor";
		const response = await apiConfig.post<LoginResponse>(url, {
			...params,
			platform: "WEB",
		});
		return response.data;
	}

	public useDoctorLogin() {
		return useMutation<LoginResponse, Error, ILoginParams>({
			mutationFn: (data: ILoginParams) => AuthService.doctorLogin(data),
		});
	}

	public getLoggedInUser(): UserInfo | null {
		const loggedInUser = localStorage.getItem("logined_user");
		if (!loggedInUser) return null;
		return JSON.parse(loggedInUser) as UserInfo;
	}

	public setLoggedInUser(user: UserInfo) {
		localStorage.setItem("logined_user", JSON.stringify(user));
	}

	public removeLoggedInUser() {
		localStorage.removeItem("logined_user");
	}

	public isLoggedIn(): boolean {
		return !!localStorage.getItem("logined_user");
	}

	public isPatientLoggedIn(): boolean {
		const authService = new AuthService();
		const user = authService.getLoggedInUser();
		return user?.role === "patient";
	}

	public static async adminLogin(params: IAdminLoginParams) {
		const res = await apiConfig.post("/admin/v2/login", params);
		return res.data;
	}

	public useAdminLogin() {
		return useMutation<LoginResponse, Error, IAdminLoginParams>({
			mutationFn: (params: IAdminLoginParams) => AuthService.adminLogin(params),
		});
	}
}
