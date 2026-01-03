import { useMutation } from "@tanstack/react-query";
import type { ClientFetcherEnum } from "../../enums/client-fetcher-type";
import { apiConfig } from "../axios";

interface AuthCheckRequest {
	platform: ClientFetcherEnum;
	userAgent: string;
}

export class AuthCheck {
	public static async check(request: AuthCheckRequest) {
		const response = await apiConfig.post(`/agent/check`, request);
		const data = await response.data;
		return data;
	}

	public useCheck() {
		return useMutation({
			mutationKey: ["auth-check"],
			mutationFn: (params: AuthCheckRequest) => AuthCheck.check(params),
		});
	}
}
