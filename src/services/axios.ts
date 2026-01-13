import axios, { type InternalAxiosRequestConfig } from "axios";
import {
    getAcceptLangHeader,
    getHeaderLanguage,
} from "@/utils/get-accept-language";
import { performLogout } from "@/utils/logout";
import { getAuthToken, getRefreshToken } from "@/utils/token-service";

export const apiConfig = axios.create({
	baseURL: getBaseUrl(),
	timeout: 5000,
});

export function getBaseUrl() {
	const environment = import.meta.env.MODE || import.meta.env.NODE_ENV;

	if (environment === "development")
		return import.meta.env.VITE_CONFIG_DEVELOPMENT;

	if (environment === "production")
		return import.meta.env.VITE_CONFIG_PRODUCTION;

	return import.meta.env.VITE_CONFIG_DEVELOPMENT;
}

apiConfig.interceptors.request.use((config): InternalAxiosRequestConfig => {
	const access_token = getAuthToken();
	const accept_lang = getAcceptLangHeader();
	const lang = getHeaderLanguage();

	config.headers["Accept-Language"] = accept_lang;
	config.headers["Content-Language"] = accept_lang;
	config.headers.Language = lang;

	if (access_token) {
		config.headers.Authorization = `Bearer ${access_token}`;
	}

	// Skip JSON transformation for FormData (file uploads)
	if (config.data && !(config.data instanceof FormData)) {
		config.data = JSON.parse(JSON.stringify(config.data));
	}

	// Remove Content-Type header for FormData to let browser set it with boundary
	if (config.data instanceof FormData) {
		delete config.headers["Content-Type"];
	}

	return config;
});

apiConfig.interceptors.response.use(undefined, async (error) => {
	if (!error.config.retryCount) {
		error.config.retryCount = 0;
	}

	const refreshToken = getRefreshToken();

	// Handle 401 Unauthorized errors
	if (error.response?.status === 401) {
		// If no refresh token exists or we already retried, logout the user
		if (!refreshToken || error.config.retryCount >= 1) {
			performLogout();
			return Promise.reject(error);
		}

		// Increment retry count for refresh token attempt
		if (error.config.retryCount < 1) {
			error.config.retryCount++;
		}
	}

	return Promise.reject(error);
});
