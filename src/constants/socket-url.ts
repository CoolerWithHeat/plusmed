const getBaseSocketUrl = () => {
	if (import.meta.env.NODE_ENV === "development")
		return "https://api.plusmed.uz/be";

	if (import.meta.env.NODE_ENV === "production")
		return "https://api.plusmed.uz/be";

	return "https://api.plusmed.uz/be";
};

export const socketConfig = {
	ioSocketUrl: import.meta.env.VITE_IOSOCET_URL,
	ioSocketUrl2: import.meta.env.VITE_IOSOCET_URL2,
	webAssistantIdentifier: 5882,
	socketUrl: `${getBaseSocketUrl()}/ws`,
};
