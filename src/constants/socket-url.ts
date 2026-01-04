const getBaseSocketUrl = () => {
	if (import.meta.env.NODE_ENV === "development")
		return "https://api-dev.plusmed.uz/";

	if (import.meta.env.NODE_ENV === "production")
		return "https://api-dev.plusmed.uz/";

	return "https://api-dev.plusmed.uz/";
};

export const socketConfig = {
	ioSocketUrl: import.meta.env.VITE_IOSOCET_URL,
	ioSocketUrl2: import.meta.env.VITE_IOSOCET_URL2,
	webAssistantIdentifier: 5882,
	socketUrl: `${getBaseSocketUrl()}/ws`,
};
