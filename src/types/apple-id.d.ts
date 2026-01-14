declare global {
	interface Window {
		AppleID: {
			auth: {
				init: (config: AppleAuthInit) => void;
				signIn: () => Promise<AppleAuthResponse>;
			};
		};
	}
}

export interface AppleAuthInit {
	clientId: string;
	scope?: string;
	redirectURI?: string;
	usePopup?: boolean;
	state?: string;
	nonce?: string;
}

export interface AppleAuthResponse {
	authorization: {
		id_token: string;
		code: string;
		state?: string;
	};
	user?: {
		email?: string;
		name?: {
			firstName?: string;
			lastName?: string;
		};
	};
}

export interface AppleAuthError {
	error: string;
}
