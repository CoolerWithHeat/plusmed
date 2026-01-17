import type { AxiosError, AxiosRequestConfig } from "axios";
import axios from "axios";
import { apiConfigOrval } from "../axios";

export const fetcherPlusMed = <T>(
	config: AxiosRequestConfig,
	options?: AxiosRequestConfig,
): Promise<T> => {
	const source = axios.CancelToken.source();
	const promise = apiConfigOrval({
		...config,
		...options,
		cancelToken: source.token,
	})
		.then(({ data }) => data)
		.catch((err: AxiosError) => Promise.reject(err));

	return promise;
};
