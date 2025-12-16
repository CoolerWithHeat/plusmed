import type { AxiosError, AxiosRequestConfig } from "axios";
import axios from "axios";
import { apiConfig } from "../axios";

export const fetcherPlusMed = <T>(
	config: AxiosRequestConfig,
	options?: AxiosRequestConfig,
): Promise<T> => {
	const source = axios.CancelToken.source();
	const promise = apiConfig({
		...config,
		...options,
		cancelToken: source.token,
	})
		.then(({ data }) => data)
		.catch((err: AxiosError) => Promise.reject(err));

	return promise;
};
