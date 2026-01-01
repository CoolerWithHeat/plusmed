import firebase from "firebase/app";
import { firebaseConfig } from "../config/firebase-config";
import { ClientFetcherEnum } from "../enums/client-fetcher-type";
import { apiConfig } from "../services/axios";

const firebaseCloudMessaging = {
	init: async () => {
		if (import.meta.env.NODE_ENV === "development") return null;

		if (!firebase.messaging.isSupported()) return null;

		if (!firebase?.apps?.length) {
			firebase?.initializeApp(firebaseConfig);

			try {
				const messaging = firebase.messaging();
				const tokenInLocalForage = localStorage.getItem("fcm_token");

				// Return the token if it is alredy in our local storage
				if (tokenInLocalForage !== null) {
					return tokenInLocalForage;
				}

				// Request the push notification permission from browser
				const status = await Notification.requestPermission();
				if (status && status === "granted") {
					const fcm_token = await messaging.getToken({
						vapidKey: firebaseConfig.vapidKey,
					});

					// Set token in our local storage
					if (fcm_token) {
						localStorage.setItem("fcm_token", fcm_token);
						return fcm_token;
					}
				}
			} catch (error) {
				console.error(error);
				return null;
			}
		}
	},
};

async function setFirebaseToken(fcmToken: string) {
	const payload = {
		fcmToken,
		platform: ClientFetcherEnum.web,
		voipToken: "",
	};

	const response = await apiConfig.post("/common/setToken", payload);

	return response.data;
}

export { firebaseCloudMessaging, setFirebaseToken };
