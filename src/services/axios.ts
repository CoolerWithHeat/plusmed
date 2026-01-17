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

export const apiConfigOrval = axios.create({
	baseURL:' https://api.plusmed.uz',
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

	if (config.data && !(config.data instanceof FormData)) {
		config.data = JSON.parse(JSON.stringify(config.data));
	}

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

	if (error.response?.status === 401) {
		if (!refreshToken || error.config.retryCount >= 1) {
			performLogout();
			return Promise.reject(error);
		}

		if (error.config.retryCount < 1) {
			error.config.retryCount++;
		}
	}

	return Promise.reject(error);
});


apiConfigOrval.interceptors.request.use((config): InternalAxiosRequestConfig => {
	const access_token = getAuthToken();
	const accept_lang = getAcceptLangHeader();
	const lang = getHeaderLanguage();
	config.headers["Accept-Language"] = accept_lang;
	config.headers["Content-Language"] = accept_lang;
	config.headers.Language = lang;
	if (access_token) {
		config.headers.Authorization = `Bearer ${access_token}`;
	}
	if (config.data && !(config.data instanceof FormData)) {
		config.data = JSON.parse(JSON.stringify(config.data));
	}
	if (config.data instanceof FormData) {
		delete config.headers["Content-Type"];
	}
	return config;
});

apiConfigOrval.interceptors.response.use(undefined, async (error) => {
	if (!error.config.retryCount) {
		error.config.retryCount = 0;
	}	
	const refreshToken = getRefreshToken();
	if (error.response?.status === 401) {
		if (!refreshToken || error.config.retryCount >= 1) {
			performLogout();
			return Promise.reject(error);
		}
		if (error.config.retryCount < 1) {
			error.config.retryCount++;
		}
	}
	return Promise.reject(error);
});