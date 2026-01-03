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

interface AppleAuthInit {
	clientId: string;
	scope?: string;
	redirectURI?: string;
	usePopup?: boolean;
}

interface AppleAuthResponse {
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

export type { AppleAuthInit, AppleAuthResponse };
