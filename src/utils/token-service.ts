const TOKEN_KEY = "auth_token";
const REFRESH_TOKEN_KEY = "refresh_token";

export const getAuthToken = (): string | null => {
	return window.sessionStorage.getItem(TOKEN_KEY);
};

export const setAuthToken = (token: string): void => {
	window.sessionStorage.setItem(TOKEN_KEY, token);
};

export const removeAuthToken = (): void => {
	window.sessionStorage.removeItem(TOKEN_KEY);
};

export const setRefreshToken = (token: string): void => {
	window.sessionStorage.setItem(REFRESH_TOKEN_KEY, token);
};

export const getRefreshToken = (): string | null => {
	return window.sessionStorage.getItem(REFRESH_TOKEN_KEY);
};

export const removeRefreshToken = (): void => {
	window.sessionStorage.removeItem(REFRESH_TOKEN_KEY);
};
