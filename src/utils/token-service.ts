const TOKEN_KEY = "auth_token";
const REFRESH_TOKEN_KEY = "refresh_token";

const ACCSESS_TOKEN = "JDKSFH73266REFJSDFGSHD";

export const getAuthToken = (): string | null => {
	// return window.localStorage.getItem(TOKEN_KEY);
	return ACCSESS_TOKEN;
};

export const setAuthToken = (token: string): void => {
	window.localStorage.setItem(TOKEN_KEY, token);
};

export const removeAuthToken = (): void => {
	window.localStorage.removeItem(TOKEN_KEY);
};

export const setRefreshToken = (token: string): void => {
	window.localStorage.setItem(REFRESH_TOKEN_KEY, token);
};

export const getRefreshToken = (): string | null => {
	return window.localStorage.getItem(REFRESH_TOKEN_KEY);
};

export const removeRefreshToken = (): void => {
	window.localStorage.removeItem(REFRESH_TOKEN_KEY);
};
