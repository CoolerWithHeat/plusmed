import { apiConfig } from "@/services/axios";
import { useMutation } from "@tanstack/react-query";

export interface IProviderParams {
	idToken: string;
	provider: "ios" | "google";
}

export class AuthProvider {
	public static async loginWithGoogleProvider(params: IProviderParams) {
		const response = await apiConfig.post("/v2/auth/google/id-token", params);
		return response.data;
	}

	public useLoginWithGoogleProvider() {
		return useMutation({
			mutationKey: ["google_provider"],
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
