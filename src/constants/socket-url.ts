const getBaseSocketUrl = () => {
	if (import.meta.env.NODE_ENV === "development")
		return "https://prod.xmed.uz/Tele-medicine-0.0.1-SNAPSHOT";

	if (import.meta.env.NODE_ENV === "production")
		return "https://prod.xmed.uz/Tele-medicine-0.0.1-SNAPSHOT";

	return "https://prod.xmed.uz/Tele-medicine-0.0.1-SNAPSHOT";
};

export const socketConfig = {
	ioSocketUrl: import.meta.env.VITE_IOSOCET_URL,
	ioSocketUrl2: import.meta.env.VITE_IOSOCET_URL2,
	webAssistantIdentifier: 5882,
	socketUrl: `${getBaseSocketUrl()}/ws`,
};
