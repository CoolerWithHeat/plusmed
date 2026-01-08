import { useMutation } from "@tanstack/react-query";
import { apiConfig } from "@/services/axios";

export interface IProviderParams {
	idToken: string;
	provider?: "google" | "apple";
}

export class AuthProvider {
	public static async loginWithGoogleProvider(data: IProviderParams) {
		const response = await apiConfig.post("/v2/auth/google/id-token", data);
		return response.data;
	}

	public useLoginWithGoogleProvider() {
		return useMutation({
			mutationKey: ["auth_provider"],
			mutationFn: (params: IProviderParams) =>
				AuthProvider.loginWithGoogleProvider(params),
		});
	}

	public static async loginWithIosProvider(params: IProviderParams) {
		const response = await apiConfig.post("/v2/auth/ios/id-token", params);
		return response.data;
	}

	public useLoginWithIosProvider() {
		return useMutation({
			mutationKey: ["ios_provider"],
			mutationFn: (params: IProviderParams) =>
				AuthProvider.loginWithIosProvider(params),
		});
	}
}
